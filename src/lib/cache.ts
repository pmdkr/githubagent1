// Production-grade caching system for GitHub AI Agent
// Supports multi-tier caching with intelligent invalidation and compression

import { compress, decompress } from 'lz-string';
import { cacheLogger, performanceLogger } from './logger';

// Cache entry interface with metadata
interface CacheEntry<T = any> {
  data: T;
  timestamp: number;
  ttl: number;
  compressed: boolean;
  accessCount: number;
  lastAccessed: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  tags: string[];
}

// Cache statistics interface
interface CacheStats {
  size: number;
  entries: number;
  hitRate: number;
  totalRequests: number;
  totalHits: number;
  totalMisses: number;
  memoryUsage: number;
  oldestEntry: number;
  newestEntry: number;
}

// Cache configuration
interface CacheConfig {
  maxSize: number;           // Maximum number of entries
  maxMemory: number;         // Maximum memory usage in MB
  compressionThreshold: number; // Compress data larger than this size in bytes
  defaultTtl: number;        // Default TTL in milliseconds
  cleanupInterval: number;   // Cleanup interval in milliseconds
}

class ProductionCache {
  private cache = new Map<string, CacheEntry>();
  private stats = {
    totalRequests: 0,
    totalHits: 0,
    totalMisses: 0
  };
  
  private config: CacheConfig = {
    maxSize: 1000,               // 1000 entries max
    maxMemory: 50,               // 50MB max memory
    compressionThreshold: 10240,  // Compress data > 10KB
    defaultTtl: 5 * 60 * 1000,   // 5 minutes default
    cleanupInterval: 60 * 1000,   // Cleanup every minute
  };

  private cleanupTimer?: NodeJS.Timeout;

  constructor(customConfig?: Partial<CacheConfig>) {
    if (customConfig) {
      this.config = { ...this.config, ...customConfig };
    }
    
    // Start periodic cleanup
    this.startCleanup();
  }

  // Get item from cache with intelligent decompression
  get<T>(key: string): T | null {
    const timer = `cache-get-${key}`;
    performanceLogger.startTimer(timer, { operation: 'cache-get', key });
    
    this.stats.totalRequests++;
    
    const entry = this.cache.get(key);
    if (!entry) {
      this.stats.totalMisses++;
      performanceLogger.endTimer(timer);
      cacheLogger.debug('Cache miss', { key, totalMisses: this.stats.totalMisses });
      return null;
    }

    // Check if expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      this.stats.totalMisses++;
      performanceLogger.endTimer(timer);
      cacheLogger.debug('Cache entry expired', { key, age: Date.now() - entry.timestamp, ttl: entry.ttl });
      return null;
    }

    // Update access statistics
    entry.accessCount++;
    entry.lastAccessed = Date.now();
    this.stats.totalHits++;

    // Decompress if needed
    let data = entry.data;
    if (entry.compressed && typeof data === 'string') {
      try {
        data = JSON.parse(decompress(data) || '{}');
        cacheLogger.debug('Cache hit with decompression', { key, compressed: true, accessCount: entry.accessCount });
      } catch (error) {
        cacheLogger.error('Cache decompression error', { key, error: error instanceof Error ? error.message : 'Unknown error' }, error instanceof Error ? error : undefined);
        this.cache.delete(key);
        performanceLogger.endTimer(timer);
        return null;
      }
    } else {
      cacheLogger.debug('Cache hit', { key, compressed: false, accessCount: entry.accessCount });
    }

