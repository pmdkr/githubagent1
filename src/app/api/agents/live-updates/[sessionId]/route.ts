import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { githubAgentWorkflow } from '@/agents/init/AgentWorkflowInitializer';
import { agentLogger } from '@/lib/logger';

// GET: Server-Sent Events for real-time agent updates
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const startTime = Date.now();
  
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { sessionId } = await params;
    
    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID required' },
        { status: 400 }
      );
    }

    // Check if session exists and is accessible
    const workflowStatus = await githubAgentWorkflow.getAnalysisStatus(sessionId);
    if (!workflowStatus.success) {
      return NextResponse.json(
        { error: 'Analysis session not found or not accessible' },
        { status: 404 }
      );
    }

    agentLogger.info('Starting real-time agent updates stream', {
      sessionId,
      userId: session.user.id
    });

    // Set up SSE headers
    const headers = new Headers({
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Cache-Control'
    });

    // Create readable stream for SSE
    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        
        // Send initial connection confirmation
        const initialData = {
          type: 'connection',
          sessionId,
          timestamp: new Date().toISOString(),
          message: 'Real-time agent updates connected'
        };
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(initialData)}\n\n`));

        // Function to send agent updates
        const sendUpdate = async () => {
          try {
            // Get current workflow status
            const currentStatus = await githubAgentWorkflow.getAnalysisStatus(sessionId);
            
            if (currentStatus.success) {
              // Get specialized agent insights
              const agentInsights = await getAgentInsights(sessionId);
              const agentStatuses = await getAgentStatuses(sessionId);
              
              const updateData = {
                type: 'agent_update',
                sessionId,
                timestamp: new Date().toISOString(),
                workflowStatus: {
                  status: currentStatus.status,
                  progress: currentStatus.progress,
                  currentStep: currentStatus.currentStep,
                  stepProgress: currentStatus.stepProgress
                },
                agentInsights,
                agentStatuses,
                systemMetrics: {
                  activeAgents: agentStatuses.filter(a => a.isActive).length,
                  totalInsights: agentInsights.length,
                  criticalIssues: agentInsights.filter(i => i.severity === 'critical').length
                }
              };

              controller.enqueue(encoder.encode(`data: ${JSON.stringify(updateData)}\n\n`));
              
              // Log significant updates
              if (currentStatus.currentStep) {
                agentLogger.debug('Agent update streamed', {
                  sessionId,
                  currentStep: currentStatus.currentStep.name,
                  progress: currentStatus.progress,
                  activeAgents: agentStatuses.filter(a => a.isActive).length
                });
              }
            }
          } catch (error) {
            const errorData = {
              type: 'error',
              sessionId,
              timestamp: new Date().toISOString(),
              error: error instanceof Error ? error.message : 'Unknown error',
              message: 'Failed to fetch agent updates'
            };
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(errorData)}\n\n`));
            
            agentLogger.error('Error in agent update stream', {
              sessionId,
              error: error instanceof Error ? error.message : 'Unknown error'
            });
          }
        };

        // Send initial update
        await sendUpdate();
        
        // Set up polling interval for updates
        const updateInterval = setInterval(sendUpdate, 2000); // Update every 2 seconds
        
        // Cleanup function
        const cleanup = () => {
          clearInterval(updateInterval);
          agentLogger.info('Agent updates stream closed', { sessionId });
        };

        // Handle client disconnect
        request.signal.addEventListener('abort', cleanup);
        
        // Auto-cleanup after 30 minutes
        setTimeout(() => {
          cleanup();
          controller.close();
        }, 30 * 60 * 1000);
      }
    });

    return new NextResponse(stream, { headers });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    agentLogger.error('Failed to start agent updates stream', {
      sessionId: (await params).sessionId,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      responseTime
    });

    return NextResponse.json(
      { 
        error: 'Failed to start real-time updates',
        message: 'Could not establish agent updates stream',
        details: process.env.NODE_ENV === 'development' 
          ? (error instanceof Error ? error.message : 'Unknown error')
          : undefined
      },
      { status: 500 }
    );
  }
}

