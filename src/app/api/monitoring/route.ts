import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { metrics, MetricCategory } from '@/lib/metrics';
import { logger, LogLevel, LogCategory } from '@/lib/logger';

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'summary';
    const format = searchParams.get('format') || 'json';

    switch (type) {
      case 'summary':
        return NextResponse.json(await getMetricsSummary());
      
      case 'metrics':
        return getMetricsData(searchParams, format);
      
      case 'logs':
        return getLogsData(searchParams);
      
      case 'health':
        return NextResponse.json(await getSystemHealth());
      
      case 'performance':
        return NextResponse.json(await getPerformanceMetrics());
      
      case 'export':
        return exportMonitoringData(format);
      
      default:
        return NextResponse.json({ error: 'Invalid monitoring type' }, { status: 400 });
    }
  } catch (error) {
    console.error('Monitoring API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch monitoring data' },
      { status: 500 }
    );
  }
}

// Get comprehensive metrics summary
async function getMetricsSummary() {
  const summary = metrics.getMetricsSummary();
  const logStats = logger.getLogStats();
  
  return {
    timestamp: new Date().toISOString(),
    metrics: summary,
    logs: logStats,
    system: {
      uptime: process.uptime ? process.uptime() * 1000 : 0,
      nodeVersion: process.version,
      platform: process.platform,
      arch: process.arch
    }
  };
}

// Get detailed metrics data
function getMetricsData(searchParams: URLSearchParams, format: string) {
  const category = searchParams.get('category') as MetricCategory | null;
  const name = searchParams.get('name') || undefined;
  const limit = parseInt(searchParams.get('limit') || '100');
  const startTime = searchParams.get('startTime') ? new Date(searchParams.get('startTime')!) : undefined;
  const endTime = searchParams.get('endTime') ? new Date(searchParams.get('endTime')!) : undefined;

  const recentMetrics = metrics.getRecentMetrics(name, category || undefined, undefined, limit);
  
  // Filter by time range if provided
  const filteredMetrics = recentMetrics.filter(metric => {
    if (startTime && metric.timestamp < startTime) return false;
    if (endTime && metric.timestamp > endTime) return false;
    return true;
  });

  const data = {
    metrics: filteredMetrics,
    summary: metrics.getMetricsSummary(),
    totalCount: filteredMetrics.length,
    filters: {
      category,
      name,
      limit,
      startTime: startTime?.toISOString(),
      endTime: endTime?.toISOString()
    }
  };

  if (format === 'prometheus') {
    return new NextResponse(metrics.exportMetrics('prometheus'), {
      headers: { 'Content-Type': 'text/plain' }
    });
  }

  return NextResponse.json(data);
}

// Get logs data
function getLogsData(searchParams: URLSearchParams) {
  const level = searchParams.get('level') ? parseInt(searchParams.get('level')!) as LogLevel : undefined;
  const category = searchParams.get('category') as LogCategory | null;
  const limit = parseInt(searchParams.get('limit') || '100');
  const startTime = searchParams.get('startTime') ? new Date(searchParams.get('startTime')!) : undefined;
  const endTime = searchParams.get('endTime') ? new Date(searchParams.get('endTime')!) : undefined;

  const logs = logger.getLogs({
    level,
    category: category || undefined,
    startTime,
    endTime,
    limit
  });

  return NextResponse.json({
    logs,
    totalCount: logs.length,
    filters: {
      level,
      category,
      limit,
      startTime: startTime?.toISOString(),
      endTime: endTime?.toISOString()
    }
  });
}

