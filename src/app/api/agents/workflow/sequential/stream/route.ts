import { NextRequest } from 'next/server';
import { sequentialWorkflowOrchestrator } from '@/agents/workflow/SequentialWorkflowOrchestrator';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get('sessionId');

  if (!sessionId) {
    return new Response('Session ID is required', { status: 400 });
  }

  // Set up Server-Sent Events stream
  const encoder = new TextEncoder();
  
  const stream = new ReadableStream({
    start(controller) {
      console.log(`📡 Setting up sequential workflow stream for session: ${sessionId}`);

      // Send initial connection message
      const connectMessage = {
        type: 'connected',
        message: 'Sequential workflow stream connected',
        sessionId,
        timestamp: new Date().toISOString()
      };

      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify(connectMessage)}\n\n`)
      );

      // Set up periodic status updates
      const pollInterval = setInterval(async () => {
        try {
          const workflow = sequentialWorkflowOrchestrator.getWorkflowStatus(sessionId);
          
          if (!workflow) {
            console.log(`⚠️ Workflow session ${sessionId} not found, closing stream`);
            clearInterval(pollInterval);
            controller.close();
            return;
          }

          // Calculate progress
          const completedSteps = workflow.steps.filter(s => s.status === 'completed').length;
          const progress = Math.round((completedSteps / workflow.steps.length) * 100);

          const updateMessage: any = {
            type: workflow.status === 'completed' ? 'completed' : 'step_progress',
            sessionId,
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
            timestamp: new Date().toISOString()
          };

          // Include results if completed
          if (workflow.status === 'completed') {
            updateMessage.results = Array.from(workflow.results.entries()).reduce((acc, [key, value]) => {
              acc[key] = value;
              return acc;
            }, {} as Record<string, any>);
          }

          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(updateMessage)}\n\n`)
          );

          // Close stream when workflow is complete
          if (workflow.status === 'completed' || workflow.status === 'failed' || workflow.status === 'cancelled') {
            console.log(`✅ Sequential workflow ${sessionId} finished with status: ${workflow.status}`);
            clearInterval(pollInterval);
            controller.close();
          }

        } catch (error) {
          console.error('Sequential workflow stream error:', error);
          
          const errorMessage = {
            type: 'error',
            message: error instanceof Error ? error.message : 'Unknown error',
            sessionId,
            timestamp: new Date().toISOString()
          };

          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(errorMessage)}\n\n`)
          );
          
          clearInterval(pollInterval);
          controller.close();
        }
      }, 2000); // Poll every 2 seconds

      // Clean up on stream close
      request.signal?.addEventListener('abort', () => {
        console.log(`🧹 Cleaning up sequential workflow stream for session: ${sessionId}`);
        clearInterval(pollInterval);
        controller.close();
      });
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}