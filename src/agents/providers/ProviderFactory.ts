import { 
  AIProvider, 
  ProviderFactory, 
  ProviderType, 
  ProviderConfig, 
  ProviderCapabilities,
  ProviderError 
} from './AIProvider.interface';
import { ClaudeProvider } from './ClaudeProvider';
import { OpenAIProvider } from './OpenAIProvider';
import { GeminiProvider } from './GeminiProvider';
import { OpenRouterProvider } from './OpenRouterProvider';
import { GroqProvider } from './GroqProvider';

export class AgentProviderFactory implements ProviderFactory {
  private static instance: AgentProviderFactory;
  private providerConfigs: Map<ProviderType, ProviderConfig> = new Map();
  private activeProviders: Map<string, AIProvider> = new Map();

  private constructor() {}

  static getInstance(): AgentProviderFactory {
    if (!AgentProviderFactory.instance) {
      AgentProviderFactory.instance = new AgentProviderFactory();
    }
    return AgentProviderFactory.instance;
  }

  // Configure a provider
  configureProvider(type: ProviderType, config: ProviderConfig): void {
    this.providerConfigs.set(type, config);
  }

  // Create a provider instance
  createProvider(type: ProviderType, config?: ProviderConfig): AIProvider {
    const providerConfig = config || this.providerConfigs.get(type);
    
    if (!providerConfig) {
      throw new ProviderError(`No configuration found for provider: ${type}`, type);
    }

    const providerId = `${type}-${providerConfig.model}`;
    
    // Return existing instance if available
    if (this.activeProviders.has(providerId)) {
      return this.activeProviders.get(providerId)!;
    }

    let provider: AIProvider;

    switch (type) {
      case ProviderType.CLAUDE:
        provider = new ClaudeProvider(providerConfig);
        break;
      
      case ProviderType.OPENAI:
        provider = new OpenAIProvider(providerConfig);
        break;
      
      case ProviderType.GEMINI:
        provider = new GeminiProvider(providerConfig);
        break;

      case ProviderType.OPENROUTER:
        provider = new OpenRouterProvider(providerConfig);
        break;

      case ProviderType.GROQ:
        provider = new GroqProvider(providerConfig);
        break;
      
      default:
        throw new ProviderError(`Unsupported provider type: ${type}`, type);
    }

    // Validate and cache the provider
    provider.validateConfig().then(() => {
      this.activeProviders.set(providerId, provider);
    }).catch((error) => {
      console.error(`Failed to validate provider ${type}:`, error);
    });

    return provider;
  }

  // Get all supported provider types
  getSupportedProviders(): ProviderType[] {
    return [
      ProviderType.CLAUDE,
      ProviderType.OPENAI,
      ProviderType.GEMINI,
      ProviderType.OPENROUTER,
      ProviderType.GROQ
    ];
  }

  // Get provider capabilities
  getProviderCapabilities(type: ProviderType): ProviderCapabilities {
    switch (type) {
      case ProviderType.CLAUDE:
        return {
          supportsStreaming: true,
          supportsFunctionCalling: false,
          supportsImageInput: true,
          maxTokens: 8192,
          contextWindow: 200000,
          costPerInputToken: 0.000003,
          costPerOutputToken: 0.000015
        };
      
      case ProviderType.OPENAI:
        return {
          supportsStreaming: true,
          supportsFunctionCalling: true,
          supportsImageInput: true,
          maxTokens: 4096,
          contextWindow: 128000,
          costPerInputToken: 0.00001,
          costPerOutputToken: 0.00003
        };
      
      case ProviderType.GEMINI:
        return {
          supportsStreaming: true,
          supportsFunctionCalling: true,
          supportsImageInput: true,
          maxTokens: 8192,
          contextWindow: 2000000, // Gemini 1.5 Pro has 2M context
          costPerInputToken: 0.000001,
          costPerOutputToken: 0.000002
        };

      case ProviderType.OPENROUTER:
        return {
          supportsStreaming: true,
          supportsFunctionCalling: false, // Varies by model
          supportsImageInput: false, // Varies by model
          maxTokens: 4096, // Varies by model
          contextWindow: 32768, // Varies by model
          costPerInputToken: 0.000002, // Average estimate
          costPerOutputToken: 0.000006
        };

      case ProviderType.GROQ:
        return {
          supportsStreaming: true,
          supportsFunctionCalling: false,
          supportsImageInput: false,
          maxTokens: 8192, // Varies by model
          contextWindow: 32768, // Mixtral has largest context
          costPerInputToken: 0.0000001, // Very cost-effective
          costPerOutputToken: 0.0000001
        };
      
      default:
        throw new ProviderError(`Unknown provider type: ${type}`, type);
    }
  }

