import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { githubAgentWorkflow } from '@/agents/init/AgentWorkflowInitializer';
import { agentLogger } from '@/lib/logger';

// Global connection tracking to prevent controller conflicts
const activeConnections = new Map<string, Set<ReadableStreamDefaultController>>();

// Helper function to manage active connections
function addConnection(sessionId: string, controller: ReadableStreamDefaultController) {
  if (!activeConnections.has(sessionId)) {
    activeConnections.set(sessionId, new Set());
  }
  activeConnections.get(sessionId)!.add(controller);
}

function removeConnection(sessionId: string, controller: ReadableStreamDefaultController) {
  const connections = activeConnections.get(sessionId);
  if (connections) {
    connections.delete(controller);
    if (connections.size === 0) {
      activeConnections.delete(sessionId);
    }
  }
}

function safeEnqueue(controller: ReadableStreamDefaultController, data: Uint8Array, sessionId: string) {
  try {
    // Check if controller is still writable
    if (controller.desiredSize !== null && controller.desiredSize >= 0) {
      controller.enqueue(data);
      return true;
    }
  } catch (error) {
    agentLogger.error('Stream update error', {
      sessionId,
      error: error instanceof Error ? error.message : 'Unknown error'
    });
    // Remove the failed controller
    removeConnection(sessionId, controller);
  }
  return false;
}

// GET: Server-Sent Events stream for real-time workflow progress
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

    // Create Server-Sent Events stream with enhanced connection management
    const stream = new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        
        // Add controller to active connections tracking
        addConnection(sessionId, controller);
        
        // Send initial connection message
        const initialData = `data: ${JSON.stringify({
          type: 'connected',
          sessionId,
          timestamp: Date.now(),
          message: 'Real-time progress stream connected'
        })}\n\n`;
        safeEnqueue(controller, encoder.encode(initialData), sessionId);

        // Poll for status updates every 2 seconds (reduced frequency for long-running steps)
        const interval = setInterval(async () => {
          try {
            // CRITICAL: Get status from unified workflow system
            // This should now properly track sequential workflow sessions with format "seq-*"
            const status = await githubAgentWorkflow.getAnalysisStatus(sessionId);
            const systemHealth = await githubAgentWorkflow.getSystemHealth();
            
            // Enhanced debug logging for session tracking
            agentLogger.debug('Stream status update', {
              sessionId,
              sessionFormat: sessionId.startsWith('seq-') ? 'sequential' : 'agent-orchestrator',
              statusFound: !!status,
              currentStatus: status?.status,
              progress: status?.progress,
              currentStep: status?.currentStep?.name,
              stepProgress: `${status?.stepProgress?.completed || 0}/${status?.stepProgress?.total || 8}`
            });
            
            // Enhanced progress data with step-level information
            const progressData = {
              type: 'progress',
              sessionId,
              timestamp: Date.now(),
              status: status?.status || 'unknown',
              progress: status?.progress || 0,
              message: status?.message,
              // Enhanced step information with better tracking
              currentStep: status?.currentStep || null,
              stepProgress: status?.stepProgress || { completed: 0, total: 8, current: 'Initializing...' },
              // Debug information for tracking issues
              debug: {
                sessionFormat: sessionId.startsWith('seq-') ? 'sequential' : 'agent-orchestrator',
                statusSource: status?.success ? 'found' : 'fallback',
                trackingConsistency: 'unified'
              },
              // Heartbeat to maintain connection
              heartbeat: true,
              systemHealth: {
                healthy: systemHealth.healthy,
                activeAgents: systemHealth.agents?.length || 0,
                activeSessions: systemHealth.activeSessions?.length || 0
              }
            };

            const data = `data: ${JSON.stringify(progressData)}\n\n`;
            const success = safeEnqueue(controller, encoder.encode(data), sessionId);
            
            // If enqueue failed, the controller is closed/invalid, stop polling
            if (!success) {
              clearInterval(interval);
              return;
            }
            
            // Close stream when analysis is completed or failed
            if (status?.status === 'completed' || status?.status === 'failed') {
              // Send final status
              const finalData = `data: ${JSON.stringify({
                type: 'completed',
                sessionId,
                timestamp: Date.now(),
                status: status.status,
                results: status.results
              })}\n\n`;
              
              const finalSuccess = safeEnqueue(controller, encoder.encode(finalData), sessionId);
              
              clearInterval(interval);
              removeConnection(sessionId, controller);
              
              // Only close if we successfully sent the final data
              if (finalSuccess) {
                try {
                  controller.close();
                } catch (error) {
                  // Controller might already be closed, ignore
                }
              }
            }
          } catch (error) {
            agentLogger.error('Stream polling error', {
              sessionId,
              error: error instanceof Error ? error.message : 'Unknown error'
            });
            
            // Send error message but continue streaming
            const errorData = `data: ${JSON.stringify({
              type: 'error',
              sessionId,
              timestamp: Date.now(),
              message: 'Temporary error getting status, retrying...'
            })}\n\n`;
            
            const errorSuccess = safeEnqueue(controller, encoder.encode(errorData), sessionId);
            if (!errorSuccess) {
              // If we can't send error messages, the connection is dead
              clearInterval(interval);
              return;
            }
          }
        }, 2000); // Update every 2 seconds for better performance during long steps
        
        // Add heartbeat every 30 seconds to keep connection alive
        const heartbeatInterval = setInterval(() => {
          const heartbeatData = `data: ${JSON.stringify({
            type: 'heartbeat',
            sessionId,
            timestamp: Date.now(),
            message: 'Connection alive'
          })}\n\n`;
          
          const heartbeatSuccess = safeEnqueue(controller, encoder.encode(heartbeatData), sessionId);
          if (!heartbeatSuccess) {
            // If heartbeat fails, connection is dead, stop heartbeat
            clearInterval(heartbeatInterval);
          }
        }, 30000);

        // Enhanced cleanup with connection tracking
        const cleanup = () => {
          clearInterval(interval);
          clearInterval(heartbeatInterval);
          removeConnection(sessionId, controller);
          
          try {
            controller.close();
          } catch (error) {
            // Controller might already be closed, ignore
          }
        };

        // Handle client disconnect
        request.signal.addEventListener('abort', cleanup);
        
        // Set timeout for long-running streams (30 minutes max)
        setTimeout(() => {
          cleanup();
        }, 30 * 60 * 1000);
      }
    });

    agentLogger.info('Real-time stream started', {
      sessionId,
      userId: session.user.id
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Cache-Control'
      },
    });

  } catch (error) {
    agentLogger.error('Stream setup failed', {
      error: error instanceof Error ? error.message : 'Unknown error'
    });

    return NextResponse.json(
      { 
        error: 'Failed to setup real-time stream',
        message: 'Could not establish Server-Sent Events connection'
      },
      { status: 500 }
    );
  }
}