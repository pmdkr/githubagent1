import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { AgentProviderFactory } from '@/agents/providers/ProviderFactory';
import { ProviderType } from '@/agents/providers/AIProvider.interface';
import { agentLogger } from '@/lib/logger';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { provider, model, apiKey, testPrompt } = body;

    if (!provider || !apiKey) {
      return NextResponse.json(
        { error: 'Provider and API key are required' },
        { status: 400 }
      );
    }

    agentLogger.info('Testing AI provider connection', {
      provider,
      model,
      userId: session.user.id,
      hasApiKey: !!apiKey
    });

    // Create a temporary provider instance for testing
    const factory = AgentProviderFactory.getInstance();
    
    try {
      // Create provider with user's API key
      const providerInstance = factory.createProvider(
        provider as ProviderType,
        {
          apiKey,
          model: model || getDefaultModel(provider),
          timeout: 15000, // 15 seconds for test
          retries: 1
        }
      );

      // Test the connection with a simple prompt
      const prompt = testPrompt || 'Hello! Please respond with just "OK" to confirm the connection is working.';
      
      const startTime = Date.now();
      const response = await providerInstance.generate(prompt, {
        maxTokens: 50,
        temperature: 0.1
      });

      const responseTime = Date.now() - startTime;

      agentLogger.info('AI provider test successful', {
        provider,
        model,
        userId: session.user.id,
        responseTime,
        responseLength: response.content.length
      });

      return NextResponse.json({
        success: true,
        message: 'Connection successful! Provider is working correctly.',
        details: {
          provider,
          model: response.model,
          responseTime: `${responseTime}ms`,
          tokensUsed: response.usage.totalTokens,
          cost: calculateCost(provider, response.usage.totalTokens)
        },
        testResponse: response.content.slice(0, 100) // First 100 chars for verification
      });

    } catch (providerError) {
      agentLogger.error('AI provider test failed', {
        provider,
        model,
        userId: session.user.id,
        error: providerError instanceof Error ? providerError.message : 'Unknown error'
      });

      // Provide helpful error messages based on common issues
      let errorMessage = 'Connection test failed';
      let suggestions: string[] = [];

      if (providerError instanceof Error) {
        const errorMsg = providerError.message.toLowerCase();
        
        if (errorMsg.includes('unauthorized') || errorMsg.includes('invalid key')) {
          errorMessage = 'Invalid API key';
          suggestions = [
            'Check that your API key is correct',
            'Ensure the API key has the necessary permissions',
            'Verify the key hasn\'t expired'
          ];
        } else if (errorMsg.includes('rate limit') || errorMsg.includes('quota')) {
          errorMessage = 'Rate limit or quota exceeded';
          suggestions = [
            'Wait a few minutes and try again',
            'Check your API usage limits',
            'Consider upgrading your API plan'
          ];
        } else if (errorMsg.includes('timeout')) {
          errorMessage = 'Connection timeout';
          suggestions = [
            'Check your internet connection',
            'Try again in a few moments',
            'The provider might be experiencing high load'
          ];
        } else if (errorMsg.includes('model') || errorMsg.includes('not found')) {
          errorMessage = 'Model not available';
          suggestions = [
            'Try a different model',
            'Check if you have access to this model',
            'Use a more common model like gpt-3.5-turbo'
          ];
        }
      }

      return NextResponse.json({
        success: false,
        message: errorMessage,
        suggestions,
        error: process.env.NODE_ENV === 'development' 
          ? (providerError instanceof Error ? providerError.message : 'Unknown error')
          : undefined
      }, { status: 400 });
    }

  } catch (error) {
    agentLogger.error('Provider test endpoint error', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    });

    return NextResponse.json(
      { 
        success: false,
        message: 'Internal server error while testing provider',
        error: process.env.NODE_ENV === 'development' 
          ? (error instanceof Error ? error.message : 'Unknown error')
          : undefined
      },
      { status: 500 }
    );
  }
}

// Get default model for each provider
function getDefaultModel(provider: string): string {
  const defaultModels: Record<string, string> = {
    openai: 'gpt-4.1-mini', // Latest GPT-4.1 mini (2025)
    claude: 'claude-3.5-haiku', // Latest Claude 3.5 Haiku (2025)
    gemini: 'gemini-2.5-flash', // Latest Gemini 2.5 Flash (2025)
    groq: 'mixtral-8x7b-32768'
  };

  return defaultModels[provider] || 'gpt-4.1-mini';
}

// Calculate estimated cost for the test
function calculateCost(provider: string, totalTokens: number): string {
  const pricing: Record<string, { input: number; output: number }> = {
    openai: { input: 0.000001, output: 0.000002 },
    claude: { input: 0.000003, output: 0.000015 },
    gemini: { input: 0.0000005, output: 0.0000015 },
    groq: { input: 0.0000001, output: 0.0000001 }
  };

  const rates = pricing[provider] || pricing.openai;
  // Rough estimate: assume 70% input, 30% output tokens
  const estimatedCost = (totalTokens * 0.7 * rates.input) + (totalTokens * 0.3 * rates.output);
  
  return `$${estimatedCost.toFixed(6)}`;
} 