  // Health check for all configured providers
  async checkProviderHealth(): Promise<Map<ProviderType, boolean>> {
    const results = new Map<ProviderType, boolean>();
    
    for (const [type] of this.providerConfigs) {
      try {
        const provider = this.createProvider(type);
        const isHealthy = await provider.healthCheck();
        results.set(type, isHealthy);
      } catch (error) {
        console.error(`Health check failed for ${type}:`, error);
        results.set(type, false);
      }
    }
    
    return results;
  }

  // Get the best available provider based on criteria
  getBestProvider(criteria: {
    requiresStreaming?: boolean;
    requiresFunctionCalling?: boolean;
    maxCost?: number;
    preferredProviders?: ProviderType[];
  }): ProviderType | null {
    const available = this.getSupportedProviders().filter(type => {
      const config = this.providerConfigs.get(type);
      if (!config) return false;
      
      const capabilities = this.getProviderCapabilities(type);
      
      if (criteria.requiresStreaming && !capabilities.supportsStreaming) return false;
      if (criteria.requiresFunctionCalling && !capabilities.supportsFunctionCalling) return false;
      if (criteria.maxCost && capabilities.costPerOutputToken > criteria.maxCost) return false;
      
      return true;
    });

    if (available.length === 0) return null;

    // Prefer providers in the preferred list
    if (criteria.preferredProviders) {
      for (const preferred of criteria.preferredProviders) {
        if (available.includes(preferred)) {
          return preferred;
        }
      }
    }

    // Default: return the cheapest provider
    return available.reduce((best, current) => {
      const bestCaps = this.getProviderCapabilities(best);
      const currentCaps = this.getProviderCapabilities(current);
      
      return currentCaps.costPerOutputToken < bestCaps.costPerOutputToken ? current : best;
    });
  }

  // Multi-provider request with automatic fallback
  async executeWithFallback<T>(
    operation: (provider: AIProvider) => Promise<T>,
    fallbackOrder?: ProviderType[]
  ): Promise<T> {
    const providers = fallbackOrder || this.getSupportedProviders();
    let lastError: Error | null = null;

    for (const providerType of providers) {
      try {
        const config = this.providerConfigs.get(providerType);
        if (!config) continue;

        const provider = this.createProvider(providerType);
        return await operation(provider);
      } catch (error) {
        lastError = error as Error;
        console.warn(`Provider ${providerType} failed, trying next:`, error);
        continue;
      }
    }

    throw new ProviderError(
      `All providers failed. Last error: ${lastError?.message || 'Unknown error'}`,
      'fallback'
    );
  }

