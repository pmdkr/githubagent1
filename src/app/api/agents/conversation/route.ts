import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { githubAgentWorkflow } from '@/agents/init/AgentWorkflowInitializer';
import { agentLogger } from '@/lib/logger';
import { ProviderManager } from '@/agents/providers/ProviderManager';

// POST: Process conversational query with repository context
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { query, intent, repositoryUrl, owner, repo, sessionId } = body;

    if (!query || !repositoryUrl || !owner || !repo) {
      return NextResponse.json(
        { error: 'Query, repository URL, owner, and repo are required' },
        { status: 400 }
      );
    }

    agentLogger.info('Processing conversational query', {
      userId: session.user.id,
      query: query.substring(0, 100) + (query.length > 100 ? '...' : ''),
      intent,
      repository: `${owner}/${repo}`,
      sessionId
    });

    // Get repository context if sessionId is provided
    let repositoryContext = '';
    if (sessionId) {
      try {
        const workflowStatus = await githubAgentWorkflow.getAnalysisStatus(sessionId);
        if (workflowStatus.success && workflowStatus.results) {
          repositoryContext = `\n\nRepository Analysis Context:\n${JSON.stringify(workflowStatus.results, null, 2).substring(0, 1000)}...`;
        }
      } catch (error) {
        agentLogger.warn('Could not retrieve repository context', { sessionId, error });
      }
    }

    // Build contextual prompt for AI
    const contextualPrompt = `You are an AI assistant helping with repository analysis for ${owner}/${repo}.

Repository URL: ${repositoryUrl}
User Query: ${query}
Query Intent: ${intent || 'general'}

${repositoryContext}

Please provide a helpful, contextual response about this repository. Focus on:
1. Directly answering the user's question
2. Providing actionable insights
3. Referencing specific code issues or patterns if available in the context
4. Suggesting next steps or improvements

Keep the response concise but informative (max 500 words).`;

    // Use AI provider to generate response
    const providerManager = ProviderManager.getInstance();
    await providerManager.initialize();
    
    // Get provider through factory
    const factory = (providerManager as any).factory;
    const provider = factory.createProvider('openai', {
      apiKey: process.env.OPENAI_API_KEY!,
      model: 'gpt-4.1-mini',
      maxTokens: 1000,
      temperature: 0.7
    });

    const aiResponse = await provider.generateResponse(contextualPrompt, {
      maxTokens: 1000,
      temperature: 0.7
    });

    // Parse response for actionable insights
    const insights = extractInsights(aiResponse, intent);

    const response = {
      success: true,
      data: {
        response: aiResponse,
        insights,
        suggestions: generateSuggestions(query, intent, repositoryUrl),
        relatedActions: generateRelatedActions(intent),
        metadata: {
          repository: `${owner}/${repo}`,
          intent,
          queryLength: query.length,
          hasContext: !!repositoryContext,
          processingTime: Date.now() - startTime
        }
      }
    };

    agentLogger.info('Conversational query processed successfully', {
      userId: session.user.id,
      repository: `${owner}/${repo}`,
      responseLength: aiResponse.length,
      processingTime: Date.now() - startTime
    });

    return NextResponse.json(response);

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    agentLogger.error('Conversational query processing failed', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      responseTime
    });

    return NextResponse.json(
      { 
        error: 'Failed to process conversational query',
        message: 'Could not generate AI response',
        details: process.env.NODE_ENV === 'development' 
          ? (error instanceof Error ? error.message : 'Unknown error')
          : undefined
      },
      { status: 500 }
    );
  }
}

// Helper function to extract actionable insights from AI response
function extractInsights(response: string, intent?: string): Array<{
  type: string;
  message: string;
  confidence: number;
}> {
  const insights = [];

  // Look for patterns in the response
  if (response.toLowerCase().includes('security') || response.toLowerCase().includes('vulnerability')) {
    insights.push({
      type: 'security',
      message: 'Security considerations mentioned in analysis',
      confidence: 0.8
    });
  }

  if (response.toLowerCase().includes('performance') || response.toLowerCase().includes('optimization')) {
    insights.push({
      type: 'performance',
      message: 'Performance optimization opportunities identified',
      confidence: 0.75
    });
  }

  if (response.toLowerCase().includes('test') || response.toLowerCase().includes('coverage')) {
    insights.push({
      type: 'testing',
      message: 'Testing improvements suggested',
      confidence: 0.7
    });
  }

  if (response.toLowerCase().includes('refactor') || response.toLowerCase().includes('maintainability')) {
    insights.push({
      type: 'code-quality',
      message: 'Code quality enhancements recommended',
      confidence: 0.8
    });
  }

  return insights;
}

// Helper function to generate contextual suggestions
function generateSuggestions(query: string, intent?: string, repositoryUrl?: string): string[] {
  const suggestions = [];
  const queryLower = query.toLowerCase();

  if (queryLower.includes('security') || intent === 'security') {
    suggestions.push('Run a security vulnerability scan');
    suggestions.push('Check for dependency vulnerabilities');
    suggestions.push('Review authentication and authorization patterns');
  }

  if (queryLower.includes('performance') || intent === 'performance') {
    suggestions.push('Analyze performance bottlenecks');
    suggestions.push('Review database query optimization');
    suggestions.push('Check for memory leaks and resource usage');
  }

  if (queryLower.includes('test') || intent === 'testing') {
    suggestions.push('Generate additional test cases');
    suggestions.push('Improve test coverage');
    suggestions.push('Add integration tests');
  }

  if (queryLower.includes('error') || queryLower.includes('bug') || intent === 'debugging') {
    suggestions.push('Review error handling patterns');
    suggestions.push('Add logging and monitoring');
    suggestions.push('Check for edge cases');
  }

  // Default suggestions if no specific intent
  if (suggestions.length === 0) {
    suggestions.push('Run a comprehensive code analysis');
    suggestions.push('Review code quality metrics');
    suggestions.push('Check for potential improvements');
  }

  return suggestions;
}

// Helper function to generate related actions
function generateRelatedActions(intent?: string): Array<{
  label: string;
  action: string;
  description: string;
}> {
  const actions = [];

  if (intent === 'security') {
    actions.push({
      label: 'Security Scan',
      action: 'run-security-scan',
      description: 'Run a comprehensive security vulnerability scan'
    });
  }

  if (intent === 'performance') {
    actions.push({
      label: 'Performance Analysis',
      action: 'run-performance-analysis',
      description: 'Analyze performance bottlenecks and optimization opportunities'
    });
  }

  if (intent === 'testing') {
    actions.push({
      label: 'Generate Tests',
      action: 'generate-tests',
      description: 'Generate comprehensive test cases for better coverage'
    });
  }

  // Always include general analysis action
  actions.push({
    label: 'Full Analysis',
    action: 'run-full-analysis',
    description: 'Run a comprehensive code analysis covering all areas'
  });

  return actions;
}