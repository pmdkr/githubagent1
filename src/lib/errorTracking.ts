'use client';

import { EventEmitter } from 'events';
import { logger, LogLevel, LogCategory } from './logger';
import { metrics, MetricCategory } from './metrics';

// Error severity levels
export enum ErrorSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

// Error categories for classification
export enum ErrorType {
  JAVASCRIPT = 'javascript',
  API = 'api',
  NETWORK = 'network',
  AUTHENTICATION = 'authentication',
  PERMISSION = 'permission',
  VALIDATION = 'validation',
  TIMEOUT = 'timeout',
  RATE_LIMIT = 'rate_limit',
  SYSTEM = 'system',
  USER_ACTION = 'user_action'
}

// Comprehensive error information
export interface ErrorInfo {
  id: string;
  type: ErrorType;
  severity: ErrorSeverity;
  message: string;
  stack?: string;
  timestamp: Date;
  context: {
    userId?: string;
    sessionId?: string;
    page?: string;
    userAgent?: string;
    url?: string;
    component?: string;
    action?: string;
    additionalData?: Record<string, unknown>;
  };
  resolution?: {
    status: 'pending' | 'investigating' | 'resolved' | 'ignored';
    assignee?: string;
    notes?: string;
    resolvedAt?: Date;
  };
  occurrences: number;
  firstSeen: Date;
  lastSeen: Date;
  affectedUsers: Set<string>;
}

// Error alert configuration
export interface AlertConfig {
  enabled: boolean;
  thresholds: {
    errorRate: number; // Percentage of errors per requests
    criticalErrors: number; // Number of critical errors
    newErrors: number; // Number of new unique errors
    timeWindow: number; // Time window in minutes
  };
  channels: {
    email?: string[];
    slack?: string;
    webhook?: string;
  };
}

// Error reporting interface
export interface ErrorReport {
  period: {
    start: Date;
    end: Date;
  };
  summary: {
    totalErrors: number;
    uniqueErrors: number;
    affectedUsers: number;
    errorRate: number;
    topErrors: Array<{
      message: string;
      occurrences: number;
      severity: ErrorSeverity;
    }>;
  };
  breakdown: {
    byType: Record<ErrorType, number>;
    bySeverity: Record<ErrorSeverity, number>;
    byPage: Record<string, number>;
    byUser: Record<string, number>;
  };
  trends: {
    hourly: Array<{ hour: number; count: number }>;
    daily: Array<{ day: string; count: number }>;
  };
}

class ErrorTracker extends EventEmitter {
  private errors = new Map<string, ErrorInfo>();
  private errorHistory: ErrorInfo[] = [];
  private alertConfig: AlertConfig;
  private lastAlertTime = 0;
  private readonly maxHistorySize = 10000;
  private readonly alertCooldown = 5 * 60 * 1000; // 5 minutes

  constructor() {
    super();
    
    this.alertConfig = {
      enabled: true,
      thresholds: {
        errorRate: 10, // 10% error rate
        criticalErrors: 5, // 5 critical errors
        newErrors: 10, // 10 new errors
        timeWindow: 10 // 10 minute window
      },
      channels: {
        email: [], // Configure email addresses
        // slack: '', // Configure Slack webhook
        // webhook: '' // Configure custom webhook
      }
    };

    this.setupGlobalErrorHandlers();
  }

  // Track a new error
  trackError(
    error: Error | string,
    type: ErrorType,
    severity: ErrorSeverity,
    context: Partial<ErrorInfo['context']> = {}
  ): string {
    const errorMessage = typeof error === 'string' ? error : error.message;
    const errorStack = error instanceof Error ? error.stack : undefined;
    const errorId = this.generateErrorHash(errorMessage, errorStack, context);
    
    const now = new Date();
    
    // Check if we've seen this error before
    const existingError = this.errors.get(errorId);
    
    if (existingError) {
      // Update existing error
      existingError.occurrences++;
      existingError.lastSeen = now;
      if (context.userId) {
        existingError.affectedUsers.add(context.userId);
      }
    } else {
      // Create new error entry
      const errorInfo: ErrorInfo = {
        id: errorId,
        type,
        severity,
        message: errorMessage,
        stack: errorStack,
        timestamp: now,
        context: {
          userId: context.userId,
          sessionId: context.sessionId || this.getCurrentSessionId(),
          page: context.page || this.getCurrentPage(),
          userAgent: context.userAgent || this.getUserAgent(),
          url: context.url || this.getCurrentUrl(),
          component: context.component,
          action: context.action,
          additionalData: context.additionalData
        },
        occurrences: 1,
        firstSeen: now,
        lastSeen: now,
        affectedUsers: new Set(context.userId ? [context.userId] : [])
      };

      this.errors.set(errorId, errorInfo);
      this.errorHistory.push(errorInfo);
      
      // Trim history if too large
      if (this.errorHistory.length > this.maxHistorySize) {
        this.errorHistory = this.errorHistory.slice(-this.maxHistorySize);
      }
    }

    // Record metrics
    this.recordErrorMetrics(type, severity, context);
    
    // Log the error
    this.logError(errorMessage, type, severity, context, error instanceof Error ? error : undefined);
    
    // Check for alerts
    this.checkAlerts();
    
    // Emit event
    this.emit('error:tracked', {
      id: errorId,
      type,
      severity,
      message: errorMessage,
      isNew: !existingError
    });

    return errorId;
  }

