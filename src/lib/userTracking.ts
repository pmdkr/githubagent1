'use client';

import { EventEmitter } from 'events';
import { metrics, MetricCategory } from './metrics';
import { logger, LogCategory, LogLevel } from './logger';

// User action types
export enum UserActionType {
  PAGE_VIEW = 'page_view',
  CLICK = 'click',
  FORM_SUBMIT = 'form_submit',
  SEARCH = 'search',
  ANALYSIS_START = 'analysis_start',
  ANALYSIS_CANCEL = 'analysis_cancel',
  REPOSITORY_SELECT = 'repository_select',
  TAB_CHANGE = 'tab_change',
  DOWNLOAD = 'download',
  ERROR_ENCOUNTER = 'error_encounter'
}

// User session information
export interface UserSession {
  sessionId: string;
  userId?: string;
  startTime: Date;
  lastActivity: Date;
  pageViews: number;
  actions: UserAction[];
  referrer?: string;
  userAgent: string;
  location?: {
    country?: string;
    city?: string;
    timezone: string;
  };
  device: {
    type: 'desktop' | 'tablet' | 'mobile';
    browser: string;
    os: string;
    screenResolution?: string;
  };
}

// Individual user action
export interface UserAction {
  id: string;
  sessionId: string;
  userId?: string;
  type: UserActionType;
  timestamp: Date;
  page: string;
  element?: string;
  data?: Record<string, unknown>;
  duration?: number;
  metadata?: {
    position?: { x: number; y: number };
    viewport?: { width: number; height: number };
    scrollPosition?: number;
    previousPage?: string;
  };
}

// Analytics data aggregations
export interface UserAnalytics {
  sessions: {
    total: number;
    active: number;
    averageDuration: number;
    bounceRate: number;
  };
  pageViews: {
    total: number;
    unique: number;
    topPages: Array<{ page: string; views: number; avgTime: number }>;
  };
  features: {
    mostUsed: Array<{ feature: string; usage: number; uniqueUsers: number }>;
    leastUsed: Array<{ feature: string; usage: number; uniqueUsers: number }>;
  };
  userFlow: {
    entryPages: Array<{ page: string; entries: number }>;
    exitPages: Array<{ page: string; exits: number }>;
    commonPaths: Array<{ path: string[]; frequency: number }>;
  };
  performance: {
    averagePageLoadTime: number;
    averageAnalysisTime: number;
    errorRate: number;
  };
}

class UserBehaviorTracker extends EventEmitter {
  private currentSession: UserSession | null = null;
  private actions: UserAction[] = [];
  private pageStartTime: number = 0;
  private currentPage: string = '';
  private isTracking = false;
  
  // Configuration
  private config = {
    sessionTimeout: 30 * 60 * 1000, // 30 minutes
    maxActionsPerSession: 1000,
    enableHeatmap: true,
    enableScrollTracking: true,
    enableErrorTracking: true,
    batchSize: 10,
    flushInterval: 30000 // 30 seconds
  };

  private flushTimer: NodeJS.Timeout | null = null;
  private actionBuffer: UserAction[] = [];

  constructor() {
    super();
    this.setupEventListeners();
    this.startSession();
    this.startFlushTimer();
  }

  // Start tracking user behavior
  startTracking(): void {
    if (typeof window === 'undefined') return;
    
    this.isTracking = true;
    this.trackPageView(window.location.pathname);
    
    logger.user(LogLevel.INFO, 'User tracking started', {
      sessionId: this.currentSession?.sessionId,
      page: window.location.pathname
    });
  }