  // Configure multiple providers from environment
  configureFromEnvironment(): { configured: string[], failed: string[], missing: string[] } {
    const envConfigs = [
      {
        type: ProviderType.CLAUDE,
        envKey: 'ANTHROPIC_API_KEY',
        defaultModel: 'claude-3.5-haiku' // Latest Claude 3.5 Haiku (2025)
      },
      {
        type: ProviderType.OPENAI,
        envKey: 'OPENAI_API_KEY',
        defaultModel: 'gpt-4o-mini' // Latest GPT-4o mini for speed (2025)
      },
      {
        type: ProviderType.GEMINI,
        envKey: 'GOOGLE_API_KEY',
        defaultModel: 'gemini-2.0-flash' // Latest Gemini 2.0 Flash (2025)
      },
      {
        type: ProviderType.OPENROUTER,
        envKey: 'OPENROUTER_API_KEY',
        defaultModel: 'anthropic/claude-3.5-haiku' // Latest Claude 3.5 via OpenRouter
      },
      {
        type: ProviderType.GROQ,
        envKey: 'GROQ_API_KEY',
        defaultModel: 'llama3.3-70b-versatile' // Latest Llama 3.3 on Groq (2025)
      }
    ];

    const results = {
      configured: [] as string[],
      failed: [] as string[],
      missing: [] as string[]
    };

    for (const config of envConfigs) {
      const apiKey = process.env[config.envKey];
      
      if (!apiKey) {
        results.missing.push(config.type);
        console.warn(`⚠️  ${config.type} API key not found in environment variable ${config.envKey}`);
        continue;
      }

      if (apiKey.startsWith('your-') || apiKey === 'your-anthropic-api-key' || 
          apiKey === 'your-openai-api-key' || apiKey === 'your-google-api-key' ||
          apiKey === 'your-openrouter-api-key' || apiKey === 'your-groq-api-key') {
        results.missing.push(config.type);
        console.warn(`⚠️  ${config.type} API key is a placeholder. Please set a real API key in ${config.envKey}`);
        continue;
      }

      try {
        this.configureProvider(config.type, {
          apiKey,
          model: config.defaultModel,
          timeout: 30000,
          retries: 3
        });
        results.configured.push(config.type);
        console.log(`✅ ${config.type} provider configured successfully`);
      } catch (error) {
        results.failed.push(config.type);
        console.error(`❌ Failed to configure ${config.type} provider:`, error);
      }
    }

    console.log(`🤖 Provider initialization summary:`, {
      configured: results.configured.length,
      missing: results.missing.length,
      failed: results.failed.length
    });

    return results;
  }

  // Get provider usage statistics
  getProviderStats(): Map<string, { requests: number; errors: number; avgLatency: number }> {
    // This would be implemented with actual metrics collection
    return new Map();
  }

  // Clean up inactive providers
  cleanup(): void {
    this.activeProviders.clear();
  }

  // Get the best provider for code analysis specifically
  getBestCodeAnalysisProvider(): ProviderType | null {
    const codeAnalysisPreferences = [
      ProviderType.CLAUDE, // Excellent for code analysis
      ProviderType.OPENROUTER, // Access to multiple models including Claude
      ProviderType.OPENAI, // Strong reasoning capabilities
      ProviderType.GEMINI, // Large context window for big codebases
      ProviderType.GROQ // Fast inference for quick analysis
    ];

    return this.getBestProvider({
      preferredProviders: codeAnalysisPreferences,
      requiresStreaming: true,
      maxCost: 0.0001 // Reasonable cost threshold
    });
  }

  // Get recommended model configurations for code analysis
  getCodeAnalysisConfigurations(): Array<{ type: ProviderType; model: string; useCase: string }> {
    return [
      {
        type: ProviderType.OPENAI,
        model: 'gpt-4o-mini',
        useCase: 'Ultra-fast instant analysis with GPT-4 level capabilities (2025)'
      },
      {
        type: ProviderType.OPENAI,
        model: 'gpt-4o',
        useCase: 'Balanced speed and accuracy for comprehensive analysis (2025)'
      },
      {
        type: ProviderType.OPENAI,
        model: 'gpt-4.1',
        useCase: 'Advanced reasoning for complex code review and security (2025)'
      },
      {
        type: ProviderType.OPENAI,
        model: 'o4-mini',
        useCase: 'Advanced reasoning model for security and architectural analysis (2025)'
      },
      {
        type: ProviderType.CLAUDE,
        model: 'claude-3.5-haiku',
        useCase: 'Fast and efficient code analysis with safety focus (2025)'
      },
      {
        type: ProviderType.CLAUDE,
        model: 'claude-3.5-sonnet',
        useCase: 'Detailed code analysis and security scanning (2025)'
      },
      {
        type: ProviderType.GEMINI,
        model: 'gemini-2.0-flash',
        useCase: 'Ultra-fast analysis with massive context for large repositories (2025)'
      },
      {
        type: ProviderType.GROQ,
        model: 'llama3.3-70b-versatile',
        useCase: 'Real-time analysis with sub-second response times (2025)'
      }
    ];
  }
} 