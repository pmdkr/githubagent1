'use client';

import { use, useMemo, useCallback } from 'react';
import { GitHubRepository, GitHubContributor } from '@/types/auth';
import { repositoryCache, CacheKeys, CacheUtils } from '@/lib/cache';

// Client-side check for React 19.1 compatibility
const isClient = typeof window !== 'undefined';

interface RepositoryData {
  repository: GitHubRepository | null;
  contributors: GitHubContributor[];
  languages: Record<string, number>;
  issueStats: { open: number; closed: number; total: number };
}

interface RepositoryPromiseCache {
  [key: string]: {
    promise: Promise<RepositoryData>;
    timestamp: number;
  };
}

// Legacy promise cache for React 19 use() hook compatibility
// This works alongside the production cache for promise management
const promiseCache: RepositoryPromiseCache = {};
const PROMISE_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Create a promise for fetching repository data with production caching
function createRepositoryDataPromise(owner: string, repo: string): Promise<RepositoryData> {
  const cacheKey = CacheKeys.repository(owner, repo);
  
  // First, check the production cache for existing data
  const cachedData = repositoryCache.get<RepositoryData>(cacheKey);
  if (cachedData) {
    console.log(`🎯 Production Cache HIT for ${owner}/${repo}`);
    return Promise.resolve(cachedData);
  }

  // Check if we have a valid cached promise
  const cached = promiseCache[cacheKey];
  if (cached) {
    const isExpired = Date.now() - cached.timestamp > PROMISE_CACHE_DURATION;
    if (!isExpired) {
      console.log(`🎯 Promise Cache HIT for ${cacheKey}`);
      return cached.promise;
    } else {
      console.log(`🕒 Promise Cache EXPIRED for ${cacheKey}`);
      delete promiseCache[cacheKey];
    }
  }

  console.log(`🚀 Cache MISS - Fetching ${cacheKey}`);
  
  // Create new promise for fetching data
  const apiUrl = `/api/repositories/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  
  const promise = fetch(apiUrl, {
    headers: {
      'Content-Type': 'application/json',
    },
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Failed to fetch repository details: ${response.status}`);
      }
      const data = await response.json();
      
      // Store in production cache with appropriate priority and tags
      repositoryCache.set(cacheKey, data, {
        priority: 'high',
        tags: ['repository', `owner:${owner}`, `repo:${repo}`],
        ttl: 5 * 60 * 1000 // 5 minutes
      });
      
      console.log(`💾 Cached repository data for ${owner}/${repo}`);
      return data;
    })
    .catch((error) => {
      // Remove failed promise from cache
      delete promiseCache[cacheKey];
      console.error('Repository fetch error:', error);
      throw error;
    });

  // Cache the promise for React 19 use() hook compatibility
  promiseCache[cacheKey] = {
    promise,
    timestamp: Date.now()
  };

  return promise;
}

// React 19 use() hook-based repository data fetcher
export function useRepositoryData(owner: string, repo: string) {
  // Create stable cache key to prevent unnecessary promise re-creation
  const stableCacheKey = useMemo(() => {
    if (!owner || !repo) return null;
    return CacheKeys.repository(owner, repo);
  }, [owner, repo]);

  // Create promise only when we have valid owner/repo and cache key
  const repositoryPromise = useMemo(() => {
    if (!stableCacheKey || !isClient) return null;
    
    // Check production cache first
    const cachedData = repositoryCache.get<RepositoryData>(stableCacheKey);
    if (cachedData) {
      console.log(`🎯 Using production cached data for ${owner}/${repo}`);
      return Promise.resolve(cachedData);
    }
    
    return createRepositoryDataPromise(owner, repo);
  }, [stableCacheKey, owner, repo]);

  // Use React 19's use() hook to unwrap the promise - only when promise exists and on client
  const data = repositoryPromise && isClient ? use(repositoryPromise) : null;

  // Refresh function for manual updates
  const refresh = useCallback(() => {
    if (!stableCacheKey || !isClient) return Promise.resolve(null);
    
    // Clear both caches
    repositoryCache.delete(stableCacheKey);
    delete promiseCache[stableCacheKey];
    
    console.log(`🔄 Refreshing cache for ${owner}/${repo}`);
    return createRepositoryDataPromise(owner, repo);
  }, [stableCacheKey, owner, repo]);

  // Clear cache for this repository
  const clearCache = useCallback(() => {
    if (!stableCacheKey || !isClient) return;
    repositoryCache.delete(stableCacheKey);
    delete promiseCache[stableCacheKey];
    console.log(`🧹 Cleared cache for ${owner}/${repo}`);
  }, [stableCacheKey]);

  // Memoized return value to prevent unnecessary re-renders
  return useMemo(() => ({
    data,
    loading: false, // use() hook handles loading states via Suspense
    error: null, // use() hook handles errors via Error Boundaries
    refresh,
    clearCache,
    // Helper functions for checking specific data availability
    hasRepository: !!data?.repository,
    hasContributors: !!(data?.contributors && data.contributors.length > 0),
    hasLanguages: !!(data?.languages && Object.keys(data.languages).length > 0),
    hasIssueStats: !!(data?.issueStats)
  }), [data, refresh, clearCache]);
}