// Get system health information
async function getSystemHealth() {
  const memoryUsage = process.memoryUsage ? process.memoryUsage() : { heapUsed: 0, heapTotal: 0, rss: 0, external: 0 };
  const cpuUsage = process.cpuUsage ? process.cpuUsage() : { user: 0, system: 0 };
  
  // Get recent error rate
  const recentLogs = logger.getLogs({
    startTime: new Date(Date.now() - 60000), // Last minute
    limit: 1000
  });
  
  const errorCount = recentLogs.filter(log => log.level === LogLevel.ERROR).length;
  const errorRate = recentLogs.length > 0 ? (errorCount / recentLogs.length) * 100 : 0;

  // Get cache health
  const cacheMetrics = metrics.getMetricsSummary().cache;
  
  // Get API health
  const apiMetrics = metrics.getMetricsSummary().api;
  
  return {
    timestamp: new Date().toISOString(),
    overall: {
      status: errorRate < 5 ? 'healthy' : errorRate < 20 ? 'warning' : 'critical',
      uptime: process.uptime ? process.uptime() * 1000 : 0,
      version: process.version
    },
    memory: {
      used: memoryUsage.heapUsed,
      total: memoryUsage.heapTotal,
      rss: memoryUsage.rss,
      external: memoryUsage.external,
      usagePercentage: (memoryUsage.heapUsed / memoryUsage.heapTotal) * 100
    },
    cpu: {
      user: cpuUsage.user,
      system: cpuUsage.system,
      total: cpuUsage.user + cpuUsage.system
    },
    api: {
      status: apiMetrics.errorRate < 5 ? 'healthy' : 'degraded',
      errorRate: apiMetrics.errorRate,
      averageResponseTime: apiMetrics.averageResponseTime,
      totalRequests: apiMetrics.totalRequests
    },
    cache: {
      status: cacheMetrics.hitRate > 70 ? 'healthy' : 'degraded',
      hitRate: cacheMetrics.hitRate,
      memoryUsage: cacheMetrics.memoryUsage,
      totalRequests: cacheMetrics.totalRequests
    },
    errors: {
      recentErrorRate: errorRate,
      totalErrors: errorCount,
      criticalErrors: recentLogs.filter(log => 
        log.level === LogLevel.ERROR && log.category === LogCategory.SYSTEM
      ).length
    }
  };
}

// Get performance-specific metrics
async function getPerformanceMetrics() {
  const summary = metrics.getMetricsSummary();
  
  // Get histogram data for key performance metrics
  const apiResponseTimes = metrics.getHistogramStats('api_response_time', MetricCategory.API);
  const cacheOperations = metrics.getHistogramStats('cache_operation_time', MetricCategory.CACHE);
  const agentExecutions = metrics.getHistogramStats('task_execution_time', MetricCategory.AGENT);
  
  return {
    timestamp: new Date().toISOString(),
    api: {
      responseTime: apiResponseTimes,
      throughput: summary.api.totalRequests,
      errorRate: summary.api.errorRate,
      slowestEndpoints: summary.api.slowestEndpoints
    },
    cache: {
      operationTime: cacheOperations,
      hitRate: summary.cache.hitRate,
      evictionRate: summary.cache.evictionRate,
      memoryUsage: summary.cache.memoryUsage
    },
    agents: {
      executionTime: agentExecutions,
      successRate: summary.agents.successRate,
      activeAgents: summary.agents.activeAgents,
      totalAnalyses: summary.agents.totalAnalyses
    },
    system: {
      memoryUsage: summary.system.memoryUsage,
      responseTime: summary.system.responseTime,
      errorCount: summary.system.errorCount
    }
  };
}

// Export comprehensive monitoring data
function exportMonitoringData(format: string) {
  const data = {
    timestamp: new Date().toISOString(),
    summary: metrics.getMetricsSummary(),
    recentMetrics: metrics.getRecentMetrics(undefined, undefined, undefined, 1000),
    recentLogs: logger.getLogs({ limit: 1000 }),
    logStats: logger.getLogStats()
  };

  if (format === 'prometheus') {
    return new NextResponse(metrics.exportMetrics('prometheus'), {
      headers: { 
        'Content-Type': 'text/plain',
        'Content-Disposition': 'attachment; filename="metrics.txt"'
      }
    });
  }

  const jsonData = JSON.stringify(data, null, 2);
  
  return new NextResponse(jsonData, {
    headers: {
      'Content-Type': 'application/json',
      'Content-Disposition': 'attachment; filename="monitoring-data.json"'
    }
  });
}

// POST endpoint for receiving metrics from external sources
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { type, data } = body;

    switch (type) {
      case 'custom_metric':
        metrics.recordValue(
          data.name,
          data.category as MetricCategory,
          data.value,
          data.tags || {}
        );
        break;
      
      case 'user_action':
        metrics.incrementCounter('user_actions', MetricCategory.USER, {
          action: data.action,
          page: data.page,
          userId: session.user.id || 'unknown'
        });
        break;
      
      case 'feature_usage':
        metrics.incrementCounter('feature_usage', MetricCategory.USER, {
          feature: data.feature,
          userId: session.user.id || 'unknown'
        });
        break;
      
      default:
        return NextResponse.json({ error: 'Invalid metric type' }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Monitoring POST error:', error);
    return NextResponse.json(
      { error: 'Failed to record metric' },
      { status: 500 }
    );
  }
} 