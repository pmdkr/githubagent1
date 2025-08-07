import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { AgentOrchestrator } from '@/agents/core/AgentOrchestrator';
import { AnalysisConfig, AnalysisDepth } from '@/agents/types/TaskTypes';
import { metrics, MetricCategory } from '@/lib/metrics';
import { agentLogger } from '@/lib/logger';
import { z } from 'zod';

// Validation schemas for user input
const analysisConfigSchema = z.object({
  repositoryUrl: z.string().url(),
  analysisType: z.enum(['comprehensive', 'security', 'performance', 'code_quality', 'custom']).default('comprehensive'),
  analysisDepth: z.enum(['fast', 'thorough', 'deep']).default('thorough'),
  focusAreas: z.array(z.enum(['security', 'performance', 'bugs', 'style', 'tests', 'documentation'])).optional(),
  customRules: z.array(z.string()).optional(),
  aiProvider: z.enum(['openai', 'claude', 'gemini', 'groq']).optional(),
  aiModel: z.string().optional(),
  userApiKey: z.string().optional() // User-provided API key or 'server-provided'
});

// Global orchestrator instance
let orchestrator: AgentOrchestrator | null = null;

async function initializeOrchestrator(): Promise<AgentOrchestrator> {
  if (!orchestrator) {
    orchestrator = AgentOrchestrator.getInstance();
    
    // Initialize agents - this will be enhanced in next step
    agentLogger.info('Initializing agent orchestrator with sophisticated agentic behavior');
  }
  return orchestrator;
}

// POST: Start new analysis session
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedConfig = analysisConfigSchema.parse(body);
    
    // Track analysis start
    metrics.incrementCounter('analysis_started', MetricCategory.AGENT, {
      userId: session.user.id,
      analysisType: validatedConfig.analysisType,
      depth: validatedConfig.analysisDepth,
      provider: validatedConfig.aiProvider || 'default'
    });

    // Initialize orchestrator
    const orch = await initializeOrchestrator();
    
    // Create analysis configuration with agentic behavior settings
    const analysisConfig: AnalysisConfig = {
      repositoryUrl: validatedConfig.repositoryUrl,
      analysisType: validatedConfig.analysisType,
      analysisDepth: validatedConfig.analysisDepth as AnalysisDepth,
      focusAreas: validatedConfig.focusAreas || ['security', 'performance', 'bugs', 'style'],
      customRules: validatedConfig.customRules || [],
      // Agentic behavior configuration
      autonomous: true, // Enable autonomous decision making
      adaptiveScheduling: true, // Let agents adapt their scheduling
      crossAgentLearning: true, // Enable agents to learn from each other
      userPreferences: {
        userId: session.user.id,
        aiProvider: validatedConfig.aiProvider,
        aiModel: validatedConfig.aiModel,
        // Use server API key if user sent 'server-provided', otherwise use their key
        userApiKey: validatedConfig.userApiKey === 'server-provided' ? undefined : validatedConfig.userApiKey
      }
    };

    // Extract owner and repo from repository URL for AgentWorkflowInitializer
    const repoMatch = validatedConfig.repositoryUrl.match(/github\.com\/([^\/]+)\/([^\/]+)/);
    if (!repoMatch) {
      return NextResponse.json(
        { error: 'Invalid GitHub repository URL format' },
        { status: 400 }
      );
    }
    
    const [, owner, repo] = repoMatch;
    
    // Start analysis session with sophisticated orchestration
    const sessionId = await orch.startAnalysis({
      ...analysisConfig,
      owner,
      repo: repo.replace('.git', '') // Remove .git suffix if present
    });
    
    agentLogger.info('Analysis session started with agentic orchestration', {
      sessionId,
      userId: session.user.id,
      repositoryUrl: validatedConfig.repositoryUrl,
      analysisType: validatedConfig.analysisType,
      agenticFeatures: ['autonomous', 'adaptive', 'learning']
    });

    const responseTime = Date.now() - startTime;
    metrics.recordValue('api_response_time', MetricCategory.API, responseTime, {
      endpoint: '/api/agents/analyze',
      method: 'POST',
      status: '200'
    });

    return NextResponse.json({
      success: true,
      sessionId,
      status: 'initializing',
      message: 'Agentic analysis session started with autonomous coordination',
      agenticFeatures: {
        autonomousDecisionMaking: true,
        adaptiveScheduling: true,
        crossAgentLearning: true,
        intelligentLoadBalancing: true
      },
      estimatedDuration: '2-5 minutes',
      capabilities: [
        'Real-time progress tracking',
        'Autonomous task prioritization', 
        'Adaptive resource allocation',
        'Cross-agent knowledge sharing',
        'Intelligent error recovery'
      ]
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    // Enhanced error tracking
    metrics.incrementCounter('analysis_errors', MetricCategory.AGENT, {
      errorType: error instanceof z.ZodError ? 'validation' : 'orchestration',
      endpoint: '/api/agents/analyze'
    });

    agentLogger.error('Analysis start failed', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      responseTime
    });

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Invalid configuration', 
          details: error.errors,
          message: 'Please check your analysis configuration'
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { 
        error: 'Failed to start agentic analysis',
        message: 'The AI agent orchestrator encountered an error. Please try again.'
      },
      { status: 500 }
    );
  }
}

// GET: Get analysis session status and progress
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

    const orch = await initializeOrchestrator();
    
    // Get sophisticated progress information
    const progress = orch.getAnalysisProgress(sessionId);
    const status = orch.getAnalysisStatus(sessionId);
    const results = orch.getAnalysisResults(sessionId);
    
    // Get orchestrator metrics for agentic insights
    const metrics = orch.getOrchestratorMetrics();
    
    const response = {
      sessionId,
      status: status || 'not_found',
      progress: progress || 0,
      agentMetrics: {
        activeAgents: orch.getActiveAgents().length,
        loadBalancing: metrics.loadBalancer.currentStrategy,
        taskDependencies: Object.keys(metrics.dependencies.nodes || {}).length,
        performance: metrics.performance
      },
      agenticBehaviors: {
        autonomousDecisions: metrics.performance.successRate > 0,
        adaptiveScheduling: true,
        loadBalancing: metrics.loadBalancer.currentStrategy,
        crossAgentCoordination: orch.getActiveAgents().length > 1
      }
    };

    // Include results if analysis is completed
    if (status === 'completed' && results) {
      (response as any).results = Array.from(results.entries()).map(([key, value]) => ({
        type: key,
        data: value
      }));
    }

    return NextResponse.json(response);

  } catch (error) {
    agentLogger.error('Analysis status check failed', {
      error: error instanceof Error ? error.message : 'Unknown error'
    });

    return NextResponse.json(
      { 
        error: 'Failed to get analysis status',
        message: 'Could not retrieve agent orchestration status'
      },
      { status: 500 }
    );
  }
}

// DELETE: Cancel analysis session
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

    const orch = await initializeOrchestrator();
    await orch.cancelAnalysis(sessionId);

    agentLogger.info('Analysis session cancelled', {
      sessionId,
      userId: session.user.id
    });

    return NextResponse.json({
      success: true,
      message: 'Agentic analysis session cancelled successfully',
      sessionId
    });

  } catch (error) {
    agentLogger.error('Analysis cancellation failed', {
      error: error instanceof Error ? error.message : 'Unknown error'
    });

    return NextResponse.json(
      { 
        error: 'Failed to cancel analysis',
        message: 'Could not cancel agent orchestration'
      },
      { status: 500 }
    );
  }
} 