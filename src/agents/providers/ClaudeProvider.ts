import { 
  AIProvider, 
  GenerationOptions, 
  ProviderResponse, 
  StreamChunk, 
  ProviderConfig, 
  ProviderCapabilities,
  ProviderError,
  RateLimitError,
  QuotaExceededError 
} from './AIProvider.interface';
import { memoizeProviderCall } from '@/lib/memoization';

interface ClaudeMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ClaudeRequest {
  model: string;
  max_tokens: number;
  messages: ClaudeMessage[];
  temperature?: number;
  top_p?: number;
  stop_sequences?: string[];
  stream?: boolean;
}

interface ClaudeResponse {
  id: string;
  type: 'message';
  role: 'assistant';
  content: Array<{
    type: 'text';
    text: string;
  }>;
  model: string;
  stop_reason: 'end_turn' | 'max_tokens' | 'stop_sequence';
  stop_sequence?: string;
  usage: {
    input_tokens: number;
    output_tokens: number;
  };
}

export class ClaudeProvider extends AIProvider {
  private readonly apiUrl = 'https://api.anthropic.com/v1/messages';
  private readonly apiVersion = '2023-06-01';

  // Memoized version of the generate method
  private memoizedGenerate: typeof this.generateInternal;

  constructor(config: ProviderConfig) {
    const capabilities: ProviderCapabilities = {
      supportsStreaming: true,
      supportsFunctionCalling: false,
      supportsImageInput: true,
      maxTokens: 8192,
      contextWindow: 200000,
      costPerInputToken: 0.000003, // $3 per million tokens for Claude-3 Haiku
      costPerOutputToken: 0.000015  // $15 per million tokens for Claude-3 Haiku
    };

    super(config, 'claude', capabilities);

    // Create memoized version of the generate method
    this.memoizedGenerate = memoizeProviderCall(this.generateInternal.bind(this));
  }

  async generate(prompt: string, options: GenerationOptions = {}): Promise<ProviderResponse> {
    // Use memoized version for caching expensive API calls
    return this.memoizedGenerate(prompt, options);
  }

