import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { createGitHubAPI } from '@/lib/github'
import { optimizeApiResponse, performanceMonitor } from '@/lib/responseOptimization'
import { metrics, MetricCategory } from '@/lib/metrics'
import { apiLogger } from '@/lib/logger'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ owner: string; repo: string }> }
) {
  const startTime = Date.now();
  const endpoint = 'repositories/[owner]/[repo]';
  const timerId = metrics.startTimer('api_request', MetricCategory.API, { endpoint });

  // Track API request
  metrics.incrementCounter('api_requests', MetricCategory.API, { endpoint });
  
  try {
    const session = await auth()
    
    if (!session?.accessToken) {
      metrics.incrementCounter('api_errors', MetricCategory.API, { endpoint, error: 'unauthorized' });
      apiLogger.warn('Unauthorized API access attempt', { endpoint, userAgent: request.headers.get('user-agent') });
      
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Track authenticated user activity
    metrics.incrementCounter('authenticated_requests', MetricCategory.USER, { 
      userId: session.user?.id || 'unknown' 
    });

    const { owner, repo } = await params
    const gitHubAPI = createGitHubAPI(session.accessToken)
    
    // Fetch repository details, issues, and basic stats in parallel
    const [repository, languages, contributors] = await Promise.allSettled([
      gitHubAPI.getRepository(owner, repo),
      gitHubAPI.getRepositoryLanguages(owner, repo),
      gitHubAPI.getRepositoryContributors(owner, repo, { per_page: 10 }),
    ])

    if (repository.status === 'rejected') {
      if (repository.reason instanceof Error && repository.reason.message.includes('404')) {
        return NextResponse.json(
          { error: 'Repository not found or access denied' },
          { status: 404 }
        )
      }
      throw repository.reason
    }

    const repoData = repository.value

    // Get recent issues count (we'll get the actual issues from the issues endpoint)
    const openIssuesCount = repoData.open_issues_count
    const closedIssuesCount = repoData.open_issues_count > 0 
      ? await gitHubAPI.getRepositoryIssues(owner, repo, { state: 'closed', per_page: 1 }).then(issues => issues.length)
      : 0

    const responseData = {
      repository: repoData,
      languages: languages.status === 'fulfilled' ? languages.value : {},
      contributors: contributors.status === 'fulfilled' ? contributors.value : [],
      issueStats: {
        open: openIssuesCount,
        closed: closedIssuesCount,
        total: openIssuesCount + closedIssuesCount,
      },
      lastFetch: new Date().toISOString(),
    }

    // Record performance metrics
    const responseTime = Date.now() - startTime;
    const responseSize = Buffer.byteLength(JSON.stringify(responseData), 'utf8');
    performanceMonitor.record(endpoint, responseTime, responseSize);

    // Record detailed metrics
    metrics.endTimer(timerId, { status: 'success' });
    metrics.recordValue('api_response_time', MetricCategory.API, responseTime, { endpoint });
    metrics.recordValue('api_response_size', MetricCategory.API, responseSize, { endpoint });
    metrics.incrementCounter('successful_requests', MetricCategory.API, { endpoint });
    
    // Track repository popularity (most accessed repos)
    metrics.incrementCounter('repository_access', MetricCategory.USER, { 
      owner, 
      repo: `${owner}/${repo}` 
    });

    apiLogger.info('Repository data fetched successfully', {
      owner,
      repo,
      responseTime,
      responseSize,
      userId: session.user?.id
    });

    // Use optimized response with caching and compression
    return await optimizeApiResponse(responseData, {
      enableCaching: true,
      enableCompression: true,
      enableJsonOptimization: true,
      priority: 'high',
      cacheTtl: 5 * 60 * 1000 // Cache for 5 minutes
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    // End timer with error status
    metrics.endTimer(timerId, { status: 'error' });
    
    // Record error metrics
    metrics.incrementCounter('api_errors', MetricCategory.API, { 
      endpoint, 
      errorType: error instanceof Error ? error.name : 'unknown' 
    });
    metrics.recordValue('api_error_response_time', MetricCategory.API, responseTime, { endpoint });
    
    // Record error response time
    performanceMonitor.record(`${endpoint}:error`, responseTime, 0);
    
    if (error instanceof Error && error.message.includes('403')) {
      metrics.incrementCounter('rate_limit_errors', MetricCategory.API, { endpoint });
      apiLogger.error('Rate limit or permission error', {
        endpoint,
        error: errorMessage,
        responseTime,
        userId: (await auth())?.user?.id
      }, error instanceof Error ? error : undefined);
      
      return NextResponse.json(
        { error: 'Rate limit exceeded or insufficient permissions' },
        { status: 403 }
      )
    }
    
    if (error instanceof Error && error.message.includes('404')) {
      metrics.incrementCounter('not_found_errors', MetricCategory.API, { endpoint });
      apiLogger.warn('Repository not found', {
        endpoint,
        error: errorMessage,
        responseTime
      });
      
      return NextResponse.json(
        { error: 'Repository not found or access denied' },
        { status: 404 }
      )
    }
    
    // Generic server error
    metrics.incrementCounter('server_errors', MetricCategory.API, { endpoint });
    apiLogger.error('Server error fetching repository details', {
      endpoint,
      error: errorMessage,
      responseTime,
      userId: (await auth())?.user?.id
    }, error instanceof Error ? error : undefined);
    
    return NextResponse.json(
      { error: 'Failed to fetch repository details' },
      { status: 500 }
    )
  }
} 