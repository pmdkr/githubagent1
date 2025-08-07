import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { DatabaseUtils, prisma } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    // Get user session for authentication
    const session = await auth();
    
    let userId: string;
    
    if (session?.user?.id) {
      userId = session.user.id;
    } else {
      // Development fallback - use first available user
      const firstUser = await prisma.user.findFirst();
      
      if (!firstUser) {
        return NextResponse.json(
          { error: 'No users found in database. Please sign in first.' },
          { status: 401 }
        );
      }
      
      userId = firstUser.id;
    }

    const { searchParams } = new URL(request.url);
    const owner = searchParams.get('owner');
    const repo = searchParams.get('repo');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    // Build where clause
    const whereClause: any = {
      userId: userId
    };

    // If owner and repo are specified, filter by specific repository
    if (owner && repo) {
      whereClause.project = {
        githubOwner: owner,
        githubRepo: repo
      };
    }

    // Get analysis sessions with project and results
    const sessions = await prisma.analysisSession.findMany({
      where: whereClause,
      include: {
        project: {
          select: {
            id: true,
            name: true,
            githubOwner: true,
            githubRepo: true,
            githubUrl: true,
            language: true,
            framework: true
          }
        },
        analysisResults: {
          select: {
            id: true,
            type: true,
            category: true,
            severity: true,
            title: true,
            description: true,
            file: true,
            line: true
          },
          take: 5 // Limit results per session for summary
        },
        agentTasks: {
          select: {
            id: true,
            type: true,
            status: true,
            progress: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: limit,
      skip: offset
    });

    // Transform the data for frontend consumption
    const analysisHistory = sessions.map(session => ({
      id: session.id,
      name: session.name || `${session.project.githubOwner}/${session.project.githubRepo} Analysis`,
      repository: {
        owner: session.project.githubOwner,
        repo: session.project.githubRepo,
        url: session.project.githubUrl,
        language: session.project.language,
        framework: session.project.framework
      },
      analysisType: session.analysisType,
      analysisDepth: session.analysisDepth,
      status: session.status,
      progress: session.progress,
      duration: session.endTime && session.startTime 
        ? Math.round((session.endTime.getTime() - session.startTime.getTime()) / 1000)
        : null,
      summary: {
        totalTasks: session.totalTasks,
        completedTasks: session.completedTasks,
        failedTasks: session.failedTasks,
        totalCost: session.totalCost,
        totalTokens: session.totalTokens,
        issuesFound: session.analysisResults.length,
        criticalIssues: session.analysisResults.filter(r => r.severity === 'critical').length
      },
      startTime: session.startTime,
      endTime: session.endTime,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt
    }));

    // Get total count for pagination
    const totalCount = await prisma.analysisSession.count({
      where: whereClause
    });

    return NextResponse.json({
      success: true,
      data: analysisHistory,
      pagination: {
        total: totalCount,
        limit: limit,
        offset: offset,
        hasMore: offset + limit < totalCount
      }
    });

  } catch (error) {
    console.error('Analysis history API error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch analysis history',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Get detailed analysis session
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId } = body;

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    // Get detailed session with all related data
    const session = await prisma.analysisSession.findUnique({
      where: { id: sessionId },
      include: {
        project: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        analysisResults: {
          orderBy: {
            createdAt: 'desc'
          }
        },
        agentTasks: {
          orderBy: {
            createdAt: 'asc'
          }
        }
      }
    });

    if (!session) {
      return NextResponse.json(
        { error: 'Analysis session not found' },
        { status: 404 }
      );
    }

    // Transform the detailed data
    const detailedSession = {
      id: session.id,
      name: session.name,
      description: session.description,
      analysisType: session.analysisType,
      analysisDepth: session.analysisDepth,
      status: session.status,
      progress: session.progress,
      config: session.config,
      
      // Repository information
      repository: {
        id: session.project.id,
        name: session.project.name,
        owner: session.project.githubOwner,
        repo: session.project.githubRepo,
        url: session.project.githubUrl,
        language: session.project.language,
        framework: session.project.framework,
        hasTests: session.project.hasTests,
        hasDocumentation: session.project.hasDocumentation
      },

      // User information
      user: session.user,

      // Timing information
      startTime: session.startTime,
      endTime: session.endTime,
      estimatedDuration: session.estimatedDuration,
      actualDuration: session.endTime && session.startTime 
        ? Math.round((session.endTime.getTime() - session.startTime.getTime()) / 1000)
        : null,

      // Summary statistics
      summary: {
        totalTasks: session.totalTasks,
        completedTasks: session.completedTasks,
        failedTasks: session.failedTasks,
        totalCost: session.totalCost,
        totalTokens: session.totalTokens
      },

      // Analysis results grouped by type
      results: {
        codeQuality: session.analysisResults.filter(r => r.type === 'code_quality'),
        security: session.analysisResults.filter(r => r.type === 'security_issues'),
        performance: session.analysisResults.filter(r => r.type === 'performance'),
        testCoverage: session.analysisResults.filter(r => r.type === 'test_coverage'),
        documentation: session.analysisResults.filter(r => r.type === 'documentation'),
        all: session.analysisResults
      },

      // Agent tasks for workflow tracking
      tasks: session.agentTasks.map(task => ({
        id: task.id,
        type: task.type,
        status: task.status,
        progress: task.progress,
        assignedAgent: task.assignedAgent,
        agentProvider: task.agentProvider,
        agentModel: task.agentModel,
        startTime: task.startTime,
        endTime: task.endTime,
        tokensUsed: task.tokensUsed,
        cost: task.cost,
        error: task.error,
        result: task.result
      })),

      // Timestamps
      createdAt: session.createdAt,
      updatedAt: session.updatedAt
    };

    return NextResponse.json({
      success: true,
      data: detailedSession
    });

  } catch (error) {
    console.error('Detailed analysis fetch error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch detailed analysis',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}