  // Track API errors specifically
  trackApiError(
    endpoint: string,
    statusCode: number,
    error: string,
    context: Partial<ErrorInfo['context']> = {}
  ): string {
    const severity = this.getApiErrorSeverity(statusCode);
    const type = this.getApiErrorType(statusCode);
    
    return this.trackError(
      `API Error ${statusCode}: ${error}`,
      type,
      severity,
      {
        ...context,
        component: 'API',
        action: endpoint,
        additionalData: {
          ...context.additionalData,
          statusCode,
          endpoint
        }
      }
    );
  }

  // Track user action errors
  trackUserActionError(
    action: string,
    error: string,
    context: Partial<ErrorInfo['context']> = {}
  ): string {
    return this.trackError(
      error,
      ErrorType.USER_ACTION,
      ErrorSeverity.MEDIUM,
      {
        ...context,
        action,
        component: 'UserAction'
      }
    );
  }

  // Track agent/analysis errors
  trackAgentError(
    agentType: string,
    sessionId: string,
    error: string,
    context: Partial<ErrorInfo['context']> = {}
  ): string {
    return this.trackError(
      `Agent Error (${agentType}): ${error}`,
      ErrorType.SYSTEM,
      ErrorSeverity.HIGH,
      {
        ...context,
        sessionId,
        component: 'Agent',
        action: agentType,
        additionalData: {
          ...context.additionalData,
          agentType
        }
      }
    );
  }

  // Get error statistics
  getErrorStats(timeWindow?: number): {
    total: number;
    byType: Record<ErrorType, number>;
    bySeverity: Record<ErrorSeverity, number>;
    errorRate: number;
    topErrors: Array<{ message: string; occurrences: number }>;
  } {
    const windowStart = timeWindow 
      ? new Date(Date.now() - timeWindow * 60 * 1000)
      : new Date(0);

    const recentErrors = this.errorHistory.filter(error => 
      error.lastSeen >= windowStart
    );

    const byType: Record<ErrorType, number> = {} as Record<ErrorType, number>;
    const bySeverity: Record<ErrorSeverity, number> = {} as Record<ErrorSeverity, number>;

    recentErrors.forEach(error => {
      byType[error.type] = (byType[error.type] || 0) + error.occurrences;
      bySeverity[error.severity] = (bySeverity[error.severity] || 0) + error.occurrences;
    });

    const topErrors = Array.from(this.errors.values())
      .filter(error => error.lastSeen >= windowStart)
      .sort((a, b) => b.occurrences - a.occurrences)
      .slice(0, 10)
      .map(error => ({
        message: error.message,
        occurrences: error.occurrences
      }));

    // Calculate error rate (this would need total request count in real implementation)
    const totalOperations = 1000; // Placeholder
    const errorRate = (recentErrors.length / totalOperations) * 100;

    return {
      total: recentErrors.reduce((sum, error) => sum + error.occurrences, 0),
      byType,
      bySeverity,
      errorRate,
      topErrors
    };
  }

