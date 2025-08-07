import { EventEmitter } from 'events';

// Log levels and their numeric values for filtering
export enum LogLevel {
  ERROR = 0,
  WARN = 1,
  INFO = 2,
  DEBUG = 3,
  TRACE = 4
}

// Log categories for better organization
export enum LogCategory {
  SYSTEM = 'system',
  API = 'api',
  CACHE = 'cache',
  AUTH = 'auth',
  AGENT = 'agent',
  UI = 'ui',
  PERFORMANCE = 'performance',
  SECURITY = 'security',
  USER = 'user'
}

// Base log entry structure
export interface LogEntry {
  id: string;
  timestamp: Date;
  level: LogLevel;
  category: LogCategory;
  message: string;
  context?: Record<string, unknown>;
  metadata?: {
    userId?: string;
    sessionId?: string;
    requestId?: string;
    userAgent?: string;
    ip?: string;
    duration?: number;
    tags?: string[];
  };
  error?: {
    name: string;
    message: string;
    stack?: string;
    code?: string;
  };
  performance?: {
    startTime: number;
    endTime: number;
    duration: number;
    memoryUsage?: {
      used: number;
      total: number;
    };
  };
}

// Performance tracking context
export interface PerformanceContext {
  startTime: number;
  endTime?: number;
  duration?: number;
  label?: string;
  metadata?: Record<string, unknown>;
  memoryUsage?: any;
}

// Logger configuration
export interface LoggerConfig {
  level: LogLevel;
  enableConsole: boolean;
  enableStorage: boolean;
  enableRemote: boolean;
  remoteEndpoint?: string;
  bufferSize: number;
  flushInterval: number;
  enablePerformanceTracking: boolean;
  enableUserTracking: boolean;
}

class StructuredLogger extends EventEmitter {
  private config: LoggerConfig;
  private logBuffer: LogEntry[] = [];
  private flushTimer: NodeJS.Timeout | null = null;
  private performanceTrackers = new Map<string, PerformanceContext>();
  private logCount = 0;
  private fileLogger: any = null;

  constructor(config: Partial<LoggerConfig> = {}) {
    super();
    
    this.config = {
      level: LogLevel.INFO,
      enableConsole: true,
      enableStorage: typeof window !== 'undefined',
      enableRemote: false,
      bufferSize: 100,
      flushInterval: 5000, // 5 seconds
      enablePerformanceTracking: true,
      enableUserTracking: true,
      ...config
    };

    this.setupFlushTimer();
    this.setupErrorHandlers();
    // Initialize file logger asynchronously to avoid client-side issues
    if (typeof window === 'undefined') {
      this.initializeFileLogger().catch(console.warn);
    }
  }

  // Initialize file logger for server-side operation
  private async initializeFileLogger(): Promise<void> {
    if (typeof window === 'undefined') { // Server-side only
      try {
        // Dynamic import to prevent client-side bundling
        const { FileLogger } = await import('./file-logger');
        this.fileLogger = new FileLogger({
          logDirectory: './logs',
          maxFileSize: 5 * 1024 * 1024, // 5MB
          maxFiles: 20,
          enableRotation: true,
          filePrefix: 'github-ai-agent'
        });
      } catch (error) {
        console.warn('File logger initialization failed:', error);
      }
    }
  }

  // Core logging methods
  error(message: string, context?: Record<string, unknown>, error?: Error): void {
    this.log(LogLevel.ERROR, LogCategory.SYSTEM, message, context, error);
  }