  // Stop tracking
  stopTracking(): void {
    this.isTracking = false;
    this.flushActions();
    
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
      this.flushTimer = null;
    }
  }

  // Track page view
  trackPageView(page: string, additionalData?: Record<string, unknown>): void {
    if (!this.isTracking || typeof window === 'undefined') return;

    // End previous page timing
    if (this.currentPage && this.pageStartTime) {
      const timeOnPage = Date.now() - this.pageStartTime;
      metrics.recordValue('page_time', MetricCategory.USER, timeOnPage, {
        page: this.currentPage
      });
    }

    this.currentPage = page;
    this.pageStartTime = Date.now();

    const action: UserAction = {
      id: this.generateActionId(),
      sessionId: this.currentSession?.sessionId || 'unknown',
      userId: this.currentSession?.userId,
      type: UserActionType.PAGE_VIEW,
      timestamp: new Date(),
      page,
      data: additionalData,
      metadata: {
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight
        },
        previousPage: this.getPreviousPage()
      }
    };

    this.recordAction(action);
    
    // Update session
    if (this.currentSession) {
      this.currentSession.pageViews++;
      this.currentSession.lastActivity = new Date();
    }

    // Track metrics
    metrics.incrementCounter('page_views', MetricCategory.USER, { page });
    
    logger.user(LogLevel.INFO, 'Page view tracked', { page, sessionId: action.sessionId });
  }

  // Track user clicks
  trackClick(element: string, page: string, position?: { x: number; y: number }): void {
    if (!this.isTracking) return;

    const action: UserAction = {
      id: this.generateActionId(),
      sessionId: this.currentSession?.sessionId || 'unknown',
      userId: this.currentSession?.userId,
      type: UserActionType.CLICK,
      timestamp: new Date(),
      page,
      element,
      metadata: {
        position,
        viewport: typeof window !== 'undefined' ? {
          width: window.innerWidth,
          height: window.innerHeight
        } : undefined,
        scrollPosition: typeof window !== 'undefined' ? window.scrollY : undefined
      }
    };

    this.recordAction(action);
    
    metrics.incrementCounter('user_clicks', MetricCategory.USER, { element, page });
  }

  // Track form submissions
  trackFormSubmit(form: string, page: string, data?: Record<string, unknown>): void {
    if (!this.isTracking) return;

    const action: UserAction = {
      id: this.generateActionId(),
      sessionId: this.currentSession?.sessionId || 'unknown',
      userId: this.currentSession?.userId,
      type: UserActionType.FORM_SUBMIT,
      timestamp: new Date(),
      page,
      element: form,
      data
    };

    this.recordAction(action);
    
    metrics.incrementCounter('form_submissions', MetricCategory.USER, { form, page });
  }

  // Track analysis events
  trackAnalysisStart(repository: string, analysisType: string, config: Record<string, unknown>): void {
    if (!this.isTracking) return;

    const action: UserAction = {
      id: this.generateActionId(),
      sessionId: this.currentSession?.sessionId || 'unknown',
      userId: this.currentSession?.userId,
      type: UserActionType.ANALYSIS_START,
      timestamp: new Date(),
      page: '/review',
      data: {
        repository,
        analysisType,
        config
      }
    };

    this.recordAction(action);
    
    metrics.incrementCounter('analysis_started_by_user', MetricCategory.USER, { 
      repository, 
      analysisType 
    });
    
    logger.user(LogLevel.INFO, 'Analysis started by user', {
      repository,
      analysisType,
      sessionId: action.sessionId
    });
  }

  // Track repository selection
  trackRepositorySelect(owner: string, repo: string): void {
    if (!this.isTracking) return;

    const repository = `${owner}/${repo}`;
    
    const action: UserAction = {
      id: this.generateActionId(),
      sessionId: this.currentSession?.sessionId || 'unknown',
      userId: this.currentSession?.userId,
      type: UserActionType.REPOSITORY_SELECT,
      timestamp: new Date(),
      page: '/repositories',
      data: { owner, repo, repository }
    };

    this.recordAction(action);
    
    metrics.incrementCounter('repository_selections', MetricCategory.USER, { repository });
  }

  // Track tab changes
  trackTabChange(fromTab: string, toTab: string, page: string): void {
    if (!this.isTracking) return;

    const action: UserAction = {
      id: this.generateActionId(),
      sessionId: this.currentSession?.sessionId || 'unknown',
      userId: this.currentSession?.userId,
      type: UserActionType.TAB_CHANGE,
      timestamp: new Date(),
      page,
      data: { fromTab, toTab }
    };

    this.recordAction(action);
    
    metrics.incrementCounter('tab_changes', MetricCategory.USER, { fromTab, toTab, page });
  }

  // Track downloads
  trackDownload(fileType: string, fileName: string): void {
    if (!this.isTracking) return;

    const action: UserAction = {
      id: this.generateActionId(),
      sessionId: this.currentSession?.sessionId || 'unknown',
      userId: this.currentSession?.userId,
      type: UserActionType.DOWNLOAD,
      timestamp: new Date(),
      page: this.currentPage,
      data: { fileType, fileName }
    };

    this.recordAction(action);
    
    metrics.incrementCounter('downloads', MetricCategory.USER, { fileType });
  }

  // Track errors encountered by users
  trackUserError(error: string, page: string, context?: Record<string, unknown>): void {
    const action: UserAction = {
      id: this.generateActionId(),
      sessionId: this.currentSession?.sessionId || 'unknown',
      userId: this.currentSession?.userId,
      type: UserActionType.ERROR_ENCOUNTER,
      timestamp: new Date(),
      page,
      data: { error, context }
    };

    this.recordAction(action);
    
    metrics.incrementCounter('user_errors', MetricCategory.USER, { error, page });
    
    logger.user(LogLevel.ERROR, 'User encountered error', {
      error,
      page,
      context,
      sessionId: action.sessionId
    });
  }

  // Get current session information
  getCurrentSession(): UserSession | null {
    return this.currentSession;
  }

  // Get user analytics
  getAnalytics(): UserAnalytics {
    return this.calculateAnalytics();
  }

  // Set user ID for authenticated tracking
  setUserId(userId: string): void {
    if (this.currentSession) {
      this.currentSession.userId = userId;
    }
    
    metrics.setGauge('authenticated_users', MetricCategory.USER, 1, { userId });
  }

  // Private methods
  private startSession(): void {
    if (typeof window === 'undefined') return;

    const sessionId = this.generateSessionId();
    const deviceInfo = this.getDeviceInfo();

    this.currentSession = {
      sessionId,
      startTime: new Date(),
      lastActivity: new Date(),
      pageViews: 0,
      actions: [],
      referrer: document.referrer,
      userAgent: navigator.userAgent,
      location: {
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      },
      device: deviceInfo
    };

    metrics.incrementCounter('sessions_started', MetricCategory.USER);
    metrics.setGauge('active_sessions', MetricCategory.USER, 1);
    
    logger.user(LogLevel.INFO, 'New user session started', {
      sessionId,
      device: deviceInfo.type,
      browser: deviceInfo.browser
    });
  }

  private recordAction(action: UserAction): void {
    this.actions.push(action);
    this.actionBuffer.push(action);
    
    if (this.currentSession) {
      this.currentSession.actions.push(action);
      this.currentSession.lastActivity = new Date();
    }

    // Auto-flush if buffer is full
    if (this.actionBuffer.length >= this.config.batchSize) {
      this.flushActions();
    }

    this.emit('action:recorded', action);
  }

  private flushActions(): void {
    if (this.actionBuffer.length === 0) return;

    const actionsToFlush = [...this.actionBuffer];
    this.actionBuffer = [];

    // Send to analytics endpoint
    this.sendAnalytics(actionsToFlush).catch(error => {
      logger.user(LogLevel.ERROR, 'Failed to send analytics data', { error: error.message });
      // Put actions back in buffer for retry
      this.actionBuffer.unshift(...actionsToFlush);
    });
  }

  private async sendAnalytics(actions: UserAction[]): Promise<void> {
    if (typeof window === 'undefined') return;

    try {
      const response = await fetch('/api/monitoring', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'user_actions',
          data: {
            sessionId: this.currentSession?.sessionId,
            actions,
            timestamp: new Date().toISOString()
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Analytics request failed: ${response.status}`);
      }
    } catch (error) {
      console.error('Failed to send analytics:', error);
      throw error;
    }
  }

  private setupEventListeners(): void {
    if (typeof window === 'undefined') return;

    // Track clicks
    document.addEventListener('click', (event) => {
      if (!this.isTracking) return;
      
      const target = event.target as HTMLElement;
      const element = this.getElementIdentifier(target);
      
      this.trackClick(element, this.currentPage, {
        x: event.clientX,
        y: event.clientY
      });
    });

    // Track page visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.flushActions();
      }
    });

    // Track window beforeunload
    window.addEventListener('beforeunload', () => {
      this.flushActions();
    });

    // Track errors
    window.addEventListener('error', (event) => {
      this.trackUserError(
        event.error?.message || 'Unknown error',
        this.currentPage,
        {
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno
        }
      );
    });
  }

  private startFlushTimer(): void {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
    }

    this.flushTimer = setInterval(() => {
      this.flushActions();
    }, this.config.flushInterval);
  }

  private generateSessionId(): string {
    return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateActionId(): string {
    return `action-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private getDeviceInfo(): UserSession['device'] {
    if (typeof window === 'undefined') {
      return { type: 'desktop', browser: 'unknown', os: 'unknown' };
    }

    const userAgent = navigator.userAgent;
    
    // Detect device type
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
    const isTablet = /iPad|Android(?=.*\bMobile\b)(?=.*\bTablet\b)|Tablet/i.test(userAgent);
    
    const deviceType = isTablet ? 'tablet' : isMobile ? 'mobile' : 'desktop';
    
    // Detect browser
    let browser = 'unknown';
    if (userAgent.includes('Chrome')) browser = 'Chrome';
    else if (userAgent.includes('Firefox')) browser = 'Firefox';
    else if (userAgent.includes('Safari')) browser = 'Safari';
    else if (userAgent.includes('Edge')) browser = 'Edge';
    
    // Detect OS
    let os = 'unknown';
    if (userAgent.includes('Windows')) os = 'Windows';
    else if (userAgent.includes('Mac')) os = 'macOS';
    else if (userAgent.includes('Linux')) os = 'Linux';
    else if (userAgent.includes('Android')) os = 'Android';
    else if (userAgent.includes('iOS')) os = 'iOS';

    return {
      type: deviceType,
      browser,
      os,
      screenResolution: `${screen.width}x${screen.height}`
    };
  }

  private getElementIdentifier(element: HTMLElement): string {
    if (element.id) return `#${element.id}`;
    if (element.className) return `.${element.className.split(' ')[0]}`;
    return element.tagName.toLowerCase();
  }

  private getPreviousPage(): string | undefined {
    // This could be enhanced to track actual page history
    return document.referrer ? new URL(document.referrer).pathname : undefined;
  }

  private calculateAnalytics(): UserAnalytics {
    // This would normally query stored analytics data
    // For now, return calculated data from current session
    const sessionDuration = this.currentSession 
      ? Date.now() - this.currentSession.startTime.getTime()
      : 0;

    return {
      sessions: {
        total: this.currentSession ? 1 : 0,
        active: this.currentSession ? 1 : 0,
        averageDuration: sessionDuration,
        bounceRate: this.currentSession && this.currentSession.pageViews <= 1 ? 100 : 0
      },
      pageViews: {
        total: this.currentSession?.pageViews || 0,
        unique: this.currentSession?.pageViews || 0,
        topPages: []
      },
      features: {
        mostUsed: [],
        leastUsed: []
      },
      userFlow: {
        entryPages: [],
        exitPages: [],
        commonPaths: []
      },
      performance: {
        averagePageLoadTime: 0,
        averageAnalysisTime: 0,
        errorRate: 0
      }
    };
  }
}

// Singleton instance
export const userTracker = new UserBehaviorTracker();

// Export convenience functions
export const trackPageView = userTracker.trackPageView.bind(userTracker);
export const trackClick = userTracker.trackClick.bind(userTracker);
export const trackFormSubmit = userTracker.trackFormSubmit.bind(userTracker);
export const trackAnalysisStart = userTracker.trackAnalysisStart.bind(userTracker);
export const trackRepositorySelect = userTracker.trackRepositorySelect.bind(userTracker);
export const trackTabChange = userTracker.trackTabChange.bind(userTracker);
export const trackDownload = userTracker.trackDownload.bind(userTracker);
export const trackUserError = userTracker.trackUserError.bind(userTracker);
export const setUserId = userTracker.setUserId.bind(userTracker);

// Default export
export default userTracker; 