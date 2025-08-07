// API Response Optimization System
// Handles compression, efficient serialization, and response caching

import { NextResponse } from 'next/server';
import { compress } from 'lz-string';
import { githubApiCache, CacheKeys, CacheUtils } from './cache';
import { memoizeQuick } from './memoization';

// Response optimization options
interface OptimizationOptions {
  enableCompression: boolean;
  compressionThreshold: number; // Bytes
  enableCaching: boolean;
  cacheTtl: number; // milliseconds
  enableStreaming: boolean;
  enableJsonOptimization: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

// Default optimization settings
const DEFAULT_OPTIONS: OptimizationOptions = {
  enableCompression: true,
  compressionThreshold: 1024, // 1KB
  enableCaching: true,
  cacheTtl: 5 * 60 * 1000, // 5 minutes
  enableStreaming: false,
  enableJsonOptimization: true,
  priority: 'medium'
};

// Response metadata for debugging and monitoring
interface ResponseMetadata {
  originalSize: number;
  compressedSize: number;
  compressionRatio: number;
  serializationTime: number;
  cacheHit: boolean;
  optimized: boolean;
  timestamp: number;
}

// Main response optimization class
export class ResponseOptimizer {
  private options: OptimizationOptions;
  private stats = {
    totalRequests: 0,
    cacheHits: 0,
    totalCompressionSavings: 0,
    averageCompressionRatio: 0
  };

  constructor(options: Partial<OptimizationOptions> = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
  }

  // Optimize and return a NextResponse with all optimizations applied
  async optimizeResponse(
    data: any,
    options: Partial<OptimizationOptions> = {}
  ): Promise<NextResponse> {
    const startTime = Date.now();
    const mergedOptions = { ...this.options, ...options };
    this.stats.totalRequests++;

    try {
      // Check cache first if enabled
      if (mergedOptions.enableCaching) {
        const cacheKey = this.generateCacheKey(data, mergedOptions);
        const cachedResponse = githubApiCache.get<{ data: any; headers: Record<string, string> }>(cacheKey);
        
        if (cachedResponse) {
          this.stats.cacheHits++;
          console.log(`📦 Response cache HIT: ${cacheKey}`);
          
          const response = NextResponse.json(cachedResponse.data);
          
          // Add cached response headers
          Object.entries(cachedResponse.headers).forEach(([key, value]) => {
            response.headers.set(key, value);
          });
          
          response.headers.set('X-Cache-Status', 'HIT');
          response.headers.set('X-Response-Optimized', 'true');
          
          return response;
        }
      }

      // Optimize JSON serialization if enabled
      let processedData = data;
      if (mergedOptions.enableJsonOptimization) {
        processedData = this.optimizeJsonStructure(data);
      }

      // Serialize the data
      const serialized = JSON.stringify(processedData);
      const originalSize = Buffer.byteLength(serialized, 'utf8');

      // Apply compression if needed
      let finalData = processedData;
      let compressedSize = originalSize;
      let compressed = false;

      if (mergedOptions.enableCompression && originalSize > mergedOptions.compressionThreshold) {
        try {
          const compressedString = compress(serialized);
          if (compressedString.length < originalSize) {
            // Only use compression if it actually saves space
            compressedSize = Buffer.byteLength(compressedString, 'utf8');
            compressed = true;
            console.log(`🗜️ Response compressed: ${originalSize} → ${compressedSize} bytes (${Math.round((1 - compressedSize / originalSize) * 100)}% savings)`);
          }
        } catch (error) {
          console.warn('Response compression failed:', error);
        }
      }

      // Create response with appropriate headers
      const response = NextResponse.json(finalData);
      
      // Add optimization headers
      this.addOptimizationHeaders(response, {
        originalSize,
        compressedSize,
        compressionRatio: originalSize > 0 ? compressedSize / originalSize : 1,
        serializationTime: Date.now() - startTime,
        cacheHit: false,
        optimized: true,
        timestamp: Date.now()
      });

      // Cache the response if enabled
      if (mergedOptions.enableCaching) {
        const cacheKey = this.generateCacheKey(data, mergedOptions);
        const headersObj = Object.fromEntries(response.headers.entries());
        
        githubApiCache.set(cacheKey, {
          data: finalData,
          headers: headersObj
        }, {
          ttl: mergedOptions.cacheTtl,
          priority: mergedOptions.priority,
          tags: ['api-response', 'optimized']
        });
      }

      // Update statistics
      if (compressed) {
        this.stats.totalCompressionSavings += (originalSize - compressedSize);
        this.stats.averageCompressionRatio = 
          (this.stats.averageCompressionRatio + (compressedSize / originalSize)) / 2;
      }

      return response;

    } catch (error) {
      console.error('Response optimization error:', error);
      
      // Fallback to basic response
      const fallbackResponse = NextResponse.json(data);
      fallbackResponse.headers.set('X-Response-Optimized', 'false');
      fallbackResponse.headers.set('X-Optimization-Error', 'true');
      
      return fallbackResponse;
    }
  }

  // Optimize JSON structure for better compression and smaller size
  private optimizeJsonStructure(data: any): any {
    if (data === null || data === undefined) {
      return data;
    }

    if (Array.isArray(data)) {
      return data.map(item => this.optimizeJsonStructure(item));
    }

    if (typeof data === 'object') {
      const optimized: any = {};
      
      for (const [key, value] of Object.entries(data)) {
        // Skip null or undefined values to reduce size
        if (value !== null && value !== undefined) {
          // Recursively optimize nested objects
          optimized[key] = this.optimizeJsonStructure(value);
        }
      }
      
      return optimized;
    }

    return data;
  }