  warn(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.WARN, LogCategory.SYSTEM, message, context);
  }

  info(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.INFO, LogCategory.SYSTEM, message, context);
  }

  debug(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.DEBUG, LogCategory.SYSTEM, message, context);
  }

  trace(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.TRACE, LogCategory.SYSTEM, message, context);
  }

  // Category-specific logging methods
  api(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    this.log(level, LogCategory.API, message, context);
  }

  cache(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    this.log(level, LogCategory.CACHE, message, context);
  }

  auth(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    this.log(level, LogCategory.AUTH, message, context);
  }

  agent(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    this.log(level, LogCategory.AGENT, message, context);
  }

  ui(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    this.log(level, LogCategory.UI, message, context);
  }

  performance(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    this.log(level, LogCategory.PERFORMANCE, message, context);
  }

  security(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    this.log(level, LogCategory.SECURITY, message, context);
  }

  user(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    this.log(level, LogCategory.USER, message, context);
  }

  // Performance tracking methods
  startTimer(label: string, metadata?: Record<string, unknown>): void {
    if (!this.config.enablePerformanceTracking) return;

    this.performanceTrackers.set(label, {
      startTime: Date.now(),
      label,
      metadata
    });
  }

  endTimer(label: string, logMessage?: string): number | null {
    if (!this.config.enablePerformanceTracking) return null;

    const tracker = this.performanceTrackers.get(label);
    if (!tracker) {
      this.warn(`Performance tracker '${label}' not found`);
      return null;
    }

    const endTime = Date.now();
    const duration = endTime - tracker.startTime;

    this.performanceTrackers.delete(label);

    // Log performance measurement
    this.log(LogLevel.INFO, LogCategory.PERFORMANCE, 
      logMessage || `Performance: ${label}`, 
      {
        label,
        duration,
        ...tracker.metadata
      },
      undefined,
      {
        startTime: tracker.startTime,
        endTime,
        duration,
        memoryUsage: this.getMemoryUsage()
      }
    );

    return duration;
  }

  // Measure function execution time
  async measureAsync<T>(
    label: string, 
    fn: () => Promise<T>, 
    metadata?: Record<string, unknown>
  ): Promise<T> {
    this.startTimer(label, metadata);
    try {
      const result = await fn();
      this.endTimer(label, `Async operation completed: ${label}`);
      return result;
    } catch (error) {
      this.endTimer(label, `Async operation failed: ${label}`);
      throw error;
    }
  }

  measureSync<T>(
    label: string, 
    fn: () => T, 
    metadata?: Record<string, unknown>
  ): T {
    this.startTimer(label, metadata);
    try {
      const result = fn();
      this.endTimer(label, `Sync operation completed: ${label}`);
      return result;
    } catch (error) {
      this.endTimer(label, `Sync operation failed: ${label}`);
      throw error;
    }
  }

  // Core logging implementation
  private log(
    level: LogLevel,
    category: LogCategory,
    message: string,
    context?: Record<string, unknown>,
    error?: Error,
    performance?: PerformanceContext
  ): void {
    // Filter based on log level
    if (level > this.config.level) return;

    const logEntry: LogEntry = {
      id: this.generateLogId(),
      timestamp: new Date(),
      level,
      category,
      message,
      context,
      metadata: this.gatherMetadata(),
      ...(error && {
        error: {
          name: error.name,
          message: error.message,
          stack: error.stack,
          code: (error as any).code
        }
      }),
      ...(performance && {
        performance: {
          startTime: performance.startTime,
          endTime: Date.now(),
          duration: Date.now() - performance.startTime,
          memoryUsage: this.getMemoryUsage()
        }
      })
    };

    this.processLogEntry(logEntry);
  }

  private processLogEntry(entry: LogEntry): void {
    // Console output (reduced in production)
    if (this.config.enableConsole) {
      this.logToConsole(entry);
    }

    // File logging for persistent storage (server-side only)
    if (typeof window === 'undefined' && this.fileLogger) {
      this.fileLogger.writeLog(entry).catch((error: any) => {
        console.error('Failed to write to file log:', error);
      });
    }

    // Add to buffer for batch processing
    this.logBuffer.push(entry);

    // Emit event for real-time listeners
    this.emit('log', entry);

    // Auto-flush if buffer is full
    if (this.logBuffer.length >= this.config.bufferSize) {
      this.flush();
    }
  }

  private logToConsole(entry: LogEntry): void {
    const levelLabel = LogLevel[entry.level];
    const timestamp = entry.timestamp.toISOString();
    const category = `[${entry.category.toUpperCase()}]`;
    
    const logData = {
      id: entry.id,
      timestamp,
      level: levelLabel,
      category: entry.category,
      message: entry.message,
      ...(entry.context && { context: entry.context }),
      ...(entry.metadata && { metadata: entry.metadata }),
      ...(entry.error && { error: entry.error }),
      ...(entry.performance && { performance: entry.performance })
    };

    switch (entry.level) {
      case LogLevel.ERROR:
        console.error(`🔴 ${timestamp} ${category} ${entry.message}`, logData);
        break;
      case LogLevel.WARN:
        console.warn(`🟡 ${timestamp} ${category} ${entry.message}`, logData);
        break;
      case LogLevel.INFO:
        console.info(`🔵 ${timestamp} ${category} ${entry.message}`, logData);
        break;
      case LogLevel.DEBUG:
        console.log(`⚪ ${timestamp} ${category} ${entry.message}`, logData);
        break;
      case LogLevel.TRACE:
        console.trace(`⚫ ${timestamp} ${category} ${entry.message}`, logData);
        break;
    }
  }

  private generateLogId(): string {
    return `log-${Date.now()}-${++this.logCount}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private gatherMetadata(): LogEntry['metadata'] {
    const metadata: LogEntry['metadata'] = {};

    if (typeof window !== 'undefined' && this.config.enableUserTracking) {
      metadata.userAgent = navigator.userAgent;
      metadata.sessionId = this.getSessionId();
    }

    return metadata;
  }

  private getSessionId(): string {
    if (typeof window === 'undefined') return 'server';
    
    let sessionId = sessionStorage.getItem('logger-session-id');
    if (!sessionId) {
      sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('logger-session-id', sessionId);
    }
    return sessionId;
  }

  private getMemoryUsage(): { used: number; total: number } | undefined {
    if (typeof window !== 'undefined' && 'memory' in performance) {
      const memory = (performance as any).memory;
      return {
        used: memory.usedJSHeapSize,
        total: memory.totalJSHeapSize
      };
    }
    return undefined;
  }

  private setupFlushTimer(): void {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
    }

    this.flushTimer = setInterval(() => {
      this.flush();
    }, this.config.flushInterval);
  }

  private setupErrorHandlers(): void {
    if (typeof window !== 'undefined') {
      // Global error handler
      window.addEventListener('error', (event) => {
        this.error('Global error caught', {
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno
        }, event.error);
      });

      // Unhandled promise rejection handler
      window.addEventListener('unhandledrejection', (event) => {
        this.error('Unhandled promise rejection', {
          reason: event.reason
        });
      });
    }
  }

  // Batch operations
  async flush(): Promise<void> {
    if (this.logBuffer.length === 0) return;

    const logsToFlush = [...this.logBuffer];
    this.logBuffer = [];

    try {
      // Store locally if enabled
      if (this.config.enableStorage) {
        await this.storeLocally(logsToFlush);
      }

      // Send to remote endpoint if enabled
      if (this.config.enableRemote && this.config.remoteEndpoint) {
        await this.sendToRemote(logsToFlush);
      }

      this.emit('flush', { count: logsToFlush.length, success: true });
    } catch (error) {
      // Put logs back in buffer for retry
      this.logBuffer.unshift(...logsToFlush);
      this.emit('flush', { count: logsToFlush.length, success: false, error });
      console.error('Failed to flush logs:', error);
    }
  }

  private async storeLocally(logs: LogEntry[]): Promise<void> {
    if (typeof window === 'undefined') return;

    try {
      const existingLogs = JSON.parse(localStorage.getItem('app-logs') || '[]');
      const allLogs = [...existingLogs, ...logs];
      
      // Keep only the last 1000 logs to prevent storage overflow
      const recentLogs = allLogs.slice(-1000);
      
      localStorage.setItem('app-logs', JSON.stringify(recentLogs));
    } catch (error) {
      console.error('Failed to store logs locally:', error);
    }
  }

  private async sendToRemote(logs: LogEntry[]): Promise<void> {
    if (!this.config.remoteEndpoint) return;

    const response = await fetch(this.config.remoteEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        logs,
        metadata: {
          timestamp: new Date().toISOString(),
          source: 'github-ai-agent',
          version: '1.0.0'
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Remote logging failed: ${response.status}`);
    }
  }

  // Query and analytics methods
  getLogs(filters?: {
    level?: LogLevel;
    category?: LogCategory;
    startTime?: Date;
    endTime?: Date;
    limit?: number;
  }): LogEntry[] {
    if (typeof window === 'undefined') return [];

    try {
      const logs: LogEntry[] = JSON.parse(localStorage.getItem('app-logs') || '[]');
      
      let filteredLogs = logs;

      if (filters) {
        filteredLogs = logs.filter(log => {
          if (filters.level !== undefined && log.level > filters.level) return false;
          if (filters.category && log.category !== filters.category) return false;
          if (filters.startTime && new Date(log.timestamp) < filters.startTime) return false;
          if (filters.endTime && new Date(log.timestamp) > filters.endTime) return false;
          return true;
        });
      }

      return filters?.limit ? filteredLogs.slice(-filters.limit) : filteredLogs;
    } catch (error) {
      console.error('Failed to get logs:', error);
      return [];
    }
  }

  getLogStats(): {
    total: number;
    byLevel: Record<string, number>;
    byCategory: Record<string, number>;
    errorRate: number;
    avgPerformance: number;
  } {
    const logs = this.getLogs();
    const stats = {
      total: logs.length,
      byLevel: {} as Record<string, number>,
      byCategory: {} as Record<string, number>,
      errorRate: 0,
      avgPerformance: 0
    };

    let errorCount = 0;
    let performanceSum = 0;
    let performanceCount = 0;

    logs.forEach(log => {
      // Count by level
      const levelName = LogLevel[log.level];
      stats.byLevel[levelName] = (stats.byLevel[levelName] || 0) + 1;

      // Count by category
      stats.byCategory[log.category] = (stats.byCategory[log.category] || 0) + 1;

      // Error rate calculation
      if (log.level === LogLevel.ERROR) {
        errorCount++;
      }

      // Performance metrics
      if (log.performance) {
        performanceSum += log.performance.duration;
        performanceCount++;
      }
    });

    stats.errorRate = logs.length > 0 ? (errorCount / logs.length) * 100 : 0;
    stats.avgPerformance = performanceCount > 0 ? performanceSum / performanceCount : 0;

    return stats;
  }

  // Configuration management
  updateConfig(newConfig: Partial<LoggerConfig>): void {
    this.config = { ...this.config, ...newConfig };
    
    if (newConfig.flushInterval) {
      this.setupFlushTimer();
    }
  }

  getConfig(): LoggerConfig {
    return { ...this.config };
  }

  // Session-specific logging
  async saveSessionLogs(sessionId: string): Promise<string | null> {
    if (typeof window !== 'undefined' || !this.fileLogger) return null;
    
    try {
      const sessionLogs = this.getLogs().filter(log => 
        log.metadata?.sessionId === sessionId ||
        log.context?.sessionId === sessionId
      );
      
      if (sessionLogs.length === 0) return null;
      
      await this.fileLogger.writeSessionLogs(sessionId, sessionLogs);
      return `Session logs saved for ${sessionId}`;
    } catch (error) {
      console.warn('Failed to save session logs:', error);
      return null;
    }
  }

  // Archive session logs
  async archiveSessionLogs(sessionId: string): Promise<string | null> {
    if (typeof window !== 'undefined' || !this.fileLogger) return null;
    
    try {
      return await this.fileLogger.archiveSessionLogs(sessionId);
    } catch (error) {
      console.warn('Failed to archive session logs:', error);
      return null;
    }
  }

  // Get file logger stats
  async getFileLogStats(): Promise<any> {
    if (typeof window !== 'undefined' || !this.fileLogger) return null;
    
    try {
      return await this.fileLogger.getLogStats();
    } catch (error) {
      console.warn('Failed to get file log stats:', error);
      return null;
    }
  }

  // Cleanup
  destroy(): void {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
      this.flushTimer = null;
    }
    
    this.flush(); // Final flush
    this.removeAllListeners();
  }
}