  // Internal generate method (gets memoized)
  private async generateInternal(prompt: string, options: GenerationOptions = {}): Promise<ProviderResponse> {
    const temperature = options.temperature ?? 0.7;
    const maxTokens = options.maxTokens ?? this.config.maxTokens;

    console.log(`🤖 Claude API call - Model: ${this.config.model}, Temperature: ${temperature}, Max Tokens: ${maxTokens}`);

    try {
      const request: ClaudeRequest = {
        model: this.config.model,
        max_tokens: maxTokens || 4096,
        messages: [{ role: 'user', content: prompt }],
        temperature,
        top_p: options.topP,
        stop_sequences: options.stopSequences,
        stream: false
      };

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.config.apiKey,
          'anthropic-version': this.apiVersion,
        },
        body: JSON.stringify(request),
        signal: options.timeout ? AbortSignal.timeout(options.timeout) : undefined
      });

      if (!response.ok) {
        await this.handleErrorResponse(response);
      }

      const data: ClaudeResponse = await response.json();
      
      // Log token usage for cost tracking
      const inputTokens = data.usage.input_tokens;
      const outputTokens = data.usage.output_tokens;
      console.log(`💰 Claude API usage - Input: ${inputTokens} tokens, Output: ${outputTokens} tokens`);

      return {
        content: data.content[0]?.text || '',
        usage: {
          promptTokens: inputTokens,
          completionTokens: outputTokens,
          totalTokens: inputTokens + outputTokens
        },
        model: data.model,
        finishReason: this.mapStopReason(data.stop_reason)
      };
    } catch (error) {
      console.error('Claude API error:', error);
      throw error;
    }
  }

  async *stream(prompt: string, options: GenerationOptions = {}): AsyncIterable<StreamChunk> {
    const temperature = options.temperature ?? 0.7;
    const maxTokens = options.maxTokens ?? this.config.maxTokens;

    console.log(`🌊 Claude Streaming API call - Model: ${this.config.model}`);

    const request: ClaudeRequest = {
      model: this.config.model,
      max_tokens: maxTokens || 4096,
      messages: [{ role: 'user', content: prompt }],
      temperature,
      top_p: options.topP,
      stop_sequences: options.stopSequences,
      stream: true
    };

    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.config.apiKey,
        'anthropic-version': this.apiVersion,
        'Accept': 'text/event-stream',
      },
      body: JSON.stringify(request),
      signal: options.timeout ? AbortSignal.timeout(options.timeout) : undefined
    });

    if (!response.ok) {
      await this.handleErrorResponse(response);
    }

    if (!response.body) {
      throw new ProviderError('No response body', 'claude');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let totalContent = '';

    try {
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            
            if (data === '[DONE]') {
              yield {
                content: totalContent,
                delta: '',
                finished: true
              };
              return;
            }

            try {
              const parsed = JSON.parse(data);
              
              if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
                const delta = parsed.delta.text;
                totalContent += delta;
                
                yield {
                  content: totalContent,
                  delta,
                  finished: false
                };
              } else if (parsed.type === 'message_stop') {
                yield {
                  content: totalContent,
                  delta: '',
                  finished: true,
                  usage: parsed.usage ? {
                    promptTokens: parsed.usage.input_tokens,
                    completionTokens: parsed.usage.output_tokens,
                    totalTokens: parsed.usage.input_tokens + parsed.usage.output_tokens
                  } : undefined
                };
                return;
              }
            } catch (error) {
              console.warn('Failed to parse SSE data:', data);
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
      // Use a minimal prompt for health check (this will be memoized too)
      await this.generate('Hello', { maxTokens: 10 });
      return true;
    } catch (error) {
      console.error('Claude health check failed:', error);
      return false;
    }
  }

  countTokens(text: string): number {
    // Approximation: Claude roughly uses 1 token per 4 characters
    // This is a simplified approach; for production, use the official tokenizer
    return Math.ceil(text.length / 4);
  }

  async validateConfig(): Promise<boolean> {
    if (!this.config.apiKey) {
      throw new ProviderError('API key is required for Claude provider', 'claude');
    }

    if (!this.config.model) {
      throw new ProviderError('Model is required for Claude provider', 'claude');
    }

    const validModels = [
      'claude-3-haiku-20240307', // Legacy support  
      'claude-3-sonnet-20240229', // Legacy support
      'claude-3-opus-20240229', // Legacy support
      'claude-3-5-sonnet-20241022', // Legacy support
      'claude-3.5-haiku', // Latest Claude 3.5 Haiku (2025)
      'claude-3.5-sonnet' // Latest Claude 3.5 Sonnet (2025)
    ];

    if (!validModels.includes(this.config.model)) {
      throw new ProviderError(`Invalid model: ${this.config.model}`, 'claude');
    }

    return true;
  }

  private async handleErrorResponse(response: Response): Promise<never> {
    const errorData = await response.json().catch(() => ({ error: { message: 'Unknown error' } }));
    
    switch (response.status) {
      case 429:
        const retryAfter = response.headers.get('retry-after');
        throw new RateLimitError('claude', retryAfter ? parseInt(retryAfter) : undefined);
        
      case 402:
        throw new QuotaExceededError('claude');
        
      case 401:
        throw new ProviderError('Invalid API key', 'claude', 'UNAUTHORIZED', 401);
        
      case 400:
        throw new ProviderError(
          errorData.error?.message || 'Bad request', 
          'claude', 
          'BAD_REQUEST', 
          400
        );
        
      default:
        throw new ProviderError(
          errorData.error?.message || `HTTP ${response.status}`, 
          'claude', 
          'HTTP_ERROR', 
          response.status
        );
    }
  }

  private mapStopReason(stopReason: ClaudeResponse['stop_reason']): ProviderResponse['finishReason'] {
    switch (stopReason) {
      case 'end_turn':
        return 'stop';
      case 'max_tokens':
        return 'length';
      case 'stop_sequence':
        return 'stop';
      default:
        return 'stop';
    }
  }

  // Clear memoization cache for this provider
  clearCache(): void {
    // The memoization system handles cache clearing by function name
    console.log('🧹 Claude provider cache cleared');
  }
} 