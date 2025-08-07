import { EventEmitter } from 'events';
import { logger, LogLevel, LogCategory } from './logger';

// Metric types
export enum MetricType {
  COUNTER = 'counter',
  GAUGE = 'gauge',
  HISTOGRAM = 'histogram',
  TIMER = 'timer'
}

// Metric categories for organization
export enum MetricCategory {
  API = 'api',
  CACHE = 'cache',
  AGENT = 'agent',
  USER = 'user',
  SYSTEM = 'system',
  PERFORMANCE = 'performance'
}

// Base metric interface
export interface Metric {
  id: string;
  name: string;
  type: MetricType;
  category: MetricCategory;
  value: number;
  timestamp: Date;
  tags: Record<string, string>;
  metadata?: Record<string, unknown>;
}

// Histogram for tracking distributions
export interface HistogramData {
  count: number;
  sum: number;
  min: number;
  max: number;
  avg: number;
  p50: number;
  p95: number;
  p99: number;
  buckets: Record<string, number>;
}

// Aggregated metrics for dashboards
export interface MetricsSummary {
  timestamp: Date;
  api: {
    totalRequests: number;
    averageResponseTime: number;
    errorRate: number;
    slowestEndpoints: Array<{ endpoint: string; averageTime: number }>;
  };
  cache: {
    hitRate: number;
    totalRequests: number;
    evictionRate: number;
    memoryUsage: number;
  };
  agents: {
    totalAnalyses: number;
    averageAnalysisTime: number;
    successRate: number;
    activeAgents: number;
  };
  users: {
    activeUsers: number;
    totalSessions: number;
    averageSessionDuration: number;
    popularFeatures: Array<{ feature: string; usage: number }>;
  };
  system: {
    memoryUsage: number;
    cpuUsage?: number;
    responseTime: number;
    errorCount: number;
  };
}

// Performance tracking interface
export interface PerformanceTracker {
  startTime: number;
  endTime?: number;
  duration?: number;
  metadata: Record<string, unknown>;
}

class MetricsCollector extends EventEmitter {
  private metrics = new Map<string, Metric[]>();
  private counters = new Map<string, number>();
  private gauges = new Map<string, number>();
  private histograms = new Map<string, number[]>();
  private timers = new Map<string, PerformanceTracker>();
  
  private aggregationInterval = 30000; // 30 seconds
  private maxMetricsPerType = 1000;
  private aggregationTimer: NodeJS.Timeout | null = null;

  constructor() {
    super();
    this.startAggregation();
    this.setupLoggerIntegration();
  }

  // Counter methods (values that only increase)
  incrementCounter(name: string, category: MetricCategory, tags: Record<string, string> = {}, value = 1): void {
    const key = this.getMetricKey(name, category, tags);
    const currentValue = this.counters.get(key) || 0;
    const newValue = currentValue + value;
    
    this.counters.set(key, newValue);
    this.recordMetric({
      id: this.generateMetricId(),
      name,
      type: MetricType.COUNTER,
      category,
      value: newValue,
      timestamp: new Date(),
      tags
    });

    this.emit('counter:increment', { name, category, tags, value: newValue });
  }

  // Gauge methods (values that can go up or down)
  setGauge(name: string, category: MetricCategory, value: number, tags: Record<string, string> = {}): void {
    const key = this.getMetricKey(name, category, tags);
    this.gauges.set(key, value);
    
    this.recordMetric({
      id: this.generateMetricId(),
      name,
      type: MetricType.GAUGE,
      category,
      value,
      timestamp: new Date(),
      tags
    });

    this.emit('gauge:set', { name, category, tags, value });
  }

  incrementGauge(name: string, category: MetricCategory, delta: number, tags: Record<string, string> = {}): void {
    const key = this.getMetricKey(name, category, tags);
    const currentValue = this.gauges.get(key) || 0;
    const newValue = currentValue + delta;
    this.setGauge(name, category, newValue, tags);
  }

  // Histogram methods (for tracking distributions)
  recordValue(name: string, category: MetricCategory, value: number, tags: Record<string, string> = {}): void {
    const key = this.getMetricKey(name, category, tags);
    const values = this.histograms.get(key) || [];
    
    values.push(value);
    
    // Keep only the last N values to prevent memory growth
    if (values.length > this.maxMetricsPerType) {
      values.shift();
    }
    
    this.histograms.set(key, values);
    
    this.recordMetric({
      id: this.generateMetricId(),
      name,
      type: MetricType.HISTOGRAM,
      category,
      value,
      timestamp: new Date(),
      tags
    });

    this.emit('histogram:record', { name, category, tags, value });
  }

