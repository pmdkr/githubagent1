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

interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface OpenAICompletionRequest {
  model: string;
  messages: OpenAIMessage[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
  stop?: string[];
  stream?: boolean;
}

interface OpenAICompletionResponse {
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

export class OpenAIProvider extends AIProvider {
  private baseUrl: string;

  constructor(config: ProviderConfig) {
    const capabilities: ProviderCapabilities = {
      supportsStreaming: true,
      supportsFunctionCalling: true,
      supportsImageInput: true,
      maxTokens: config.model.includes('gpt-4') ? 8192 : 4096,
      contextWindow: config.model.includes('gpt-4') ? 128000 : 16385,
      costPerInputToken: config.model.includes('gpt-4') ? 0.00003 : 0.0000015,
      costPerOutputToken: config.model.includes('gpt-4') ? 0.00006 : 0.000002
    };

    super(config, 'OpenAI', capabilities);
    this.baseUrl = config.apiUrl || 'https://api.openai.com/v1';
  }

  async generate(prompt: string, options: GenerationOptions = {}): Promise<ProviderResponse> {
    return this.executeWithRetry(async () => {
      const messages: OpenAIMessage[] = [
        { role: 'user', content: prompt }
      ];

      const request: OpenAICompletionRequest = {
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
          'Content-Type': 'application/json',
          ...(this.config.organization && { 'OpenAI-Organization': this.config.organization })
        },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(options.timeout || this.config.timeout || 30000)
      });

      if (!response.ok) {
        await this.handleError(response);
      }

      const data: OpenAICompletionResponse = await response.json();
      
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
    const messages: OpenAIMessage[] = [
      { role: 'user', content: prompt }
    ];

    const request: OpenAICompletionRequest = {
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
        'Content-Type': 'application/json',
        ...(this.config.organization && { 'OpenAI-Organization': this.config.organization })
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
          'Authorization': `Bearer ${this.config.apiKey}`,
          ...(this.config.organization && { 'OpenAI-Organization': this.config.organization })
        },
        signal: AbortSignal.timeout(5000)
      });

      return response.ok;
    } catch (error) {
      console.error('OpenAI health check failed:', error);
      return false;
    }
  }

  countTokens(text: string): number {
    // Rough approximation: 1 token ≈ 4 characters for English text
    // For production, use tiktoken library for accurate counting
    return Math.ceil(text.length / 4);
  }

  async validateConfig(): Promise<boolean> {
    if (!this.config.apiKey) {
      throw new ProviderError('OpenAI API key is required', this.name);
    }

    if (!this.config.model) {
      throw new ProviderError('Model is required', this.name);
    }

    return this.healthCheck();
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
      case 429:
        const retryAfter = response.headers.get('retry-after');
        throw new RateLimitError(this.name, retryAfter ? parseInt(retryAfter) : undefined);
      case 402:
        throw new QuotaExceededError(this.name);
      case 400:
        throw new ProviderError(`Bad request: ${message}`, this.name, 'BAD_REQUEST', 400);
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