// Singleton instance with enhanced file logging for agent workflows
export const logger = new StructuredLogger({
  level: process.env.NODE_ENV === 'development' ? LogLevel.DEBUG : LogLevel.INFO,
  enableConsole: process.env.NODE_ENV === 'development' ? true : false, // Reduced console output in production
  enableStorage: true,
  enableRemote: false, // Will be enabled later with monitoring endpoint
  enablePerformanceTracking: true,
  enableUserTracking: true
});

// Export convenience functions
export const logError = logger.error.bind(logger);
export const logWarn = logger.warn.bind(logger);
export const logInfo = logger.info.bind(logger);
export const logDebug = logger.debug.bind(logger);
export const logTrace = logger.trace.bind(logger);

// Export category-specific loggers
export const apiLogger = {
  error: (msg: string, ctx?: Record<string, unknown>, err?: Error) => logger.api(LogLevel.ERROR, msg, ctx),
  warn: (msg: string, ctx?: Record<string, unknown>) => logger.api(LogLevel.WARN, msg, ctx),
  info: (msg: string, ctx?: Record<string, unknown>) => logger.api(LogLevel.INFO, msg, ctx),
  debug: (msg: string, ctx?: Record<string, unknown>) => logger.api(LogLevel.DEBUG, msg, ctx)
};