// Helper function to get agent insights based on current analysis
async function getAgentInsights(sessionId: string) {
  try {
    const workflowStatus = await githubAgentWorkflow.getAnalysisStatus(sessionId);
    
    if (!workflowStatus.results) {
      return [];
    }

    const insights = [];
    const timestamp = new Date().toISOString();

    // Extract insights from workflow results
    for (const [key, value] of workflowStatus.results.entries()) {
      const result = value as any;
      
      // Full-stack codebase reviewer insights
      if (key.includes('code-quality') || key.includes('aggregated-analysis')) {
        const codeQuality = result.codeQuality || result;
        if (codeQuality.issues && Array.isArray(codeQuality.issues)) {
          insights.push({
            id: `fullstack-${Date.now()}-${Math.random()}`,
            agentType: 'fullstack-codebase-reviewer' as const,
            category: 'Architecture Review',
            title: 'Code Quality Analysis Complete',
            description: `Found ${codeQuality.issues.length} code quality issues requiring attention`,
            severity: codeQuality.issues.some((i: any) => i.severity === 'critical') ? 'critical' : 'medium' as const,
            confidence: 0.9,
            recommendations: [
              'Review architectural patterns for consistency',
              'Consider refactoring complex components',
              'Implement automated quality gates'
            ],
            relatedFiles: codeQuality.issues.map((i: any) => i.file || 'unknown').slice(0, 5),
            timestamp,
            status: 'completed' as const
          });
        }
      }

      // Comprehensive code reviewer insights (security focus)
      if (key.includes('security') || result.vulnerabilities) {
        const security = result.security || result;
        const vulnCount = security.vulnerabilities?.length || result.vulnerabilities || 0;
        if (vulnCount > 0) {
          insights.push({
            id: `comprehensive-${Date.now()}-${Math.random()}`,
            agentType: 'comprehensive-code-reviewer' as const,
            category: 'Security Audit',
            title: 'Security Vulnerabilities Detected',
            description: `Identified ${vulnCount} potential security vulnerabilities`,
            severity: vulnCount > 5 ? 'critical' : vulnCount > 2 ? 'high' : 'medium' as const,
            confidence: 0.85,
            recommendations: [
              'Update vulnerable dependencies immediately',
              'Implement security scanning in CI/CD',
              'Review authentication and authorization patterns'
            ],
            relatedFiles: security.vulnerabilities?.map((v: any) => v.file || 'unknown').slice(0, 5) || [],
            timestamp,
            status: 'completed' as const
          });
        }
      }

      // UX research analyst insights
      if (key.includes('repo-structure') || result.frameworks) {
        insights.push({
          id: `ux-research-${Date.now()}-${Math.random()}`,
          agentType: 'ux-research-analyst' as const,
          category: 'User Experience Analysis',
          title: 'Repository UX Assessment',
          description: `Analyzed repository structure for user experience impact`,
          severity: 'info' as const,
          confidence: 0.8,
          recommendations: [
            'Consider user journey optimization',
            'Review component accessibility',
            'Analyze performance impact on UX'
          ],
          relatedFiles: result.files?.slice(0, 5) || [],
          timestamp,
          status: 'completed' as const
        });
      }

      // Log parser agent insights (performance focus)
      if (key.includes('test') || result.testsGenerated) {
        const testCount = result.testsGenerated || result.tests?.length || 0;
        if (testCount > 0) {
          insights.push({
            id: `log-parser-${Date.now()}-${Math.random()}`,
            agentType: 'log-parser-agent' as const,
            category: 'Performance Analysis',
            title: 'Test Coverage & Performance Insights',
            description: `Generated ${testCount} tests with performance considerations`,
            severity: testCount < 5 ? 'medium' : 'low' as const,
            confidence: 0.75,
            recommendations: [
              'Monitor test execution performance',
              'Set up performance benchmarks',
              'Implement automated performance testing'
            ],
            relatedFiles: result.testFiles || [],
            timestamp,
            status: 'completed' as const
          });
        }
      }
    }

    return insights;
  } catch (error) {
    agentLogger.error('Failed to get agent insights', {
      sessionId,
      error: error instanceof Error ? error.message : 'Unknown error'
    });
    return [];
  }
}

// Helper function to get current agent statuses
async function getAgentStatuses(sessionId: string) {
  try {
    const workflowStatus = await githubAgentWorkflow.getAnalysisStatus(sessionId);
    const systemHealth = await githubAgentWorkflow.getSystemHealth();
    
    const currentTime = new Date().toISOString();
    const isWorkflowRunning = workflowStatus.status === 'running' || workflowStatus.status === 'in_progress';
    
    return [
      {
        agentType: 'fullstack-codebase-reviewer',
        isActive: isWorkflowRunning && (workflowStatus.currentStep?.name.includes('Code Quality') || false),
        progress: workflowStatus.currentStep?.name.includes('Code Quality') ? 
          Math.min(95, workflowStatus.progress) : 
          (workflowStatus.progress > 20 ? 100 : 0),
        currentTask: workflowStatus.currentStep?.name.includes('Code Quality') ? 
          'Deep architectural analysis in progress...' : 
          'Awaiting code quality analysis',
        totalInsights: 1,
        lastUpdate: currentTime
      },
      {
        agentType: 'comprehensive-code-reviewer',
        isActive: isWorkflowRunning && (workflowStatus.currentStep?.name.includes('Security') || false),
        progress: workflowStatus.currentStep?.name.includes('Security') ? 
          Math.min(95, workflowStatus.progress) : 
          (workflowStatus.progress > 40 ? 100 : 0),
        currentTask: workflowStatus.currentStep?.name.includes('Security') ? 
          'Security vulnerability scanning...' : 
          'Security analysis pending',
        totalInsights: 1,
        lastUpdate: currentTime
      },
      {
        agentType: 'ux-research-analyst',
        isActive: isWorkflowRunning && (workflowStatus.currentStep?.name.includes('Structure') || false),
        progress: workflowStatus.currentStep?.name.includes('Structure') ? 
          Math.min(95, workflowStatus.progress) : 
          (workflowStatus.progress > 10 ? 100 : 0),
        currentTask: workflowStatus.currentStep?.name.includes('Structure') ? 
          'Analyzing user experience patterns...' : 
          'UX analysis completed',
        totalInsights: 1,
        lastUpdate: currentTime
      },
      {
        agentType: 'log-parser-agent',
        isActive: isWorkflowRunning && (workflowStatus.currentStep?.name.includes('Test') || false),
        progress: workflowStatus.currentStep?.name.includes('Test') ? 
          Math.min(95, workflowStatus.progress) : 
          (workflowStatus.progress > 60 ? 100 : 0),
        currentTask: workflowStatus.currentStep?.name.includes('Test') ? 
          'Parsing performance logs and metrics...' : 
          'Performance analysis ready',
        totalInsights: 1,
        lastUpdate: currentTime
      }
    ];
  } catch (error) {
    agentLogger.error('Failed to get agent statuses', {
      sessionId,
      error: error instanceof Error ? error.message : 'Unknown error'
    });
    return [];
  }
}