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

interface GeminiContent {
  parts: Array<{
    text: string;
  }>;
  role?: string;
}

interface GeminiGenerationRequest {
  contents: GeminiContent[];
  generationConfig?: {
    temperature?: number;
    topP?: number;
    topK?: number;
    maxOutputTokens?: number;
    stopSequences?: string[];
  };
  safetySettings?: Array<{
    category: string;
    threshold: string;
  }>;
}

interface GeminiGenerationResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
      role: string;
    };
    finishReason: string;
    index: number;
    safetyRatings: Array<{
      category: string;
      probability: string;
    }>;
  }>;
  usageMetadata: {
    promptTokenCount: number;
    candidatesTokenCount: number;
    totalTokenCount: number;
  };
}

export class GeminiProvider extends AIProvider {
  private baseUrl: string;

  constructor(config: ProviderConfig) {
    const capabilities: ProviderCapabilities = {
      supportsStreaming: true,
      supportsFunctionCalling: true,
      supportsImageInput: true,
      maxTokens: config.model.includes('gemini-pro') ? 8192 : 32768,
      contextWindow: config.model.includes('gemini-2.5-pro') ? 2000000 : 1000000,
      costPerInputToken: config.model.includes('gemini-2.5-pro') ? 0.00000125 : 0.0000005,
      costPerOutputToken: config.model.includes('gemini-2.5-pro') ? 0.00000375 : 0.0000015
    };

    super(config, 'Gemini', capabilities);
    this.baseUrl = config.apiUrl || 'https://generativelanguage.googleapis.com/v1beta';
  }

  async generate(prompt: string, options: GenerationOptions = {}): Promise<ProviderResponse> {
    return this.executeWithRetry(async () => {
      const contents: GeminiContent[] = [
        {
          parts: [{ text: prompt }],
          role: 'user'
        }
      ];

      const request: GeminiGenerationRequest = {
        contents,
        generationConfig: {
          temperature: options.temperature ?? 0.7,
          topP: options.topP ?? 0.8,
          maxOutputTokens: Math.min(options.maxTokens ?? 2048, this.capabilities.maxTokens),
          stopSequences: options.stopSequences
        },
        safetySettings: this.getDefaultSafetySettings()
      };

      const url = `${this.baseUrl}/models/${this.config.model}:generateContent?key=${this.config.apiKey}`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(options.timeout || this.config.timeout || 30000)
      });

      if (!response.ok) {
        await this.handleError(response);
      }

      const data: GeminiGenerationResponse = await response.json();
      
      if (!data.candidates || data.candidates.length === 0) {
        throw new ProviderError('No response candidates returned', this.name);
      }

      const candidate = data.candidates[0];
      const content = candidate.content.parts.map(part => part.text).join('');
      
      return {
        content,
        usage: {
          promptTokens: data.usageMetadata.promptTokenCount,
          completionTokens: data.usageMetadata.candidatesTokenCount,
          totalTokens: data.usageMetadata.totalTokenCount
        },
        model: this.config.model,
        finishReason: this.mapFinishReason(candidate.finishReason)
      };
    });
  }

  async *stream(prompt: string, options: GenerationOptions = {}): AsyncIterable<StreamChunk> {
    const contents: GeminiContent[] = [
      {
        parts: [{ text: prompt }],
        role: 'user'
      }
    ];

    const request: GeminiGenerationRequest = {
      contents,
      generationConfig: {
        temperature: options.temperature ?? 0.7,
        topP: options.topP ?? 0.8,
        maxOutputTokens: Math.min(options.maxTokens ?? 2048, this.capabilities.maxTokens),
        stopSequences: options.stopSequences
      },
      safetySettings: this.getDefaultSafetySettings()
    };

    const url = `${this.baseUrl}/models/${this.config.model}:streamGenerateContent?key=${this.config.apiKey}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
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
            
            try {
              const parsed = JSON.parse(data);
              
              if (parsed.candidates && parsed.candidates[0]?.content?.parts) {
                const delta = parsed.candidates[0].content.parts
                  .map((part: any) => part.text)
                  .join('');
                
                content += delta;

                const isFinished = parsed.candidates[0].finishReason && 
                                 parsed.candidates[0].finishReason !== 'STOP';

                yield {
                  content,
                  delta,
                  finished: isFinished,
                  ...(parsed.usageMetadata && {
                    usage: {
                      promptTokens: parsed.usageMetadata.promptTokenCount,
                      completionTokens: parsed.usageMetadata.candidatesTokenCount,
                      totalTokens: parsed.usageMetadata.totalTokenCount
                    }
                  })
                };

                if (isFinished) {
                  return;
                }
              }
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

    yield {
      content,
      delta: '',
      finished: true
    };
  }

  async healthCheck(): Promise<boolean> {
    try {
      const url = `${this.baseUrl}/models?key=${this.config.apiKey}`;
      
      const response = await fetch(url, {
        method: 'GET',
        signal: AbortSignal.timeout(5000)
      });

      if (response.ok) {
        const data = await response.json();
        return data.models && Array.isArray(data.models);
      }

      return false;
    } catch (error) {
      console.error('Gemini health check failed:', error);
      return false;
    }
  }

  countTokens(text: string): number {
    // Rough approximation for Gemini
    // Gemini uses SentencePiece tokenization, roughly 1 token per 3-4 characters
    return Math.ceil(text.length / 3.5);
  }

  async validateConfig(): Promise<boolean> {
    if (!this.config.apiKey) {
      throw new ProviderError('Google API key is required', this.name);
    }

    if (!this.config.model) {
      throw new ProviderError('Model is required', this.name);
    }

    return this.healthCheck();
  }

  private getDefaultSafetySettings() {
    return [
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE'
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE'
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE'
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE'
      }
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
      case 400:
        throw new ProviderError(`Bad request: ${message}`, this.name, 'BAD_REQUEST', 400);
      case 401:
        throw new ProviderError(`Authentication failed: ${message}`, this.name, 'AUTH_ERROR', 401);
      case 403:
        throw new ProviderError(`Access forbidden: ${message}`, this.name, 'FORBIDDEN', 403);
      case 429:
        const retryAfter = response.headers.get('retry-after');
        throw new RateLimitError(this.name, retryAfter ? parseInt(retryAfter) : undefined);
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
      case 'STOP':
        return 'stop';
      case 'MAX_TOKENS':
        return 'length';
      case 'SAFETY':
        return 'content_filter';
      case 'RECITATION':
        return 'content_filter';
      case 'OTHER':
      default:
        return 'error';
    }
  }
}
