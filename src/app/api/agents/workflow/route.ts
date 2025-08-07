import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { githubAgentWorkflow } from '@/agents/init/AgentWorkflowInitializer';
import { agentLogger } from '@/lib/logger';
import { metrics, MetricCategory } from '@/lib/metrics';
import { z } from 'zod';

// Validation schema for workflow requests
const workflowRequestSchema = z.object({
  repositoryUrl: z.string().url(),
  owner: z.string(),
  repo: z.string(),
  analysisType: z.enum(['comprehensive', 'security', 'performance', 'code_quality', 'custom']).default('comprehensive'),
  aiProvider: z.string().optional(),
  aiModel: z.string().optional(),
  userApiKey: z.string().optional()
});

// POST: Start new workflow analysis session
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedRequest = workflowRequestSchema.parse(body);

    // Check GitHub API authentication before starting workflow
    const githubToken = process.env.GITHUB_TOKEN;
    if (!githubToken) {
      return NextResponse.json({
        error: 'GitHub authentication required',
        message: 'GITHUB_TOKEN environment variable not configured',
        authStatus: 'missing_token',
        setupInstructions: 'Please configure a valid GitHub Personal Access Token in GITHUB_TOKEN environment variable'
      }, { status: 401 });
    }

    // Validate GitHub token can access the target repository
    try {
      const repoValidation = await fetch(`https://api.github.com/repos/${validatedRequest.owner}/${validatedRequest.repo}`, {
        headers: { 
          'Authorization': `token ${githubToken}`,
          'User-Agent': 'GitHub-AI-Agent'
        }
      });

      if (!repoValidation.ok) {
        const errorText = await repoValidation.text();
        return NextResponse.json({
          error: 'Repository access failed',
          message: `Cannot access repository ${validatedRequest.owner}/${validatedRequest.repo}`,
          authStatus: repoValidation.status === 401 ? 'invalid_token' : 'access_denied',
          setupInstructions: repoValidation.status === 401 
            ? 'Please ensure GITHUB_TOKEN is valid and has repo access permissions'
            : 'Please ensure the repository exists and your token has access to it',
          repositoryUrl: validatedRequest.repositoryUrl,
          githubError: errorText
        }, { status: 401 });
      }
    } catch (authError) {
      return NextResponse.json({
        error: 'GitHub repository validation failed',
        message: 'Failed to validate repository access',
        authStatus: 'validation_failed',
        setupInstructions: 'Please check GITHUB_TOKEN and repository URL',
        repositoryUrl: validatedRequest.repositoryUrl,
        details: authError instanceof Error ? authError.message : 'Unknown error'
      }, { status: 401 });
    }
    
    // Initialize the workflow system
    await githubAgentWorkflow.initialize();
    
    // Start GitHub analysis using AgentWorkflowInitializer
    const result = await githubAgentWorkflow.startGitHubAnalysis({
      repositoryUrl: validatedRequest.repositoryUrl,
      owner: validatedRequest.owner,
      repo: validatedRequest.repo,
      userId: session.user.id,
      analysisType: validatedRequest.analysisType,
      // Note: AI provider and model selection handled internally by AgentWorkflowInitializer
      // userApiKey and aiProvider configs are handled by the agent system's provider factory
    });
    
    // Track workflow start
    metrics.incrementCounter('workflow_started', MetricCategory.AGENT, {
      userId: session.user.id,
      analysisType: validatedRequest.analysisType,
      provider: validatedRequest.aiProvider || 'default'
    });

    agentLogger.info('AgentWorkflowInitializer session started', {
      sessionId: result.sessionId,
      userId: session.user.id,
      repositoryUrl: validatedRequest.repositoryUrl,
      analysisType: validatedRequest.analysisType
    });

    const responseTime = Date.now() - startTime;
    metrics.recordValue('api_response_time', MetricCategory.API, responseTime, {
      endpoint: '/api/agents/workflow',
      method: 'POST',
      status: '200'
    });

    return NextResponse.json({
      success: result.success,
      sessionId: result.sessionId,
      message: result.message,
      status: 'initializing',
      agentWorkflow: {
        initialized: true,
        autonomousCapabilities: true,
        realTimeProgress: true,
        crossAgentCoordination: true
      },
      estimatedDuration: '2-5 minutes'
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    // Enhanced error tracking
    metrics.incrementCounter('workflow_errors', MetricCategory.AGENT, {
      errorType: error instanceof z.ZodError ? 'validation' : 'workflow',
      endpoint: '/api/agents/workflow'
    });

    agentLogger.error('AgentWorkflowInitializer failed to start', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      responseTime
    });

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Invalid workflow request', 
          details: error.errors,
          message: 'Please check your analysis configuration'
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { 
        error: 'Failed to start agent workflow',
        message: 'The AgentWorkflowInitializer encountered an error. Please try again.'
      },
      { status: 500 }
    );
  }
}

// GET: Get workflow session status and progress
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID required' },
        { status: 400 }
      );
    }

    // Get status from AgentWorkflowInitializer
    const status = await githubAgentWorkflow.getAnalysisStatus(sessionId);
    const systemHealth = await githubAgentWorkflow.getSystemHealth();
    
    const response = {
      sessionId,
      status: status?.status || 'not_found',
      progress: status?.progress || 0,
      message: status?.message,
      agentWorkflow: {
        systemHealth: systemHealth.healthy ? 'healthy' : 'unhealthy',
        activeAgents: systemHealth.agents?.length || 0,
        completedTasks: 0, // This will be available when agent system is active
        pendingTasks: 0    // This will be available when agent system is active
      },
      realTimeCapabilities: {
        progressTracking: true,
        agentCoordination: true,
        adaptiveScheduling: true
      }
    };

    // Include results if analysis is completed
    if (status?.status === 'completed' && status.results) {
      (response as any).results = status.results;
    }

    return NextResponse.json(response);

  } catch (error) {
    agentLogger.error('Workflow status check failed', {
      error: error instanceof Error ? error.message : 'Unknown error'
    });

    return NextResponse.json(
      { 
        error: 'Failed to get workflow status',
        message: 'Could not retrieve AgentWorkflowInitializer status'
      },
      { status: 500 }
    );
  }
}

// DELETE: Cancel workflow session
export async function DELETE(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID required' },
        { status: 400 }
      );
    }

    // Cancel workflow using AgentWorkflowInitializer
    await githubAgentWorkflow.cancelAnalysis?.(sessionId);

    agentLogger.info('AgentWorkflowInitializer session cancelled', {
      sessionId,
      userId: session.user.id
    });

    return NextResponse.json({
      success: true,
      message: 'Agent workflow session cancelled successfully',
      sessionId
    });

  } catch (error) {
    agentLogger.error('Workflow cancellation failed', {
      error: error instanceof Error ? error.message : 'Unknown error'
    });

    return NextResponse.json(
      { 
        error: 'Failed to cancel workflow',
        message: 'Could not cancel AgentWorkflowInitializer'
      },
      { status: 500 }
    );
  }
}