  // Generate error report
  generateReport(startDate: Date, endDate: Date): ErrorReport {
    const periodErrors = this.errorHistory.filter(error =>
      error.timestamp >= startDate && error.timestamp <= endDate
    );

    const summary = {
      totalErrors: periodErrors.reduce((sum, error) => sum + error.occurrences, 0),
      uniqueErrors: periodErrors.length,
      affectedUsers: new Set(
        periodErrors.flatMap(error => Array.from(error.affectedUsers))
      ).size,
      errorRate: 0, // Would calculate based on total operations
      topErrors: periodErrors
        .sort((a, b) => b.occurrences - a.occurrences)
        .slice(0, 5)
        .map(error => ({
          message: error.message,
          occurrences: error.occurrences,
          severity: error.severity
        }))
    };

    const breakdown = {
      byType: this.groupBy(periodErrors, 'type'),
      bySeverity: this.groupBy(periodErrors, 'severity'),
      byPage: this.groupBy(periodErrors, error => error.context.page || 'unknown'),
      byUser: this.groupBy(periodErrors, error => error.context.userId || 'anonymous')
    };

    const trends = {
      hourly: this.generateHourlyTrend(periodErrors),
      daily: this.generateDailyTrend(periodErrors)
    };

    return {
      period: { start: startDate, end: endDate },
      summary,
      breakdown,
      trends
    };
  }

  // Resolve an error
  resolveError(
    errorId: string,
    resolution: Partial<ErrorInfo['resolution']>
  ): boolean {
    const error = this.errors.get(errorId);
    if (!error) return false;

    error.resolution = {
      status: 'resolved',
      ...resolution,
      resolvedAt: new Date()
    };

    this.emit('error:resolved', { errorId, resolution });
    return true;
  }

  // Configure alerting
  configureAlerts(config: Partial<AlertConfig>): void {
    this.alertConfig = { ...this.alertConfig, ...config };
  }