export const cacheLogger = {
  error: (msg: string, ctx?: Record<string, unknown>, err?: Error) => logger.cache(LogLevel.ERROR, msg, ctx),
  warn: (msg: string, ctx?: Record<string, unknown>) => logger.cache(LogLevel.WARN, msg, ctx),
  info: (msg: string, ctx?: Record<string, unknown>) => logger.cache(LogLevel.INFO, msg, ctx),
  debug: (msg: string, ctx?: Record<string, unknown>) => logger.cache(LogLevel.DEBUG, msg, ctx)
};

export const agentLogger = {
  error: (msg: string, ctx?: Record<string, unknown>, err?: Error) => logger.agent(LogLevel.ERROR, msg, ctx),
  warn: (msg: string, ctx?: Record<string, unknown>) => logger.agent(LogLevel.WARN, msg, ctx),
  info: (msg: string, ctx?: Record<string, unknown>) => logger.agent(LogLevel.INFO, msg, ctx),
  debug: (msg: string, ctx?: Record<string, unknown>) => logger.agent(LogLevel.DEBUG, msg, ctx)
};

export const performanceLogger = {
  startTimer: logger.startTimer.bind(logger),
  endTimer: logger.endTimer.bind(logger),
  measureAsync: logger.measureAsync.bind(logger),
  measureSync: logger.measureSync.bind(logger)
};

// Default export
export default logger; 