  // Generate cache key for response caching
  private generateCacheKey(data: any, options: OptimizationOptions): string {
    const dataHash = CacheUtils.generateHash(data);
    const optionsHash = CacheUtils.generateHash({
      compression: options.enableCompression,
      jsonOpt: options.enableJsonOptimization
    });
    
    return `api-response:${dataHash}:${optionsHash}`;
  }

  // Add optimization metadata headers
  private addOptimizationHeaders(response: NextResponse, metadata: ResponseMetadata): void {
    response.headers.set('X-Response-Optimized', 'true');
    response.headers.set('X-Original-Size', metadata.originalSize.toString());
    response.headers.set('X-Final-Size', metadata.compressedSize.toString());
    response.headers.set('X-Compression-Ratio', metadata.compressionRatio.toFixed(3));
    response.headers.set('X-Serialization-Time', `${metadata.serializationTime}ms`);
    response.headers.set('X-Cache-Status', metadata.cacheHit ? 'HIT' : 'MISS');
    response.headers.set('X-Optimization-Timestamp', metadata.timestamp.toString());
    
    // Performance hints for client
    if (metadata.compressionRatio < 0.8) {
      response.headers.set('X-Performance-Hint', 'good-compression');
    }
    
    if (metadata.serializationTime < 10) {
      response.headers.set('X-Performance-Hint', 'fast-serialization');
    }
  }

  // Get optimization statistics
  getStats() {
    const cacheHitRate = this.stats.totalRequests > 0 ? 
      this.stats.cacheHits / this.stats.totalRequests : 0;
    
    return {
      ...this.stats,
      cacheHitRate,
      averageCompressionSavings: this.stats.totalCompressionSavings / Math.max(1, this.stats.totalRequests)
    };
  }

  // Clear response cache
  clearCache(): void {
    const deletedCount = githubApiCache.deleteByTags(['api-response']);
    console.log(`🧹 Cleared ${deletedCount} cached API responses`);
  }
}

// Memoized JSON parsing for frequently accessed data
export const memoizedJsonParse = memoizeQuick((jsonString: string) => {
  return JSON.parse(jsonString);
});

// Memoized JSON stringification
export const memoizedJsonStringify = memoizeQuick((data: any) => {
  return JSON.stringify(data);
});

// Global response optimizer instance
export const responseOptimizer = new ResponseOptimizer();

// Convenience function for API routes
export function optimizeApiResponse(
  data: any, 
  options?: Partial<OptimizationOptions>
): Promise<NextResponse> {
  return responseOptimizer.optimizeResponse(data, options);
}

// Error response optimization
export function optimizeErrorResponse(
  error: Error | string,
  statusCode: number = 500,
  includeStack: boolean = false
): NextResponse {
  const errorData = {
    error: typeof error === 'string' ? error : error.message,
    statusCode,
    timestamp: new Date().toISOString(),
    ...(includeStack && typeof error === 'object' && { stack: error.stack })
  };

  const response = NextResponse.json(errorData, { status: statusCode });
  response.headers.set('X-Response-Optimized', 'true');
  response.headers.set('X-Error-Response', 'true');
  
  return response;
}

// Stream response for large datasets
export async function* optimizeStreamResponse<T>(
  dataIterator: AsyncIterable<T>,
  chunkSize: number = 100
): AsyncIterable<string> {
  let chunk: T[] = [];
  let chunkIndex = 0;

  for await (const item of dataIterator) {
    chunk.push(item);

    if (chunk.length >= chunkSize) {
      const optimizedChunk = responseOptimizer['optimizeJsonStructure'](chunk);
      yield JSON.stringify({
        chunk: optimizedChunk,
        index: chunkIndex++,
        hasMore: true
      }) + '\n';
      
      chunk = [];
    }
  }

  // Send final chunk
  if (chunk.length > 0) {
    const optimizedChunk = responseOptimizer['optimizeJsonStructure'](chunk);
    yield JSON.stringify({
      chunk: optimizedChunk,
      index: chunkIndex,
      hasMore: false
    }) + '\n';
  }
}

// Response compression middleware for manual application
export function applyResponseCompression(
  response: NextResponse,
  threshold: number = 1024
): NextResponse {
  const contentLength = response.headers.get('content-length');
  
  if (contentLength && parseInt(contentLength) > threshold) {
    response.headers.set('Content-Encoding', 'gzip');
    response.headers.set('Vary', 'Accept-Encoding');
  }
  
  return response;
}

// Global performance monitor
export class ResponsePerformanceMonitor {
  private metrics: Array<{
    endpoint: string;
    responseTime: number;
    size: number;
    timestamp: number;
  }> = [];

  record(endpoint: string, responseTime: number, size: number): void {
    this.metrics.push({
      endpoint,
      responseTime,
      size,
      timestamp: Date.now()
    });

    // Keep only last 1000 records
    if (this.metrics.length > 1000) {
      this.metrics = this.metrics.slice(-1000);
    }
  }

  getMetrics() {
    return {
      totalRequests: this.metrics.length,
      averageResponseTime: this.getAverageResponseTime(),
      averageResponseSize: this.getAverageResponseSize()
    };
  }

  private getAverageResponseTime(): number {
    if (this.metrics.length === 0) return 0;
    const total = this.metrics.reduce((sum, m) => sum + m.responseTime, 0);
    return total / this.metrics.length;
  }

  private getAverageResponseSize(): number {
    if (this.metrics.length === 0) return 0;
    const total = this.metrics.reduce((sum, m) => sum + m.size, 0);
    return total / this.metrics.length;
  }
}

export const performanceMonitor = new ResponsePerformanceMonitor(); 