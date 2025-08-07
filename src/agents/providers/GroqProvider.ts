import { 
  AIProvider, 
  ProviderConfig, 
  ProviderResponse, 
  GenerationOptions, 
  StreamChunk, 
  ProviderError,
  RateLimitError,
  QuotaExceededError,
  ProviderCapabilities 
} from './AIProvider.interface';

interface GroqMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface GroqCompletionRequest {
  model: string;
  messages: GroqMessage[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
  stop?: string[];
  stream?: boolean;
}

interface GroqCompletionResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
    logprobs?: any;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
    prompt_time?: number;
    completion_time?: number;
    total_time?: number;
  };
  system_fingerprint?: string;
  x_groq?: {
    id: string;
  };
}

export class GroqProvider extends AIProvider {
  private baseUrl: string;

  constructor(config: ProviderConfig) {
    const capabilities: ProviderCapabilities = {
      supportsStreaming: true,
      supportsFunctionCalling: false,
      supportsImageInput: false,
      maxTokens: GroqProvider.getMaxTokensForModel(config.model),
      contextWindow: GroqProvider.getContextWindowForModel(config.model),
      costPerInputToken: 0.0000001, // Groq is very cost-effective
      costPerOutputToken: 0.0000001
    };

    super(config, 'Groq', capabilities);
    this.baseUrl = config.apiUrl || 'https://api.groq.com/openai/v1';
  }

  private static getMaxTokensForModel(model: string): number {
    // Groq model-specific max tokens
    const modelLimits: Record<string, number> = {
      'llama3-8b-8192': 8192,
      'llama3-70b-8192': 8192,
      'mixtral-8x7b-32768': 32768,
      'gemma-7b-it': 8192,
      'gemma2-9b-it': 8192
    };
    
    return modelLimits[model] || 8192;
  }

  private static getContextWindowForModel(model: string): number {
    // Groq model-specific context windows
    const contextLimits: Record<string, number> = {
      'llama3-8b-8192': 8192,
      'llama3-70b-8192': 8192,
      'mixtral-8x7b-32768': 32768,
      'gemma-7b-it': 8192,
      'gemma2-9b-it': 8192
    };
    
    return contextLimits[model] || 8192;
  }

