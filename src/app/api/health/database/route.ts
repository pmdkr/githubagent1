import { NextRequest, NextResponse } from 'next/server';
import { DatabaseUtils, prisma } from '@/lib/database';

export async function GET(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    // Basic health check
    const dbHealthy = await DatabaseUtils.healthCheck();
    
    if (!dbHealthy) {
      return NextResponse.json(
        {
          status: 'unhealthy',
          database: 'disconnected',
          timestamp: new Date().toISOString(),
          latency: Date.now() - startTime
        },
        { status: 503 }
      );
    }

    // Extended health check with database stats
    const { searchParams } = new URL(request.url);
    const extended = searchParams.get('extended') === 'true';

    let response: any = {
      status: 'healthy',
      database: 'connected',
      timestamp: new Date().toISOString(),
      latency: Date.now() - startTime
    };

    if (extended) {
      try {
        // Get basic statistics
        const [userCount, projectCount, sessionCount] = await Promise.all([
          prisma.user.count(),
          prisma.analysisProject.count(),
          prisma.analysisSession.count()
        ]);

        response.statistics = {
          users: userCount,
          projects: projectCount,
          sessions: sessionCount
        };

        // Get recent activity (last 24 hours)
        const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const [recentSessions, recentTasks] = await Promise.all([
          prisma.analysisSession.count({
            where: { createdAt: { gte: yesterday } }
          }),
          prisma.agentTask.count({
            where: { createdAt: { gte: yesterday } }
          })
        ]);

        response.activity = {
          sessions_24h: recentSessions,
          tasks_24h: recentTasks
        };

        // Get agent configurations count
        const agentConfigs = await prisma.agentConfiguration.count({
          where: { isActive: true }
        });

        response.configuration = {
          active_agent_configs: agentConfigs
        };

      } catch (error) {
        console.error('Extended health check failed:', error);
        response.extended_check = 'failed';
        response.extended_error = error instanceof Error ? error.message : 'Unknown error';
      }
    }

    return NextResponse.json(response);

  } catch (error) {
    console.error('Database health check error:', error);
    
    return NextResponse.json(
      {
        status: 'error',
        database: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
        latency: Date.now() - startTime
      },
      { status: 500 }
    );
  }
}
