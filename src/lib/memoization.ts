// Production-grade memoization system for expensive operations
// Integrates with the caching system for persistent and intelligent memoization

import { providerCache, analysisCache, githubApiCache, CacheKeys, CacheUtils } from './cache';

// Memoization options interface
interface MemoizeOptions {
  cache?: 'provider' | 'analysis' | 'github' | 'memory'; // Which cache to use
  ttl?: number;                                          // Time to live in milliseconds
  priority?: 'low' | 'medium' | 'high' | 'critical';    // Cache priority
  tags?: string[];                                       // Cache tags for invalidation
  keyGenerator?: (...args: any[]) => string;             // Custom key generator
  shouldMemoize?: (...args: any[]) => boolean;           // Conditional memoization
  onCacheHit?: (key: string, value: any) => void;       // Cache hit callback
  onCacheMiss?: (key: string) => void;                   // Cache miss callback
}

// Memory-only cache for lightweight operations
const memoryCache = new Map<string, { data: any; timestamp: number; ttl: number }>();

// Default key generator for function arguments
function defaultKeyGenerator(functionName: string, ...args: any[]): string {
  const argsHash = CacheUtils.generateHash(args);
  return `${functionName}:${argsHash}`;
}

// Get cache instance based on type
function getCacheInstance(type: string) {
  switch (type) {
    case 'provider': return providerCache;
    case 'analysis': return analysisCache;
    case 'github': return githubApiCache;
    case 'memory': return null; // Use memory cache
    default: return providerCache;
  }
}

// Memoization decorator function
export function memoize<T extends (...args: any[]) => any>(
  func: T,
  options: MemoizeOptions = {}
): T {
  const {
    cache = 'memory',
    ttl = 5 * 60 * 1000, // 5 minutes default
    priority = 'medium',
    tags = [],
    keyGenerator = defaultKeyGenerator,
    shouldMemoize = () => true,
    onCacheHit,
    onCacheMiss
  } = options;

  const cacheInstance = getCacheInstance(cache);
  const functionName = func.name || 'anonymous';

  return ((...args: any[]) => {
    // Check if we should memoize this call
    if (!shouldMemoize(...args)) {
      return func(...args);
    }

    // Generate cache key
    const cacheKey = keyGenerator(functionName, ...args);

    // Try to get from cache
    let cachedResult: any = null;
    
    if (cache === 'memory') {
      // Memory cache implementation
      const cached = memoryCache.get(cacheKey);
      if (cached && Date.now() - cached.timestamp < cached.ttl) {
        cachedResult = cached.data;
      }
    } else if (cacheInstance) {
      // Production cache implementation
      cachedResult = cacheInstance.get(cacheKey);
    }

    if (cachedResult !== null) {
      onCacheHit?.(cacheKey, cachedResult);
      console.log(`🎯 Memoization HIT for ${functionName}`);
      return cachedResult;
    }

    // Cache miss - execute function
    onCacheMiss?.(cacheKey);
    console.log(`🚀 Memoization MISS - Executing ${functionName}`);
    
    const result = func(...args);

    // Handle async results
    if (result instanceof Promise) {
      return result.then((resolvedResult) => {
        // Store in cache
        if (cache === 'memory') {
          memoryCache.set(cacheKey, {
            data: resolvedResult,
            timestamp: Date.now(),
            ttl
          });
        } else if (cacheInstance) {
          cacheInstance.set(cacheKey, resolvedResult, {
            ttl,
            priority,
            tags: [...tags, functionName]
          });
        }
        
        console.log(`💾 Memoized result for ${functionName}`);
        return resolvedResult;
      }).catch((error) => {
        console.error(`❌ Error in memoized function ${functionName}:`, error);
        throw error;
      });
    } else {
      // Store sync result
      if (cache === 'memory') {
        memoryCache.set(cacheKey, {
          data: result,
          timestamp: Date.now(),
          ttl
        });
      } else if (cacheInstance) {
        cacheInstance.set(cacheKey, result, {
          ttl,
          priority,
          tags: [...tags, functionName]
        });
      }
      
      console.log(`💾 Memoized result for ${functionName}`);
      return result;
    }
  }) as T;
}

