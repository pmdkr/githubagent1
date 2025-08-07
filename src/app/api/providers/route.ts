import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { AgentProviderFactory } from '@/agents/providers/ProviderFactory';
import { ProviderType } from '@/agents/providers/AIProvider.interface';
import { providerConfigManager } from '@/agents/providers/ProviderConfigManager';

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    const factory = AgentProviderFactory.getInstance();

    switch (action) {
      case 'list':
        // List all supported providers with their capabilities
        const providers = factory.getSupportedProviders();
        const providersWithCapabilities = providers.map(type => {
          const capabilities = factory.getProviderCapabilities(type);
          
          // Convert capabilities object to string array
          const capabilityStrings: string[] = [];
          if (capabilities.supportsStreaming) capabilityStrings.push('Streaming');
          if (capabilities.supportsFunctionCalling) capabilityStrings.push('Function Calling');
          if (capabilities.supportsImageInput) capabilityStrings.push('Image Input');
          capabilityStrings.push(`${capabilities.maxTokens.toLocaleString()} max tokens`);
          capabilityStrings.push(`${(capabilities.contextWindow / 1000).toFixed(0)}K context`);
          
          return {
            id: type, // Use id instead of type for compatibility
            type,
            name: getProviderDisplayName(type),
            description: getProviderDescription(type),
            capabilities: capabilityStrings,
            configured: !!process.env[getEnvKeyForProvider(type)]
          };
        });

        return NextResponse.json({
          providers: providersWithCapabilities,
          recommendations: providerConfigManager.getCodeAnalysisConfigurations()
        });

      case 'health':
        // Check health of all configured providers
        factory.configureFromEnvironment();
        const healthResults = await factory.checkProviderHealth();
        
        const healthStatus = Array.from(healthResults.entries()).map(([type, healthy]) => ({
          provider: type,
          healthy,
          configured: !!process.env[getEnvKeyForProvider(type)]
        }));

        return NextResponse.json({ 
          health: healthStatus,
          timestamp: new Date().toISOString()
        });

      case 'recommendations':
        // Get provider recommendations for different use cases
        const codebaseType = searchParams.get('codebase') || 'medium';
        const language = searchParams.get('language') || 'typescript';
        const complexity = searchParams.get('complexity') || 'moderate';

        const recommendation = providerConfigManager.getProviderForCodebase({
          size: codebaseType as any,
          language,
          complexity: complexity as any,
          hasTests: true,
          hasDocumentation: true
        });

        return NextResponse.json({
          recommendation,
          alternatives: {
            cost_optimized: providerConfigManager.getCostOptimizedProvider(),
            performance_optimized: providerConfigManager.getPerformanceOptimizedProvider(),
            quality_optimized: providerConfigManager.getQualityOptimizedProvider()
          },
          fallback_chains: {
            code_analysis: providerConfigManager.getFallbackChain('code_analysis'),
            test_generation: providerConfigManager.getFallbackChain('test_generation'),
            security_scan: providerConfigManager.getFallbackChain('security_scan'),
            report_generation: providerConfigManager.getFallbackChain('report_generation')
          }
        });

      default:
        return NextResponse.json(
          { error: 'Invalid action. Use: list, health, or recommendations' },
          { status: 400 }
        );
    }

  } catch (error) {
    console.error('Providers API error:', error);
    return NextResponse.json(
      { error: 'Failed to process providers request' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { action, provider, prompt, config } = body;

    if (action === 'test') {
      // Test a specific provider
      if (!provider || !prompt) {
        return NextResponse.json(
          { error: 'Provider and prompt are required for testing' },
          { status: 400 }
        );
      }

      const factory = AgentProviderFactory.getInstance();
      factory.configureFromEnvironment();

      try {
        const providerInstance = factory.createProvider(provider as ProviderType, config);
        
        const startTime = Date.now();
        const result = await providerInstance.generate(prompt, {
          temperature: 0.3,
          maxTokens: 500
        });
        const endTime = Date.now();

        const cost = providerInstance.estimateCost(
          result.usage.promptTokens,
          result.usage.completionTokens
        );

        return NextResponse.json({
          success: true,
          provider,
          result: {
            content: result.content,
            usage: result.usage,
            model: result.model,
            finishReason: result.finishReason,
            latency: endTime - startTime,
            estimatedCost: cost
          }
        });

      } catch (error: any) {
        return NextResponse.json({
          success: false,
          provider,
          error: {
            message: error.message,
            type: error.constructor.name,
            code: error.code
          }
        });
      }
    }

    if (action === 'compare') {
      // Compare multiple providers with the same prompt
      const { providers, prompt: testPrompt } = body;
      
      if (!providers || !Array.isArray(providers) || !testPrompt) {
        return NextResponse.json(
          { error: 'Providers array and prompt are required for comparison' },
          { status: 400 }
        );
      }

      const factory = AgentProviderFactory.getInstance();
      factory.configureFromEnvironment();

      const results = await Promise.allSettled(
        providers.map(async (providerType: ProviderType) => {
          const startTime = Date.now();
          const providerInstance = factory.createProvider(providerType);
          
          const result = await providerInstance.generate(testPrompt, {
            temperature: 0.3,
            maxTokens: 500
          });
          
          const endTime = Date.now();
          const cost = providerInstance.estimateCost(
            result.usage.promptTokens,
            result.usage.completionTokens
          );

          return {
            provider: providerType,
            success: true,
            result: {
              content: result.content,
              usage: result.usage,
              model: result.model,
              latency: endTime - startTime,
              estimatedCost: cost
            }
          };
        })
      );

      const comparison = results.map((result, index) => {
        if (result.status === 'fulfilled') {
          return result.value;
        } else {
          return {
            provider: providers[index],
            success: false,
            error: result.reason.message
          };
        }
      });

      return NextResponse.json({
        comparison,
        summary: {
          total: providers.length,
          successful: comparison.filter(r => r.success).length,
          failed: comparison.filter(r => !r.success).length
        }
      });
    }

    return NextResponse.json(
      { error: 'Invalid action. Use: test or compare' },
      { status: 400 }
    );

  } catch (error) {
    console.error('Providers test API error:', error);
    return NextResponse.json(
      { error: 'Failed to process test request' },
      { status: 500 }
    );
  }
}

function getEnvKeyForProvider(type: ProviderType): string {
  const envKeys = {
    [ProviderType.CLAUDE]: 'ANTHROPIC_API_KEY',
    [ProviderType.OPENAI]: 'OPENAI_API_KEY',
    [ProviderType.GEMINI]: 'GOOGLE_API_KEY',
    [ProviderType.OPENROUTER]: 'OPENROUTER_API_KEY',
    [ProviderType.GROQ]: 'GROQ_API_KEY',
    [ProviderType.COHERE]: 'COHERE_API_KEY',
    [ProviderType.OLLAMA]: 'OLLAMA_API_URL',
    [ProviderType.AZURE_OPENAI]: 'AZURE_OPENAI_API_KEY',
    [ProviderType.MISTRAL]: 'MISTRAL_API_KEY',
    [ProviderType.ANTHROPIC]: 'ANTHROPIC_API_KEY'
  };

  return envKeys[type] || `${type.toUpperCase()}_API_KEY`;
}

function getProviderDisplayName(type: ProviderType): string {
  switch (type) {
    case ProviderType.OPENAI:
      return 'OpenAI GPT';
    case ProviderType.CLAUDE:
      return 'Anthropic Claude';
    case ProviderType.GEMINI:
      return 'Google Gemini';
    case ProviderType.OPENROUTER:
      return 'OpenRouter';
    case ProviderType.GROQ:
      return 'Groq';
    default:
      return type.charAt(0).toUpperCase() + type.slice(1);
  }
}

function getProviderDescription(type: ProviderType): string {
  switch (type) {
    case ProviderType.OPENAI:
      return 'Advanced reasoning and code analysis with GPT-4 models. Best for complex analysis tasks.';
    case ProviderType.CLAUDE:
      return 'Large context window and excellent code understanding. Ideal for analyzing large codebases.';
    case ProviderType.GEMINI:
      return 'Fast and cost-effective with multimodal capabilities. Good for general purpose analysis.';
    case ProviderType.OPENROUTER:
      return 'Access to multiple AI models through a single API. Flexible model selection.';
    case ProviderType.GROQ:
      return 'Ultra-fast inference with open-source models. Optimized for speed and cost efficiency.';
    default:
      return 'AI provider for code analysis and testing.';
  }
}