  async generate(prompt: string, options: GenerationOptions = {}): Promise<ProviderResponse> {
    return this.executeWithRetry(async () => {
      const messages: GroqMessage[] = [
        { role: 'user', content: prompt }
      ];

      const request: GroqCompletionRequest = {
        model: this.config.model,
        messages,
        temperature: options.temperature ?? 0.7,
        max_tokens: Math.min(options.maxTokens ?? 2048, this.capabilities.maxTokens),
        top_p: options.topP,
        frequency_penalty: options.frequencyPenalty,
        presence_penalty: options.presencePenalty,
        stop: options.stopSequences,
        stream: false
      };

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(options.timeout || this.config.timeout || 30000)
      });

      if (!response.ok) {
        await this.handleError(response);
      }

      const data: GroqCompletionResponse = await response.json();
      
      if (!data.choices || data.choices.length === 0) {
        throw new ProviderError('No response choices returned', this.name);
      }

      const choice = data.choices[0];
      
      return {
        content: choice.message.content,
        usage: {
          promptTokens: data.usage.prompt_tokens,
          completionTokens: data.usage.completion_tokens,
          totalTokens: data.usage.total_tokens
        },
        model: data.model,
        finishReason: this.mapFinishReason(choice.finish_reason)
      };
    });
  }

  async *stream(prompt: string, options: GenerationOptions = {}): AsyncIterable<StreamChunk> {
    const messages: GroqMessage[] = [
      { role: 'user', content: prompt }
    ];

    const request: GroqCompletionRequest = {
      model: this.config.model,
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: Math.min(options.maxTokens ?? 2048, this.capabilities.maxTokens),
      top_p: options.topP,
      frequency_penalty: options.frequencyPenalty,
      presence_penalty: options.presencePenalty,
      stop: options.stopSequences,
      stream: true
    };

    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(options.timeout || this.config.timeout || 30000)
    });

    if (!response.ok) {
      await this.handleError(response);
    }

    if (!response.body) {
      throw new ProviderError('No response body for streaming', this.name);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let content = '';

    try {
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n').filter(line => line.trim() !== '');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            
            if (data === '[DONE]') {
              yield {
                content,
                delta: '',
                finished: true
              };
              return;
            }

            try {
              const parsed = JSON.parse(data);
              const delta = parsed.choices?.[0]?.delta?.content || '';
              content += delta;

              yield {
                content,
                delta,
                finished: false
              };
            } catch (error) {
              // Skip invalid JSON lines
              continue;
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }
  }

  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/models`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`
        },
        signal: AbortSignal.timeout(5000)
      });

      if (response.ok) {
        const data = await response.json();
        return data.data && Array.isArray(data.data);
      }

      return false;
    } catch (error) {
      console.error('Groq health check failed:', error);
      return false;
    }
  }

  countTokens(text: string): number {
    // Rough approximation for Groq models (similar to other LLMs)
    return Math.ceil(text.length / 4);
  }

  async validateConfig(): Promise<boolean> {
    if (!this.config.apiKey) {
      throw new ProviderError('Groq API key is required', this.name);
    }

    if (!this.config.model) {
      throw new ProviderError('Model is required', this.name);
    }

    // Validate that the model is supported
    const supportedModels = this.getSupportedModels();
    if (!supportedModels.includes(this.config.model)) {
      throw new ProviderError(
        `Unsupported model: ${this.config.model}. Supported models: ${supportedModels.join(', ')}`,
        this.name,
        'UNSUPPORTED_MODEL'
      );
    }

    return this.healthCheck();
  }

  getSupportedModels(): string[] {
    return [
      'llama3-8b-8192',
      'llama3-70b-8192',
      'mixtral-8x7b-32768',
      'gemma-7b-it',
      'gemma2-9b-it'
    ];
  }

  // Get recommended models for different use cases
  static getRecommendedModels() {
    return {
      speed: 'llama3-8b-8192', // Fastest inference
      quality: 'llama3-70b-8192', // Best quality
      context: 'mixtral-8x7b-32768', // Largest context window
      balanced: 'gemma2-9b-it' // Good balance of speed and quality
    };
  }

  private async handleError(response: Response): Promise<never> {
    let errorData;
    try {
      errorData = await response.json();
    } catch {
      errorData = { error: { message: 'Unknown error' } };
    }

    const message = errorData.error?.message || `HTTP ${response.status}`;

    switch (response.status) {
      case 400:
        throw new ProviderError(`Bad request: ${message}`, this.name, 'BAD_REQUEST', 400);
      case 401:
        throw new ProviderError(`Authentication failed: ${message}`, this.name, 'AUTH_ERROR', 401);
      case 429:
        const retryAfter = response.headers.get('retry-after');
        throw new RateLimitError(this.name, retryAfter ? parseInt(retryAfter) : undefined);
      case 402:
        throw new QuotaExceededError(this.name);
      case 404:
        throw new ProviderError(`Model not found: ${message}`, this.name, 'MODEL_NOT_FOUND', 404);
      case 422:
        throw new ProviderError(`Validation error: ${message}`, this.name, 'VALIDATION_ERROR', 422);
      case 500:
      case 502:
      case 503:
      case 504:
        throw new ProviderError(`Server error: ${message}`, this.name, 'SERVER_ERROR', response.status);
      default:
        throw new ProviderError(`Request failed: ${message}`, this.name, 'REQUEST_FAILED', response.status);
    }
  }

  private mapFinishReason(reason: string): ProviderResponse['finishReason'] {
    switch (reason) {
      case 'stop':
        return 'stop';
      case 'length':
        return 'length';
      case 'content_filter':
        return 'content_filter';
      default:
        return 'error';
    }
  }
}