  // Private methods
  private setupGlobalErrorHandlers(): void {
    if (typeof window === 'undefined') return;

    // JavaScript errors
    window.addEventListener('error', (event) => {
      this.trackError(
        event.error || event.message,
        ErrorType.JAVASCRIPT,
        ErrorSeverity.HIGH,
        {
          page: window.location.pathname,
          additionalData: {
            filename: event.filename,
            lineno: event.lineno,
            colno: event.colno
          }
        }
      );
    });

    // Unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
      this.trackError(
        `Unhandled Promise Rejection: ${event.reason}`,
        ErrorType.JAVASCRIPT,
        ErrorSeverity.HIGH,
        {
          page: window.location.pathname,
          additionalData: {
            reason: event.reason
          }
        }
      );
    });
  }

  private generateErrorHash(
    message: string,
    stack?: string,
    context?: Partial<ErrorInfo['context']>
  ): string {
    const key = `${message}:${stack?.split('\n')[0] || ''}:${context?.component || ''}`;
    return btoa(key).replace(/[^a-zA-Z0-9]/g, '').substring(0, 16);
  }

  private recordErrorMetrics(
    type: ErrorType,
    severity: ErrorSeverity,
    context: Partial<ErrorInfo['context']>
  ): void {
    metrics.incrementCounter('errors_tracked', MetricCategory.SYSTEM, {
      type,
      severity,
      page: context.page || 'unknown'
    });

    if (severity === ErrorSeverity.CRITICAL) {
      metrics.incrementCounter('critical_errors', MetricCategory.SYSTEM, { type });
    }
  }

  private logError(
    message: string,
    type: ErrorType,
    severity: ErrorSeverity,
    context: Partial<ErrorInfo['context']>,
    error?: Error
  ): void {
    if (severity === ErrorSeverity.CRITICAL) {
      logger.error(message, {
        errorType: type,
        severity,
        userId: context.userId,
        page: context.page,
        component: context.component,
        action: context.action,
        ...context.additionalData
      }, error);
    } else {
      logger.warn(message, {
        errorType: type,
        severity,
        userId: context.userId,
        page: context.page,
        component: context.component,
        action: context.action,
        ...context.additionalData
      });
    }
  }

  private checkAlerts(): void {
    if (!this.alertConfig.enabled) return;
    
    const now = Date.now();
    if (now - this.lastAlertTime < this.alertCooldown) return;

    const windowStart = new Date(now - this.alertConfig.thresholds.timeWindow * 60 * 1000);
    const recentErrors = this.errorHistory.filter(error => error.lastSeen >= windowStart);
    
    const criticalErrors = recentErrors.filter(error => 
      error.severity === ErrorSeverity.CRITICAL
    ).length;

    const newErrors = recentErrors.filter(error => 
      error.firstSeen >= windowStart
    ).length;

    let shouldAlert = false;
    const alertReasons: string[] = [];

    if (criticalErrors >= this.alertConfig.thresholds.criticalErrors) {
      shouldAlert = true;
      alertReasons.push(`${criticalErrors} critical errors detected`);
    }

    if (newErrors >= this.alertConfig.thresholds.newErrors) {
      shouldAlert = true;
      alertReasons.push(`${newErrors} new errors detected`);
    }

    if (shouldAlert) {
      this.sendAlert(alertReasons, recentErrors);
      this.lastAlertTime = now;
    }
  }

  private async sendAlert(reasons: string[], recentErrors: ErrorInfo[]): Promise<void> {
    const alertData = {
      timestamp: new Date().toISOString(),
      reasons,
      errorSummary: {
        total: recentErrors.length,
        critical: recentErrors.filter(e => e.severity === ErrorSeverity.CRITICAL).length,
        affected_users: new Set(
          recentErrors.flatMap(e => Array.from(e.affectedUsers))
        ).size
      },
      topErrors: recentErrors
        .sort((a, b) => b.occurrences - a.occurrences)
        .slice(0, 5)
        .map(error => ({
          message: error.message,
          occurrences: error.occurrences,
          severity: error.severity
        }))
    };

    try {
      // Send to monitoring endpoint
      await fetch('/api/monitoring', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'error_alert',
          data: alertData
        })
      });

      this.emit('alert:sent', alertData);
    } catch (error) {
      console.error('Failed to send error alert:', error);
    }
  }

  private getApiErrorSeverity(statusCode: number): ErrorSeverity {
    if (statusCode >= 500) return ErrorSeverity.CRITICAL;
    if (statusCode === 429) return ErrorSeverity.HIGH;
    if (statusCode >= 400) return ErrorSeverity.MEDIUM;
    return ErrorSeverity.LOW;
  }

  private getApiErrorType(statusCode: number): ErrorType {
    if (statusCode === 401 || statusCode === 403) return ErrorType.AUTHENTICATION;
    if (statusCode === 429) return ErrorType.RATE_LIMIT;
    if (statusCode === 408 || statusCode === 504) return ErrorType.TIMEOUT;
    if (statusCode >= 500) return ErrorType.SYSTEM;
    return ErrorType.API;
  }

  private getCurrentSessionId(): string {
    if (typeof window === 'undefined') return 'server';
    return sessionStorage.getItem('logger-session-id') || 'unknown';
  }

  private getCurrentPage(): string {
    if (typeof window === 'undefined') return 'server';
    return window.location.pathname;
  }

  private getCurrentUrl(): string {
    if (typeof window === 'undefined') return 'server';
    return window.location.href;
  }

  private getUserAgent(): string {
    if (typeof window === 'undefined') return 'server';
    return navigator.userAgent;
  }

  private groupBy<T>(
    items: T[],
    keyFn: string | ((item: T) => string)
  ): Record<string, number> {
    const result: Record<string, number> = {};
    
    items.forEach(item => {
      const key = typeof keyFn === 'string' 
        ? (item as any)[keyFn] 
        : keyFn(item);
      result[key] = (result[key] || 0) + 1;
    });

    return result;
  }

  private generateHourlyTrend(errors: ErrorInfo[]): Array<{ hour: number; count: number }> {
    const hours: Record<number, number> = {};
    
    errors.forEach(error => {
      const hour = error.timestamp.getHours();
      hours[hour] = (hours[hour] || 0) + 1;
    });

    return Array.from({ length: 24 }, (_, hour) => ({
      hour,
      count: hours[hour] || 0
    }));
  }

  private generateDailyTrend(errors: ErrorInfo[]): Array<{ day: string; count: number }> {
    const days: Record<string, number> = {};
    
    errors.forEach(error => {
      const day = error.timestamp.toISOString().split('T')[0];
      days[day] = (days[day] || 0) + 1;
    });

    return Object.entries(days).map(([day, count]) => ({ day, count }));
  }
}

// Singleton instance
export const errorTracker = new ErrorTracker();

// Export convenience functions
export const trackError = errorTracker.trackError.bind(errorTracker);
export const trackApiError = errorTracker.trackApiError.bind(errorTracker);
export const trackUserActionError = errorTracker.trackUserActionError.bind(errorTracker);
export const trackAgentError = errorTracker.trackAgentError.bind(errorTracker);

// Default export
export default errorTracker; 