    performanceLogger.endTimer(timer);
    return data as T;
  }

  // Set item in cache with intelligent compression
  set<T>(
    key: string, 
    data: T, 
    options: {
      ttl?: number;
      priority?: 'low' | 'medium' | 'high' | 'critical';
      tags?: string[];
    } = {}
  ): void {
    const timer = `cache-set-${key}`;
    performanceLogger.startTimer(timer, { operation: 'cache-set', key, priority: options.priority });
    
    const now = Date.now();
    const ttl = options.ttl || this.config.defaultTtl;
    const priority = options.priority || 'medium';
    const tags = options.tags || [];

    // Check if we need compression
    const serialized = JSON.stringify(data);
    const shouldCompress = serialized.length > this.config.compressionThreshold;
    
    let finalData: any = data;
    let compressed = false;

    if (shouldCompress) {
      try {
        finalData = compress(serialized);
        compressed = true;
        cacheLogger.debug('Cache compression applied', { 
          key, 
          originalSize: serialized.length, 
          compressedSize: finalData.length,
          compressionRatio: (1 - finalData.length / serialized.length) * 100
        });
      } catch (error) {
        cacheLogger.warn('Cache compression failed, storing uncompressed', { key, error: error instanceof Error ? error.message : 'Unknown error' });
      }
    }

    const entry: CacheEntry<T> = {
      data: finalData,
      timestamp: now,
      ttl,
      compressed,
      accessCount: 0,
      lastAccessed: now,
      priority,
      tags
    };

    // Check if we need to make space
    this.enforceMemoryLimits();

    this.cache.set(key, entry);
    
    cacheLogger.info('Cache entry stored', { 
      key, 
      compressed, 
      priority, 
      ttl, 
      tags: tags.length,
      cacheSize: this.cache.size 
    });
    
    performanceLogger.endTimer(timer);
  }

  // Delete specific entry
  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  // Delete by tags
  deleteByTags(tags: string[]): number {
    const timer = 'cache-delete-by-tags';
    performanceLogger.startTimer(timer, { operation: 'cache-delete-by-tags', tags });
    
    let deletedCount = 0;
    for (const [key, entry] of this.cache.entries()) {
      if (tags.some(tag => entry.tags.includes(tag))) {
        this.cache.delete(key);
        deletedCount++;
      }
    }
    
    cacheLogger.info('Cache entries deleted by tags', { tags, deletedCount, remainingEntries: this.cache.size });
    performanceLogger.endTimer(timer);
    return deletedCount;
  }

  // Clear all cache
  clear(): void {
    this.cache.clear();
    this.stats = { totalRequests: 0, totalHits: 0, totalMisses: 0 };
  }

  // Get cache statistics
  getStats(): CacheStats {
    const entries = Array.from(this.cache.values());
    const memoryUsage = this.estimateMemoryUsage();
    
    return {
      size: this.cache.size,
      entries: this.cache.size,
      hitRate: this.stats.totalRequests > 0 ? this.stats.totalHits / this.stats.totalRequests : 0,
      totalRequests: this.stats.totalRequests,
      totalHits: this.stats.totalHits,
      totalMisses: this.stats.totalMisses,
      memoryUsage,
      oldestEntry: entries.length > 0 ? Math.min(...entries.map(e => e.timestamp)) : 0,
      newestEntry: entries.length > 0 ? Math.max(...entries.map(e => e.timestamp)) : 0
    };
  }

  // Estimate memory usage in MB
  private estimateMemoryUsage(): number {
    let totalSize = 0;
    for (const entry of this.cache.values()) {
      const serialized = JSON.stringify(entry);
      totalSize += serialized.length * 2; // Approximate UTF-16 encoding
    }
    return totalSize / (1024 * 1024); // Convert to MB
  }

  // Enforce memory and size limits
  private enforceMemoryLimits(): void {
    // Check size limit
    if (this.cache.size >= this.config.maxSize) {
      this.evictLeastRecentlyUsed(Math.floor(this.config.maxSize * 0.2)); // Remove 20%
    }

    // Check memory limit
    const memoryUsage = this.estimateMemoryUsage();
    if (memoryUsage > this.config.maxMemory) {
      this.evictLeastRecentlyUsed(Math.floor(this.cache.size * 0.3)); // Remove 30%
    }
  }

  // Evict least recently used entries
  private evictLeastRecentlyUsed(count: number): void {
    const entries = Array.from(this.cache.entries())
      .map(([key, entry]) => ({ key, entry }))
      .sort((a, b) => {
        // Sort by priority first (critical items last), then by last accessed
        const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
        const priorityDiff = priorityOrder[a.entry.priority] - priorityOrder[b.entry.priority];
        if (priorityDiff !== 0) return priorityDiff;
        
        return a.entry.lastAccessed - b.entry.lastAccessed;
      });

    // Remove the least recently used entries (excluding critical items)
    for (let i = 0; i < Math.min(count, entries.length); i++) {
      const { key, entry } = entries[i];
      if (entry.priority !== 'critical') {
        this.cache.delete(key);
      }
    }
  }

  // Start periodic cleanup
  private startCleanup(): void {
    this.cleanupTimer = setInterval(() => {
      this.cleanup();
    }, this.config.cleanupInterval);
  }

  // Clean expired entries
  private cleanup(): void {
    const now = Date.now();
    let cleanedCount = 0;

    for (const [key, entry] of this.cache.entries()) {
      if (now - entry.timestamp > entry.ttl) {
        this.cache.delete(key);
        cleanedCount++;
      }
    }

    if (cleanedCount > 0) {
      console.log(`🧹 Cache cleanup: removed ${cleanedCount} expired entries`);
    }
  }

  // Stop cleanup timer
  destroy(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
    }
  }
}