// Fallback hook for non-Suspense contexts (backwards compatibility)
export function useRepositoryDataFallback(owner: string, repo: string) {
  const cacheKey = CacheKeys.repository(owner, repo);
  
  // Check production cache first
  const cachedData = repositoryCache.get<RepositoryData>(cacheKey);
  if (cachedData) {
    return {
      data: cachedData,
      loading: false,
      error: null,
      hasRepository: !!cachedData?.repository,
      hasContributors: !!(cachedData?.contributors && cachedData.contributors.length > 0),
      hasLanguages: !!(cachedData?.languages && Object.keys(cachedData.languages).length > 0),
      hasIssueStats: !!(cachedData?.issueStats)
    };
  }

  // Check legacy promise cache
  const cached = promiseCache[cacheKey];
  if (cached) {
    const isExpired = Date.now() - cached.timestamp > PROMISE_CACHE_DURATION;
    if (!isExpired) {
      return {
        data: null,
        loading: true,
        error: null,
        hasRepository: false,
        hasContributors: false,
        hasLanguages: false,
        hasIssueStats: false
      };
    }
  }

  return {
    data: null,
    loading: true,
    error: null,
    hasRepository: false,
    hasContributors: false,
    hasLanguages: false,
    hasIssueStats: false
  };
}

// Export cache management utilities
export const repositoryDataCache = {
  // Clear all cached data
  clearAll: () => {
    repositoryCache.clear();
    Object.keys(promiseCache).forEach(key => delete promiseCache[key]);
    console.log('🧹 Cleared all repository cache');
  },
  
  // Clear expired entries
  cleanup: () => {
    // Production cache has automatic cleanup
    const now = Date.now();
    let cleanedCount = 0;
    Object.keys(promiseCache).forEach(key => {
      if (now - promiseCache[key].timestamp > PROMISE_CACHE_DURATION) {
        delete promiseCache[key];
        cleanedCount++;
      }
    });
    console.log(`🧹 Cleaned ${cleanedCount} expired promise cache entries`);
  },
  
  // Get cache info for debugging
  getInfo: () => {
    const prodStats = repositoryCache.getStats();
    return {
      productionCache: prodStats,
      promiseCache: {
        size: Object.keys(promiseCache).length,
        entries: Object.keys(promiseCache)
      },
      combined: {
        totalEntries: prodStats.entries + Object.keys(promiseCache).length,
        hitRate: prodStats.hitRate,
        memoryUsage: prodStats.memoryUsage
      }
    };
  },

  // Force refresh specific repository
  refresh: (owner: string, repo: string) => {
    const cacheKey = CacheKeys.repository(owner, repo);
    repositoryCache.delete(cacheKey);
    delete promiseCache[cacheKey];
    console.log(`🔄 Force refreshed cache for ${owner}/${repo}`);
  },

  // Get production cache statistics
  getStats: () => repositoryCache.getStats(),

  // Clear by repository owner
  clearByOwner: (owner: string) => {
    const deletedCount = repositoryCache.deleteByTags([`owner:${owner}`]);
    console.log(`🧹 Cleared ${deletedCount} cache entries for owner: ${owner}`);
  }
}; 