// AI Provider Interface for Multi-Provider Support
export interface GenerationOptions {
  temperature?: number;
  maxTokens?: number;
  topP?: number;
  frequencyPenalty?: number;
  presencePenalty?: number;
  stopSequences?: string[];
  stream?: boolean;
  timeout?: number;
}

export interface ProviderResponse {
  content: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  model: string;
  finishReason: 'stop' | 'length' | 'content_filter' | 'error';
}

export interface StreamChunk {
  content: string;
  delta: string;
  finished: boolean;
  usage?: ProviderResponse['usage'];
}

export interface ProviderConfig {
  apiKey: string;
  apiUrl?: string;
  model: string;
  organization?: string;
  timeout?: number;
  retries?: number;
  rateLimitDelay?: number;
  maxTokens?: number;
}

export interface ProviderCapabilities {
  supportsStreaming: boolean;
  supportsFunctionCalling: boolean;
  supportsImageInput: boolean;
  maxTokens: number;
  contextWindow: number;
  costPerInputToken: number;
  costPerOutputToken: number;
}

export abstract class AIProvider {
  protected config: ProviderConfig;
  public readonly name: string;
  public readonly capabilities: ProviderCapabilities;

  constructor(config: ProviderConfig, name: string, capabilities: ProviderCapabilities) {
    this.config = config;
    this.name = name;
    this.capabilities = capabilities;
  }

  // Core generation method
  abstract generate(prompt: string, options?: GenerationOptions): Promise<ProviderResponse>;

  // Streaming generation method
  abstract stream(prompt: string, options?: GenerationOptions): AsyncIterable<StreamChunk>;

  // Health check
  abstract healthCheck(): Promise<boolean>;

  // Rate limiting and retry logic
  protected async executeWithRetry<T>(
    operation: () => Promise<T>,
    retries: number = this.config.retries || 3
  ): Promise<T> {
    let lastError: Error;
    
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error as Error;
        
        if (attempt === retries) {
          throw lastError;
        }
        
        // Exponential backoff with jitter
        const delay = Math.min(1000 * Math.pow(2, attempt - 1) + Math.random() * 1000, 30000);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
    
    throw lastError!;
  }

  // Token counting (provider-specific implementation)
  abstract countTokens(text: string): number;

  // Cost estimation
  estimateCost(inputTokens: number, outputTokens: number): number {
    return (
      inputTokens * this.capabilities.costPerInputToken +
      outputTokens * this.capabilities.costPerOutputToken
    );
  }

  // Validate configuration
  abstract validateConfig(): Promise<boolean>;

  // Get model information
  getModelInfo(): { name: string; capabilities: ProviderCapabilities } {
    return {
      name: this.config.model,
      capabilities: this.capabilities
    };
  }
}

// Provider-specific error types
export class ProviderError extends Error {
  constructor(
    message: string,
    public provider: string,
    public code?: string,
    public statusCode?: number
  ) {
    super(message);
    this.name = 'ProviderError';
  }
}

export class RateLimitError extends ProviderError {
  constructor(
    provider: string,
    public retryAfter?: number
  ) {
    super(`Rate limit exceeded for provider ${provider}`, provider, 'RATE_LIMIT');
    this.name = 'RateLimitError';
  }
}

export class QuotaExceededError extends ProviderError {
  constructor(provider: string) {
    super(`Quota exceeded for provider ${provider}`, provider, 'QUOTA_EXCEEDED');
    this.name = 'QuotaExceededError';
  }
}

export class ModelNotFoundError extends ProviderError {
  constructor(provider: string, model: string) {
    super(`Model ${model} not found for provider ${provider}`, provider, 'MODEL_NOT_FOUND');
    this.name = 'ModelNotFoundError';
  }
}

// Provider factory interface
export interface ProviderFactory {
  createProvider(type: ProviderType, config: ProviderConfig): AIProvider;
  getSupportedProviders(): ProviderType[];
  getProviderCapabilities(type: ProviderType): ProviderCapabilities;
}

export enum ProviderType {
  CLAUDE = 'claude',
  OPENAI = 'openai',
  GEMINI = 'gemini',
  OPENROUTER = 'openrouter',
  COHERE = 'cohere',
  GROQ = 'groq',
  OLLAMA = 'ollama',
  AZURE_OPENAI = 'azure_openai',
  MISTRAL = 'mistral',
  ANTHROPIC = 'anthropic'
} 