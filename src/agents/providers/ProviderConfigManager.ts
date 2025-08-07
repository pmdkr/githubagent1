import { ProviderType, ProviderConfig } from './AIProvider.interface';
import { AgentProviderFactory } from './ProviderFactory';

/**
 * Utility class for managing AI provider configurations optimized for code analysis
 */
export class ProviderConfigManager {
  private static instance: ProviderConfigManager;
  private factory: AgentProviderFactory;

  private constructor() {
    this.factory = AgentProviderFactory.getInstance();
  }

  static getInstance(): ProviderConfigManager {
    if (!ProviderConfigManager.instance) {
      ProviderConfigManager.instance = new ProviderConfigManager();
    }
    return ProviderConfigManager.instance;
  }

  /**
   * Initialize all available providers from environment variables
   */
  initializeFromEnvironment(): void {
    this.factory.configureFromEnvironment();
  }

  /**
   * Get optimized configuration for different code analysis tasks
   */
  getOptimizedConfig(task: 'code_analysis' | 'test_generation' | 'security_scan' | 'report_generation'): {
    provider: ProviderType;
    config: Partial<ProviderConfig>;
    options: any;
  } {
    switch (task) {
      case 'code_analysis':
        return {
          provider: ProviderType.CLAUDE,
          config: {
            model: 'claude-3.5-haiku', // Latest Claude 3.5 Haiku (2025)
            timeout: 90000, // Increased to 90 seconds for complex files
            retries: 3
          },
          options: {
            temperature: 0.1, // Lower temperature for consistent analysis
            maxTokens: 4096
          }
        };

      case 'test_generation':
        return {
          provider: ProviderType.OPENAI,
          config: {
            model: 'gpt-4.1-mini',
            timeout: 120000, // Increased to 2 minutes for test generation
            retries: 2
          },
          options: {
            temperature: 0.3, // Slightly higher for creative test cases
            maxTokens: 2048
          }
        };

      case 'security_scan':
        return {
          provider: ProviderType.GEMINI,
          config: {
            model: 'gemini-2.5-pro',
            timeout: 120000, // Increased to 2 minutes for thorough security analysis
            retries: 2
          },
          options: {
            temperature: 0.0, // Deterministic for security analysis
            maxTokens: 8192
          }
        };

      case 'report_generation':
        return {
          provider: ProviderType.OPENROUTER,
          config: {
            model: 'anthropic/claude-3.5-haiku', // Latest Claude 3.5 via OpenRouter
            timeout: 150000, // Increased to 2.5 minutes for comprehensive reports
            retries: 2
          },
          options: {
            temperature: 0.4, // Balanced for good prose
            maxTokens: 8192
          }
        };

      default:
        throw new Error(`Unknown task type: ${task}`);
    }
  }

  /**
   * Get fallback provider chain for high availability
   */
  getFallbackChain(primaryTask: string): ProviderType[] {
    const chains = {
      code_analysis: [
        ProviderType.CLAUDE,
        ProviderType.OPENROUTER,
        ProviderType.OPENAI,
        ProviderType.GEMINI
      ],
      test_generation: [
        ProviderType.OPENAI,
        ProviderType.CLAUDE,
        ProviderType.OPENROUTER,
        ProviderType.GROQ
      ],
      security_scan: [
        ProviderType.GEMINI,
        ProviderType.CLAUDE,
        ProviderType.OPENAI,
        ProviderType.OPENROUTER
      ],
      report_generation: [
        ProviderType.CLAUDE,
        ProviderType.OPENROUTER,
        ProviderType.OPENAI,
        ProviderType.GEMINI
      ],
      fast_analysis: [
        ProviderType.GROQ,
        ProviderType.OPENROUTER,
        ProviderType.OPENAI
      ]
    };

    return chains[primaryTask as keyof typeof chains] || chains.code_analysis;
  }

  /**
   * Get cost-optimized provider for budget-conscious usage
   */
  getCostOptimizedProvider(): ProviderType {
    const costRanking = [
      ProviderType.GROQ,       // Most cost-effective
      ProviderType.GEMINI,     // Good value for large context
      ProviderType.OPENROUTER, // Variable pricing, often good deals
      ProviderType.CLAUDE,     // Mid-range pricing
      ProviderType.OPENAI      // Premium pricing
    ];

    // Return the first available provider from cost ranking
    const availableProviders = this.factory.getSupportedProviders();
    for (const provider of costRanking) {
      if (availableProviders.includes(provider)) {
        return provider;
      }
    }

    throw new Error('No cost-optimized providers available');
  }