// Create cache instances for different data types
export const repositoryCache = new ProductionCache({
  maxSize: 500,
  defaultTtl: 5 * 60 * 1000, // 5 minutes
  compressionThreshold: 5120   // 5KB
});

export const analysisCache = new ProductionCache({
  maxSize: 200,
  defaultTtl: 30 * 60 * 1000, // 30 minutes
  compressionThreshold: 10240  // 10KB
});

export const providerCache = new ProductionCache({
  maxSize: 1000,
  defaultTtl: 15 * 60 * 1000, // 15 minutes
  compressionThreshold: 2048   // 2KB
});

export const githubApiCache = new ProductionCache({
  maxSize: 800,
  defaultTtl: 10 * 60 * 1000, // 10 minutes
  compressionThreshold: 4096   // 4KB
});

// Cache key generators
export const CacheKeys = {
  repository: (owner: string, repo: string) => `repo:${owner}/${repo}`,
  repositoryLanguages: (owner: string, repo: string) => `repo-lang:${owner}/${repo}`,
  repositoryContributors: (owner: string, repo: string) => `repo-contrib:${owner}/${repo}`,
  repositoryIssues: (owner: string, repo: string, state: string, page: number) => 
    `repo-issues:${owner}/${repo}:${state}:${page}`,
  analysis: (owner: string, repo: string, configHash: string) => 
    `analysis:${owner}/${repo}:${configHash}`,
  providerResponse: (provider: string, modelHash: string, promptHash: string) => 
    `provider:${provider}:${modelHash}:${promptHash}`,
  userRepositories: (userId: string, page: number, filters: string) => 
    `user-repos:${userId}:${page}:${filters}`
};

// Cache utilities
export const CacheUtils = {
  // Generate hash for cache keys
  generateHash: (data: any): string => {
    const str = JSON.stringify(data);
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(36);
  },

  // Get combined cache statistics
  getAllStats: () => ({
    repository: repositoryCache.getStats(),
    analysis: analysisCache.getStats(),
    provider: providerCache.getStats(),
    githubApi: githubApiCache.getStats()
  }),

  // Clear all caches
  clearAll: () => {
    repositoryCache.clear();
    analysisCache.clear();
    providerCache.clear();
    githubApiCache.clear();
  },

  // Cleanup all caches
  cleanupAll: () => {
    [repositoryCache, analysisCache, providerCache, githubApiCache].forEach(cache => {
      (cache as any).cleanup?.();
    });
  }
};

// Export the cache instances and utilities
export { ProductionCache };
export type { CacheEntry, CacheStats, CacheConfig }; 