// Memoization utilities
export const MemoUtils = {
  // Clear memoization cache by function name
  clearFunction: (functionName: string) => {
    let clearedCount = 0;
    
    // Clear from production caches
    clearedCount += providerCache.deleteByTags([functionName]);
    clearedCount += analysisCache.deleteByTags([functionName]);
    clearedCount += githubApiCache.deleteByTags([functionName]);
    
    // Clear from memory cache
    for (const [key] of memoryCache.entries()) {
      if (key.startsWith(`${functionName}:`)) {
        memoryCache.delete(key);
        clearedCount++;
      }
    }
    
    console.log(`🧹 Cleared ${clearedCount} memoized entries for ${functionName}`);
    return clearedCount;
  },

  // Clear all memoization caches
  clearAll: () => {
    providerCache.clear();
    analysisCache.clear();
    githubApiCache.clear();
    memoryCache.clear();
    console.log('🧹 Cleared all memoization caches');
  },

  // Get memoization statistics
  getStats: () => {
    const memorySize = memoryCache.size;
    const memoryMemUsage = Array.from(memoryCache.values())
      .reduce((total, entry) => total + JSON.stringify(entry).length, 0) / (1024 * 1024);

    return {
      memory: {
        size: memorySize,
        memoryUsage: memoryMemUsage
      },
      provider: providerCache.getStats(),
      analysis: analysisCache.getStats(),
      github: githubApiCache.getStats()
    };
  },

  // Cleanup expired entries from memory cache
  cleanupMemory: () => {
    const now = Date.now();
    let cleanedCount = 0;
    
    for (const [key, entry] of memoryCache.entries()) {
      if (now - entry.timestamp > entry.ttl) {
        memoryCache.delete(key);
        cleanedCount++;
      }
    }
    
    if (cleanedCount > 0) {
      console.log(`🧹 Cleaned ${cleanedCount} expired memory cache entries`);
    }
  }
};

// Specialized memoization functions for common operations

// Memoize AI provider responses with long TTL and high priority
export function memoizeProviderCall<T extends (...args: any[]) => any>(func: T): T {
  return memoize(func, {
    cache: 'provider',
    ttl: 15 * 60 * 1000, // 15 minutes
    priority: 'high',
    tags: ['provider-call'],
    shouldMemoize: (...args) => {
      // Don't memoize if prompt is too short or contains timestamps
      const prompt = args.find(arg => typeof arg === 'string' && arg.length > 10);
      return prompt && !prompt.includes(new Date().getFullYear().toString());
    },
    onCacheHit: (key) => console.log(`💰 Saved API costs with provider cache hit: ${key}`),
    keyGenerator: (funcName, ...args) => {
      // Create a stable key for provider calls
      const provider = args[0];
      const prompt = args[1];
      const options = args[2] || {};
      
      const promptHash = CacheUtils.generateHash(prompt);
      const optionsHash = CacheUtils.generateHash(options);
      
      return CacheKeys.providerResponse(provider, optionsHash, promptHash);
    }
  });
}

// Memoize analysis results with very long TTL
export function memoizeAnalysisResult<T extends (...args: any[]) => any>(func: T): T {
  return memoize(func, {
    cache: 'analysis',
    ttl: 30 * 60 * 1000, // 30 minutes
    priority: 'critical',
    tags: ['analysis'],
    keyGenerator: (funcName, ...args) => {
      const owner = args[0];
      const repo = args[1];
      const config = args[2] || {};
      
      const configHash = CacheUtils.generateHash(config);
      return CacheKeys.analysis(owner, repo, configHash);
    },
    onCacheHit: (key) => console.log(`⚡ Analysis cache hit - saved computation: ${key}`)
  });
}

// Memoize GitHub API calls with medium TTL
export function memoizeGitHubApiCall<T extends (...args: any[]) => any>(func: T): T {
  return memoize(func, {
    cache: 'github',
    ttl: 10 * 60 * 1000, // 10 minutes
    priority: 'medium',
    tags: ['github-api'],
    shouldMemoize: (...args) => {
      // Don't memoize write operations or user-specific data
      const endpoint = args[0];
      return !endpoint?.includes('POST') && !endpoint?.includes('PUT') && !endpoint?.includes('DELETE');
    },
    onCacheHit: (key) => console.log(`🐙 GitHub API cache hit - saved rate limit: ${key}`)
  });
}

// Lightweight memoization for fast operations
export function memoizeQuick<T extends (...args: any[]) => any>(func: T): T {
  return memoize(func, {
    cache: 'memory',
    ttl: 60 * 1000, // 1 minute
    priority: 'low',
    tags: ['quick-memo']
  });
}

// Start periodic cleanup for memory cache
if (typeof window !== 'undefined') {
  setInterval(() => {
    MemoUtils.cleanupMemory();
  }, 2 * 60 * 1000); // Every 2 minutes
}

export default memoize; 