  /**
   * Get performance-optimized provider for speed
   */
  getPerformanceOptimizedProvider(): ProviderType {
    const speedRanking = [
      ProviderType.GROQ,       // Fastest inference
      ProviderType.OPENROUTER, // Often has fast models
      ProviderType.OPENAI,     // Generally fast
      ProviderType.GEMINI,     // Good performance
      ProviderType.CLAUDE      // Excellent quality, moderate speed
    ];

    const availableProviders = this.factory.getSupportedProviders();
    for (const provider of speedRanking) {
      if (availableProviders.includes(provider)) {
        return provider;
      }
    }

    throw new Error('No performance-optimized providers available');
  }

  /**
   * Get quality-optimized provider for best results
   */
  getQualityOptimizedProvider(): ProviderType {
    const qualityRanking = [
      ProviderType.CLAUDE,     // Best for code analysis
      ProviderType.OPENAI,     // Strong reasoning
      ProviderType.GEMINI,     // Large context, good analysis
      ProviderType.OPENROUTER, // Access to top models
      ProviderType.GROQ       // Good but limited model selection
    ];

    const availableProviders = this.factory.getSupportedProviders();
    for (const provider of qualityRanking) {
      if (availableProviders.includes(provider)) {
        return provider;
      }
    }

    throw new Error('No quality-optimized providers available');
  }

  /**
   * Get provider recommendations based on codebase characteristics
   */
  getProviderForCodebase(characteristics: {
    size: 'small' | 'medium' | 'large' | 'enterprise';
    language: string;
    complexity: 'simple' | 'moderate' | 'complex';
    hasTests: boolean;
    hasDocumentation: boolean;
  }): {
    primary: ProviderType;
    fallback: ProviderType[];
    reasoning: string;
  } {
    // Large codebases benefit from high context windows
    if (characteristics.size === 'large' || characteristics.size === 'enterprise') {
      return {
        primary: ProviderType.GEMINI,
        fallback: [ProviderType.CLAUDE, ProviderType.OPENROUTER],
        reasoning: 'Large codebase requires high context window for comprehensive analysis'
      };
    }

    // Complex codebases benefit from advanced reasoning
    if (characteristics.complexity === 'complex') {
      return {
        primary: ProviderType.CLAUDE,
        fallback: [ProviderType.OPENAI, ProviderType.OPENROUTER],
        reasoning: 'Complex code requires advanced reasoning capabilities'
      };
    }

    // TypeScript/JavaScript benefits from specific model expertise
    if (['typescript', 'javascript', 'react', 'nextjs'].includes(characteristics.language.toLowerCase())) {
      return {
        primary: ProviderType.CLAUDE,
        fallback: [ProviderType.OPENAI, ProviderType.OPENROUTER],
        reasoning: 'Claude excels at TypeScript/JavaScript analysis'
      };
    }

    // Default recommendation for most cases
    return {
      primary: ProviderType.CLAUDE,
      fallback: [ProviderType.OPENROUTER, ProviderType.OPENAI, ProviderType.GEMINI],
      reasoning: 'Claude provides the best balance of quality and capabilities for code analysis'
    };
  }

  /**
   * Validate all configured providers
   */
  async validateAllProviders(): Promise<Map<ProviderType, boolean>> {
    return await this.factory.checkProviderHealth();
  }

  /**
   * Get current usage statistics
   */
  getUsageStatistics(): Map<string, { requests: number; errors: number; avgLatency: number }> {
    return this.factory.getProviderStats();
  }

  /**
   * Get recommended model configurations for code analysis
   */
  getCodeAnalysisConfigurations(): Array<{ type: ProviderType; model: string; useCase: string }> {
    return [
      {
        type: ProviderType.CLAUDE,
        model: 'claude-3.5-haiku',
        useCase: 'Latest Claude 3.5 Haiku - fast and efficient (2025)'
      },
      {
        type: ProviderType.OPENROUTER,
        model: 'anthropic/claude-3.5-haiku',
        useCase: 'Claude 3.5 Haiku via OpenRouter with fallbacks'
      },
      {
        type: ProviderType.OPENAI,
        model: 'gpt-4.1-mini',
        useCase: 'Strong reasoning and function calling'
      },
      {
        type: ProviderType.GEMINI,
        model: 'gemini-2.5-pro',
        useCase: 'Large context for entire codebase analysis'
      },
      {
        type: ProviderType.GROQ,
        model: 'llama3-70b-8192',
        useCase: 'Fast analysis for real-time feedback'
      }
    ];
  }
}

// Export a singleton instance for easy usage
export const providerConfigManager = ProviderConfigManager.getInstance();
