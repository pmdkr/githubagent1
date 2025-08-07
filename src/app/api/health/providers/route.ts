import { NextRequest, NextResponse } from 'next/server';
import { AgentProviderFactory } from '@/agents/providers/ProviderFactory';

export async function GET(request: NextRequest) {
  try {
    // Initialize provider factory and configure from environment
    const factory = AgentProviderFactory.getInstance();
    const initResults = factory.configureFromEnvironment();
    
    // Check provider health
    const healthResults = await factory.checkProviderHealth();
    
    // Prepare response
    const response = {
      timestamp: new Date().toISOString(),
      initialization: {
        configured: initResults.configured,
        missing: initResults.missing,
        failed: initResults.failed,
        summary: `${initResults.configured.length}/${initResults.configured.length + initResults.missing.length + initResults.failed.length} providers ready`
      },
      health: Object.fromEntries(healthResults.entries()),
      status: initResults.configured.length > 0 ? 'ready' : 'no_providers',
      recommendations: [] as string[]
    };

    // Add recommendations
    if (initResults.configured.length === 0) {
      response.recommendations.push("No AI providers configured. Add API keys to .env.local file.");
    }
    
    if (initResults.missing.includes('claude')) {
      response.recommendations.push("Consider adding ANTHROPIC_API_KEY for Claude (best for code analysis).");
    }
    
    if (initResults.configured.length < 2) {
      response.recommendations.push("Add multiple providers for better reliability and fallback options.");
    }

    return NextResponse.json(response, { 
      status: initResults.configured.length > 0 ? 200 : 503 
    });

  } catch (error) {
    console.error('Provider health check failed:', error);
    
    return NextResponse.json({
      timestamp: new Date().toISOString(),
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error',
      initialization: { configured: [], missing: [], failed: [] },
      health: {},
      recommendations: ["Check server logs for detailed error information"]
    }, { status: 500 });
  }
} 