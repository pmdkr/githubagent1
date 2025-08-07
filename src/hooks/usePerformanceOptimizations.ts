'use client';

import { useCallback, useRef, useEffect, useState } from 'react';

// Debounce hook for performance optimization
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Throttle hook for performance optimization
export function useThrottle<T>(value: T, limit: number): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastRan.current >= limit) {
        setThrottledValue(value);
        lastRan.current = Date.now();
      }
    }, limit - (Date.now() - lastRan.current));

    return () => {
      clearTimeout(handler);
    };
  }, [value, limit]);

  return throttledValue;
}

// Performance monitoring hook
export function usePerformanceMonitor(componentName: string) {
  const renderStartTime = useRef<number>(0);
  const renderCount = useRef<number>(0);

  useEffect(() => {
    renderStartTime.current = performance.now();
    renderCount.current++;
  });

  useEffect(() => {
    const renderEndTime = performance.now();
    const renderDuration = renderEndTime - renderStartTime.current;
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Performance] ${componentName} render #${renderCount.current}: ${renderDuration.toFixed(2)}ms`);
      
      // Warn about slow renders
      if (renderDuration > 16) { // 60fps threshold
        console.warn(`[Performance] Slow render detected in ${componentName}: ${renderDuration.toFixed(2)}ms`);
      }
    }
  });

  return {
    renderCount: renderCount.current,
    logPerformance: useCallback((operation: string, startTime: number) => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`[Performance] ${componentName}.${operation}: ${duration.toFixed(2)}ms`);
      }
      
      return duration;
    }, [componentName])
  };
}

// Memory leak prevention hook
export function useMemoryLeakPrevention() {
  const subscriptions = useRef<Array<() => void>>([]);
  const timeouts = useRef<Array<NodeJS.Timeout>>([]);
  const intervals = useRef<Array<NodeJS.Timeout>>([]);

  const addSubscription = useCallback((cleanup: () => void) => {
    subscriptions.current.push(cleanup);
    return () => {
      const index = subscriptions.current.indexOf(cleanup);
      if (index > -1) {
        subscriptions.current.splice(index, 1);
      }
    };
  }, []);

  const addTimeout = useCallback((timeout: NodeJS.Timeout) => {
    timeouts.current.push(timeout);
    return () => {
      const index = timeouts.current.indexOf(timeout);
      if (index > -1) {
        clearTimeout(timeout);
        timeouts.current.splice(index, 1);
      }
    };
  }, []);

  const addInterval = useCallback((interval: NodeJS.Timeout) => {
    intervals.current.push(interval);
    return () => {
      const index = intervals.current.indexOf(interval);
      if (index > -1) {
        clearInterval(interval);
        intervals.current.splice(index, 1);
      }
    };
  }, []);

  const cleanupAll = useCallback(() => {
    // Cleanup all subscriptions
    subscriptions.current.forEach(cleanup => {
      try {
        cleanup();
      } catch (error) {
        console.warn('Error during subscription cleanup:', error);
      }
    });
    subscriptions.current = [];

    // Clear all timeouts
    timeouts.current.forEach(timeout => {
      clearTimeout(timeout);
    });
    timeouts.current = [];

    // Clear all intervals
    intervals.current.forEach(interval => {
      clearInterval(interval);
    });
    intervals.current = [];
  }, []);

  useEffect(() => {
    return cleanupAll;
  }, [cleanupAll]);

  return {
    addSubscription,
    addTimeout,
    addInterval,
    cleanupAll
  };
}

// Optimized event handler hook
export function useOptimizedEventHandler<T extends (...args: any[]) => any>(
  handler: T,
  dependencies: any[],
  options: {
    debounce?: number;
    throttle?: number;
    immediate?: boolean;
  } = {}
): T {
  const { debounce, throttle, immediate = false } = options;
  const handlerRef = useRef<T>(handler);
  const lastCallTime = useRef<number>(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Update handler ref when dependencies change
  useEffect(() => {
    handlerRef.current = handler;
  }, dependencies);

  return useCallback((...args: Parameters<T>) => {
    const now = Date.now();

    const executeHandler = () => {
      lastCallTime.current = now;
      return handlerRef.current(...args);
    };

    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Handle immediate execution
    if (immediate && !debounce && !throttle) {
      return executeHandler();
    }

    // Handle throttling
    if (throttle && now - lastCallTime.current < throttle) {
      return;
    }

    // Handle debouncing
    if (debounce) {
      timeoutRef.current = setTimeout(executeHandler, debounce);
      return;
    }

    // Execute immediately if no debounce/throttle
    return executeHandler();
  }, [debounce, throttle, immediate]) as T;
}

// Component intersection observer hook for performance
export function useIntersectionObserver(
  options: IntersectionObserverInit = {}
) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [wasIntersecting, setWasIntersecting] = useState(false);
  const targetRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (!targetRef.current) return;

    observerRef.current = new IntersectionObserver(([entry]) => {
      const isCurrentlyIntersecting = entry.isIntersecting;
      setIsIntersecting(isCurrentlyIntersecting);
      
      if (isCurrentlyIntersecting) {
        setWasIntersecting(true);
      }
    }, {
      threshold: 0.1,
      rootMargin: '50px',
      ...options
    });

    observerRef.current.observe(targetRef.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [options]);

  return {
    ref: targetRef,
    isIntersecting,
    wasIntersecting
  };
}

// Batch state updates hook for performance
export function useBatchedUpdates() {
  const pendingUpdates = useRef<Array<() => void>>([]);
  const isScheduled = useRef(false);

  const scheduleUpdate = useCallback((update: () => void) => {
    pendingUpdates.current.push(update);

    if (!isScheduled.current) {
      isScheduled.current = true;
      
      // Use requestIdleCallback if available, otherwise setTimeout
      if (typeof requestIdleCallback !== 'undefined') {
        requestIdleCallback(() => {
          pendingUpdates.current.forEach(update => update());
          pendingUpdates.current = [];
          isScheduled.current = false;
        });
      } else {
        setTimeout(() => {
          pendingUpdates.current.forEach(update => update());
          pendingUpdates.current = [];
          isScheduled.current = false;
        }, 0);
      }
    }
  }, []);

  return { scheduleUpdate };
}