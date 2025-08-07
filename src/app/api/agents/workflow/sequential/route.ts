import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { sequentialWorkflowOrchestrator } from '@/agents/workflow/SequentialWorkflowOrchestrator';
import { AnalysisConfig, AnalysisDepth } from '@/agents/types/TaskTypes';

export async function POST(request: NextRequest) {
  try {
    // Get user session for authentication
    const session = await auth();
    
    let userId: string;
    
    if (session?.user?.id) {
      userId = session.user.id;
    } else {
      // Development fallback - use first available user
      const { prisma } = await import('@/lib/database');
      const firstUser = await prisma.user.findFirst();
      
      if (!firstUser) {
        return NextResponse.json(
          { error: 'No users found in database. Please sign in first.' },
          { status: 401 }
        );
      }
      
      userId = firstUser.id;
      console.log('⚠️ Using fallback user for sequential workflow:', firstUser.name);
    }

    const body = await request.json();
    
    const {
      repositoryUrl,
      owner,
      repo,
      analysisType = 'comprehensive',
      analysisDepth = AnalysisDepth.STANDARD,
      aiProvider = 'openai',
      aiModel = 'gpt-4.1-mini',
      userApiKey
    } = body;

    if (!repositoryUrl || !owner || !repo) {
      return NextResponse.json(
        { error: 'Repository URL, owner, and repo are required' },
        { status: 400 }
      );
    }

    // Create analysis configuration
    const config: AnalysisConfig = {
      repositoryUrl,
      owner,
      repo,
      analysisType,
      analysisDepth,
      scope: 'full_repository' as any,
      options: {
        includeTests: true,
        includeDependencies: true,
        includeDocumentation: analysisDepth !== AnalysisDepth.QUICK
      },
      autonomous: true,
      adaptiveScheduling: true,
      crossAgentLearning: true,
      userPreferences: {
        userId: userId, // Use authenticated or fallback user ID
        aiProvider: aiProvider as any,
        aiModel,
        userApiKey: userApiKey === 'server-provided' ? undefined : userApiKey
      },
      agenticFeatures: {
        enableCollaboration: true,
        enableLearning: true,
        enableOptimization: true,
        enableFailover: true
      }
    };

    // Start sequential workflow
    const sessionId = await sequentialWorkflowOrchestrator.startSequentialAnalysis(config);

    return NextResponse.json({
      success: true,
      sessionId,
      status: 'initializing',
      message: 'Sequential agentic workflow started',
      workflowType: 'CrewAI-style sequential execution',
      features: [
        'Task dependency management',
        'Sequential step execution',
        'Agentic decision making',
        'Cross-step communication',
        'Intelligent orchestration'
      ]
    });

  } catch (error) {
    console.error('Sequential workflow API error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to start sequential workflow',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    const workflow = sequentialWorkflowOrchestrator.getWorkflowStatus(sessionId);
    
    if (!workflow) {
      return NextResponse.json(
        { error: 'Workflow session not found' },
        { status: 404 }
      );
    }

    // Calculate progress based on completed steps
    const completedSteps = workflow.steps.filter(s => s.status === 'completed').length;
    const progress = Math.round((completedSteps / workflow.steps.length) * 100);

    // Get aggregated results if workflow is completed
    let aggregatedResults = {};
    if (workflow.status === 'completed') {
      // Use public method to get aggregated results
      try {
        aggregatedResults = sequentialWorkflowOrchestrator.aggregateSequentialResults(workflow);
      } catch (error) {
        console.warn('Failed to aggregate results:', error);
        // Fallback to raw results
        aggregatedResults = Array.from(workflow.results.entries()).reduce((acc, [key, value]) => {
          acc[key] = value;
          return acc;
        }, {} as Record<string, any>);
      }
    } else {
      // For running workflows, return raw results
      aggregatedResults = Array.from(workflow.results.entries()).reduce((acc, [key, value]) => {
        acc[key] = value;
        return acc;
      }, {} as Record<string, any>);
    }

    return NextResponse.json({
      sessionId: workflow.id,
      status: workflow.status,
      progress,
      currentStep: workflow.currentStep,
      totalSteps: workflow.steps.length,
      steps: workflow.steps.map(step => ({
        id: step.id,
        name: step.name,
        description: step.description,
        status: step.status,
        dependsOn: step.dependsOn,
        startTime: step.startTime,
        endTime: step.endTime,
        error: step.error
      })),
      results: aggregatedResults,
      workflowType: 'sequential',
      agenticBehaviors: {
        taskDependencies: true,
        sequentialExecution: true,
        agenticDecisionMaking: true,
        crossStepCommunication: true
      }
    });

  } catch (error) {
    console.error('Sequential workflow status API error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to get workflow status',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}