  // Timer methods (for measuring durations)
  startTimer(name: string, category: MetricCategory, metadata: Record<string, unknown> = {}): string {
    const timerId = `${name}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    this.timers.set(timerId, {
      startTime: Date.now(),
      metadata: { name, category, ...metadata }
    });

    return timerId;
  }

  endTimer(timerId: string, tags: Record<string, string> = {}): number | null {
    const timer = this.timers.get(timerId);
    if (!timer) {
      logger.warn('Timer not found', { timerId });
      return null;
    }

    const endTime = Date.now();
    const duration = endTime - timer.startTime;
    
    timer.endTime = endTime;
    timer.duration = duration;

    const metadata = timer.metadata;
    const name = metadata.name as string;
    const category = metadata.category as MetricCategory;

    // Record as histogram for distribution analysis
    this.recordValue(name, category, duration, tags);
    
    // Record as individual timer metric
    this.recordMetric({
      id: this.generateMetricId(),
      name,
      type: MetricType.TIMER,
      category,
      value: duration,
      timestamp: new Date(),
      tags,
      metadata: timer.metadata
    });

    this.timers.delete(timerId);
    this.emit('timer:end', { name, category, tags, duration, metadata: timer.metadata });
    
    return duration;
  }

  // Convenient timer wrapper for async functions
  async measureAsync<T>(
    name: string,
    category: MetricCategory,
    fn: () => Promise<T>,
    tags: Record<string, string> = {}
  ): Promise<T> {
    const timerId = this.startTimer(name, category, { type: 'async' });
    
    try {
      const result = await fn();
      this.endTimer(timerId, { ...tags, status: 'success' });
      return result;
    } catch (error) {
      this.endTimer(timerId, { ...tags, status: 'error' });
      this.incrementCounter('errors', MetricCategory.SYSTEM, { 
        ...tags, 
        operation: name,
        error: error instanceof Error ? error.name : 'Unknown'
      });
      throw error;
    }
  }

  // Convenient timer wrapper for sync functions
  measureSync<T>(
    name: string,
    category: MetricCategory,
    fn: () => T,
    tags: Record<string, string> = {}
  ): T {
    const timerId = this.startTimer(name, category, { type: 'sync' });
    
    try {
      const result = fn();
      this.endTimer(timerId, { ...tags, status: 'success' });
      return result;
    } catch (error) {
      this.endTimer(timerId, { ...tags, status: 'error' });
      this.incrementCounter('errors', MetricCategory.SYSTEM, { 
        ...tags, 
        operation: name,
        error: error instanceof Error ? error.name : 'Unknown'
      });
      throw error;
    }
  }

  // Get histogram statistics
  getHistogramStats(name: string, category: MetricCategory, tags: Record<string, string> = {}): HistogramData | null {
    const key = this.getMetricKey(name, category, tags);
    const values = this.histograms.get(key);
    
    if (!values || values.length === 0) {
      return null;
    }

    const sorted = [...values].sort((a, b) => a - b);
    const count = sorted.length;
    const sum = sorted.reduce((a, b) => a + b, 0);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const avg = sum / count;

    // Calculate percentiles
    const p50 = this.percentile(sorted, 0.5);
    const p95 = this.percentile(sorted, 0.95);
    const p99 = this.percentile(sorted, 0.99);

    // Create buckets for histogram visualization
    const buckets = this.createBuckets(sorted);

    return { count, sum, min, max, avg, p50, p95, p99, buckets };
  }

  // Get current metrics summary
  getMetricsSummary(): MetricsSummary {
    const now = new Date();
    
    return {
      timestamp: now,
      api: this.getApiMetrics(),
      cache: this.getCacheMetrics(),
      agents: this.getAgentMetrics(),
      users: this.getUserMetrics(),
      system: this.getSystemMetrics()
    };
  }

  // Get recent metrics for a specific type
  getRecentMetrics(
    name?: string,
    category?: MetricCategory,
    type?: MetricType,
    limit = 100
  ): Metric[] {
    let allMetrics: Metric[] = [];
    
    for (const metrics of this.metrics.values()) {
      allMetrics = [...allMetrics, ...metrics];
    }

    // Apply filters
    let filtered = allMetrics;
    
    if (name) {
      filtered = filtered.filter(m => m.name === name);
    }
    
    if (category) {
      filtered = filtered.filter(m => m.category === category);
    }
    
    if (type) {
      filtered = filtered.filter(m => m.type === type);
    }

    // Sort by timestamp (newest first) and limit
    return filtered
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  // Export metrics for external monitoring systems
  exportMetrics(format: 'json' | 'prometheus' = 'json'): string {
    if (format === 'prometheus') {
      return this.exportPrometheusFormat();
    }
    
    const summary = this.getMetricsSummary();
    const recentMetrics = this.getRecentMetrics(undefined, undefined, undefined, 1000);
    
    return JSON.stringify({
      summary,
      recentMetrics,
      counters: Object.fromEntries(this.counters),
      gauges: Object.fromEntries(this.gauges),
      histograms: Object.fromEntries(
        Array.from(this.histograms.entries()).map(([key, values]) => [
          key,
          this.getHistogramStats('', MetricCategory.SYSTEM, {}) // Simplified for export
        ])
      )
    }, null, 2);
  }

  // Clear old metrics to prevent memory leaks
  cleanup(): void {
    const cutoffTime = Date.now() - (24 * 60 * 60 * 1000); // 24 hours ago
    
    for (const [key, metrics] of this.metrics.entries()) {
      const filtered = metrics.filter(m => m.timestamp.getTime() > cutoffTime);
      
      if (filtered.length === 0) {
        this.metrics.delete(key);
      } else {
        this.metrics.set(key, filtered);
      }
    }

    this.emit('metrics:cleanup', { cutoffTime, remainingMetrics: this.metrics.size });
  }

  // Private helper methods
  private recordMetric(metric: Metric): void {
    const key = this.getMetricKey(metric.name, metric.category, metric.tags);
    const metrics = this.metrics.get(key) || [];
    
    metrics.push(metric);
    
    // Keep only recent metrics
    if (metrics.length > this.maxMetricsPerType) {
      metrics.shift();
    }
    
    this.metrics.set(key, metrics);
    this.emit('metric:recorded', metric);
  }

  private getMetricKey(name: string, category: MetricCategory, tags: Record<string, string>): string {
    const tagString = Object.entries(tags)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}=${v}`)
      .join(',');
    
