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

interface OpenRouterMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface OpenRouterCompletionRequest {
  model: string;
  messages: OpenRouterMessage[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
  stop?: string[];
  stream?: boolean;
  provider?: {
    order?: string[];
    allow_fallbacks?: boolean;
  };
  route?: 'fallback';
}

interface OpenRouterCompletionResponse {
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
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

interface OpenRouterModel {
  id: string;
  name: string;
  description?: string;
  context_length: number;
  pricing: {
    prompt: string;
    completion: string;
  };
  top_provider: {
    max_completion_tokens?: number;
  };
}

export class OpenRouterProvider extends AIProvider {
  private baseUrl: string;
  private siteName: string;
  private siteUrl: string;

  constructor(config: ProviderConfig & { siteName?: string; siteUrl?: string }) {
    // OpenRouter pricing and capabilities vary by model
    // These are default values - actual values depend on the selected model
    const capabilities: ProviderCapabilities = {
      supportsStreaming: true,
      supportsFunctionCalling: false, // Depends on the underlying model
      supportsImageInput: false, // Depends on the underlying model
      maxTokens: 4096, // Will be updated based on model
      contextWindow: 32768, // Will be updated based on model
      costPerInputToken: 0.000002, // Average estimate
      costPerOutputToken: 0.000006 // Average estimate
    };

    super(config, 'OpenRouter', capabilities);
    this.baseUrl = config.apiUrl || 'https://openrouter.ai/api/v1';
    this.siteName = config.siteName || 'GitHub AI Agent';
    this.siteUrl = config.siteUrl || 'https://github.com/ai-agent';
  }

  async generate(prompt: string, options: GenerationOptions = {}): Promise<ProviderResponse> {
    return this.executeWithRetry(async () => {
      const messages: OpenRouterMessage[] = [
        { role: 'user', content: prompt }
      ];

      const request: OpenRouterCompletionRequest = {
        model: this.config.model,
        messages,
        temperature: options.temperature ?? 0.7,
        max_tokens: Math.min(options.maxTokens ?? 2048, this.capabilities.maxTokens),
        top_p: options.topP,
        frequency_penalty: options.frequencyPenalty,
        presence_penalty: options.presencePenalty,
        stop: options.stopSequences,
        stream: false,
        provider: {
          allow_fallbacks: true
        }
      };

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': this.siteUrl,
          'X-Title': this.siteName
        },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(options.timeout || this.config.timeout || 60000) // OpenRouter can be slower
      });

      if (!response.ok) {
        await this.handleError(response);
      }

      const data: OpenRouterCompletionResponse = await response.json();
      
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
    const messages: OpenRouterMessage[] = [
      { role: 'user', content: prompt }
    ];

    const request: OpenRouterCompletionRequest = {
      model: this.config.model,
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: Math.min(options.maxTokens ?? 2048, this.capabilities.maxTokens),
      top_p: options.topP,
      frequency_penalty: options.frequencyPenalty,
      presence_penalty: options.presencePenalty,
      stop: options.stopSequences,
      stream: true,
      provider: {
        allow_fallbacks: true
      }
    };

    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': this.siteUrl,
        'X-Title': this.siteName
      },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(options.timeout || this.config.timeout || 60000)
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
          'Authorization': `Bearer ${this.config.apiKey}`,
          'HTTP-Referer': this.siteUrl,
          'X-Title': this.siteName
        },
        signal: AbortSignal.timeout(5000)
      });

      return response.ok;
    } catch (error) {
      console.error('OpenRouter health check failed:', error);
      return false;
    }
  }

  async getAvailableModels(): Promise<OpenRouterModel[]> {
    try {
      const response = await fetch(`${this.baseUrl}/models`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'HTTP-Referer': this.siteUrl,
          'X-Title': this.siteName
        },
        signal: AbortSignal.timeout(10000)
      });

      if (!response.ok) {
        throw new ProviderError('Failed to fetch models', this.name);
      }

      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Failed to get OpenRouter models:', error);
      return [];
    }
  }

  async updateCapabilitiesFromModel(): Promise<void> {
    try {
      const models = await this.getAvailableModels();
      const currentModel = models.find(m => m.id === this.config.model);
      
      if (currentModel) {
        // Update capabilities based on the actual model
        this.capabilities.contextWindow = currentModel.context_length;
        this.capabilities.maxTokens = currentModel.top_provider.max_completion_tokens || 4096;
        this.capabilities.costPerInputToken = parseFloat(currentModel.pricing.prompt);
        this.capabilities.costPerOutputToken = parseFloat(currentModel.pricing.completion);
        
        // Determine capabilities based on model name
        const modelName = currentModel.id.toLowerCase();
        this.capabilities.supportsImageInput = modelName.includes('vision') || 
                                              modelName.includes('gpt-4') ||
                                              modelName.includes('claude-3');
        this.capabilities.supportsFunctionCalling = modelName.includes('gpt-4') ||
                                                   modelName.includes('gpt-3.5') ||
                                                   modelName.includes('claude');
      }
    } catch (error) {
      console.warn('Could not update capabilities from model:', error);
    }
  }

  countTokens(text: string): number {
    // Rough approximation - varies by model
    return Math.ceil(text.length / 4);
  }

  async validateConfig(): Promise<boolean> {
    if (!this.config.apiKey) {
      throw new ProviderError('OpenRouter API key is required', this.name);
    }

    if (!this.config.model) {
      throw new ProviderError('Model is required', this.name);
    }

    const isHealthy = await this.healthCheck();
    
    if (isHealthy) {
      // Update capabilities based on the selected model
      await this.updateCapabilitiesFromModel();
    }

    return isHealthy;
  }

  // Get recommended models for code analysis
  static getCodeAnalysisModels(): string[] {
    return [
      'anthropic/claude-3.5-haiku', // Latest Claude 3.5 Haiku (2025)
      'anthropic/claude-3.5-sonnet', // Excellent for code analysis  
      'openai/gpt-4.1-mini', // Latest GPT-4.1 mini (2025)
      'openai/gpt-4.1', // Latest GPT-4.1 full model
      'google/gemini-pro-1.5', // Large context window
      'meta-llama/llama-3.1-8b-instruct', // Open source option
      'mistralai/mistral-large', // Good balance of speed and quality
      'cohere/command-r-plus' // Good for technical tasks
    ];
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
      case 401:
        throw new ProviderError(`Authentication failed: ${message}`, this.name, 'AUTH_ERROR', 401);
      case 402:
        throw new QuotaExceededError(this.name);
      case 429:
        const retryAfter = response.headers.get('retry-after');
        throw new RateLimitError(this.name, retryAfter ? parseInt(retryAfter) : undefined);
      case 400:
        throw new ProviderError(`Bad request: ${message}`, this.name, 'BAD_REQUEST', 400);
      case 404:
        throw new ProviderError(`Model not found: ${message}`, this.name, 'MODEL_NOT_FOUND', 404);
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