    return `${category}.${name}${tagString ? `{${tagString}}` : ''}`;
  }

  private generateMetricId(): string {
    return `metric-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private percentile(sortedArray: number[], p: number): number {
    const index = (sortedArray.length - 1) * p;
    const lower = Math.floor(index);
    const upper = Math.ceil(index);
    
    if (lower === upper) {
      return sortedArray[lower];
    }
    
    return sortedArray[lower] * (upper - index) + sortedArray[upper] * (index - lower);
  }

  private createBuckets(values: number[]): Record<string, number> {
    const buckets: Record<string, number> = {};
    const bucketBounds = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, Infinity];
    
    for (let i = 0; i < bucketBounds.length; i++) {
      const bound = bucketBounds[i];
      const label = bound === Infinity ? '+Inf' : bound.toString();
      buckets[label] = values.filter(v => v <= bound).length;
    }
    
    return buckets;
  }

  private startAggregation(): void {
    if (this.aggregationTimer) {
      clearInterval(this.aggregationTimer);
    }

    this.aggregationTimer = setInterval(() => {
      const summary = this.getMetricsSummary();
      this.emit('metrics:aggregated', summary);
      
      // Log important metrics
      logger.performance(LogLevel.INFO, 'Metrics aggregated', {
        apiRequests: summary.api.totalRequests,
        cacheHitRate: summary.cache.hitRate,
        agentAnalyses: summary.agents.totalAnalyses,
        activeUsers: summary.users.activeUsers,
        memoryUsage: summary.system.memoryUsage
      });
      
      // Cleanup old metrics
      this.cleanup();
    }, this.aggregationInterval);
  }

  private setupLoggerIntegration(): void {
    // Listen to logger events and create metrics
    logger.on('log', (logEntry) => {
      // Count log entries by level and category
      this.incrementCounter('log_entries', MetricCategory.SYSTEM, {
        level: logEntry.level.toString(),
        category: logEntry.category
      });

      // Track performance logs
      if (logEntry.performance) {
        this.recordValue(
          'operation_duration',
          MetricCategory.PERFORMANCE,
          logEntry.performance.duration,
          { category: logEntry.category }
        );
      }

      // Track errors
      if (logEntry.error) {
        this.incrementCounter('errors', MetricCategory.SYSTEM, {
          errorType: logEntry.error.name,
          category: logEntry.category
        });
      }
    });
  }

  // Metric category implementations
  private getApiMetrics() {
    const requests = this.counters.get('api.requests') || 0;
    const errors = this.counters.get('api.errors') || 0;
    const responseTimeStats = this.getHistogramStats('api_response_time', MetricCategory.API);
    
    return {
      totalRequests: requests,
      averageResponseTime: responseTimeStats?.avg || 0,
      errorRate: requests > 0 ? (errors / requests) * 100 : 0,
      slowestEndpoints: this.getSlowEndpoints()
    };
  }

  private getCacheMetrics() {
    const hits = this.counters.get('cache.hits') || 0;
    const misses = this.counters.get('cache.misses') || 0;
    const total = hits + misses;
    
    return {
      hitRate: total > 0 ? (hits / total) * 100 : 0,
      totalRequests: total,
      evictionRate: this.counters.get('cache.evictions') || 0,
      memoryUsage: this.gauges.get('cache.memory_usage') || 0
    };
  }

  private getAgentMetrics() {
    return {
      totalAnalyses: this.counters.get('agent.analyses') || 0,
      averageAnalysisTime: this.getHistogramStats('agent_analysis_time', MetricCategory.AGENT)?.avg || 0,
      successRate: this.calculateAgentSuccessRate(),
      activeAgents: this.gauges.get('agent.active_count') || 0
    };
  }

  private getUserMetrics() {
    return {
      activeUsers: this.gauges.get('user.active_count') || 0,
      totalSessions: this.counters.get('user.sessions') || 0,
      averageSessionDuration: this.getHistogramStats('user_session_duration', MetricCategory.USER)?.avg || 0,
      popularFeatures: this.getPopularFeatures()
    };
  }

  private getSystemMetrics() {
    return {
      memoryUsage: this.getMemoryUsage(),
      responseTime: this.getHistogramStats('system_response_time', MetricCategory.SYSTEM)?.avg || 0,
      errorCount: this.counters.get('system.errors') || 0
    };
  }

  private getSlowEndpoints(): Array<{ endpoint: string; averageTime: number }> {
    // Implementation would track endpoint-specific metrics
    return [];
  }

  private calculateAgentSuccessRate(): number {
    const total = this.counters.get('agent.total') || 0;
    const failed = this.counters.get('agent.failed') || 0;
    return total > 0 ? ((total - failed) / total) * 100 : 0;
  }

  private getPopularFeatures(): Array<{ feature: string; usage: number }> {
    // Implementation would track feature usage
    return [];
  }

  private getMemoryUsage(): number {
    if (typeof window !== 'undefined' && 'memory' in performance) {
      const memory = (performance as any).memory;
      return memory.usedJSHeapSize / (1024 * 1024); // MB
    }
    return 0;
  }

  private exportPrometheusFormat(): string {
    let output = '';
    
    // Export counters
    for (const [key, value] of this.counters.entries()) {
      output += `# TYPE ${key} counter\n`;
      output += `${key} ${value}\n`;
    }
    
    // Export gauges
    for (const [key, value] of this.gauges.entries()) {
      output += `# TYPE ${key} gauge\n`;
      output += `${key} ${value}\n`;
    }
    
    return output;
  }

  destroy(): void {
    if (this.aggregationTimer) {
      clearInterval(this.aggregationTimer);
      this.aggregationTimer = null;
    }
    
    this.removeAllListeners();
    this.metrics.clear();
    this.counters.clear();
    this.gauges.clear();
    this.histograms.clear();
    this.timers.clear();
  }
}

// Singleton instance
export const metrics = new MetricsCollector();

// Export convenience functions
export const incrementCounter = metrics.incrementCounter.bind(metrics);
export const setGauge = metrics.setGauge.bind(metrics);
export const recordValue = metrics.recordValue.bind(metrics);
export const startTimer = metrics.startTimer.bind(metrics);
export const endTimer = metrics.endTimer.bind(metrics);
export const measureAsync = metrics.measureAsync.bind(metrics);
export const measureSync = metrics.measureSync.bind(metrics);

// Default export
export default metrics; 