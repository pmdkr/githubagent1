'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

interface AIProvider {
  id: string;
  name: string;
  description: string;
  models: AIModel[];
  capabilities: string[];
  pricing: {
    inputTokens: number;
    outputTokens: number;
    currency: string;
  };
  configured: boolean;
  healthy?: boolean;
}

interface AIModel {
  id: string;
  name: string;
  contextWindow: number;
  maxTokens: number;
  specialty: string[];
  recommended: boolean;
}

interface AIConfig {
  provider: string;
  model: string;
  apiKey: string;
  temperature: number;
  maxTokens: number;
}

interface AIProviderConfigProps {
  onConfigChange: (config: AIConfig) => void;
  initialConfig?: Partial<AIConfig>;
}

export default function AIProviderConfig({ onConfigChange, initialConfig }: AIProviderConfigProps) {
  const { session } = useAuth();
  const [providers, setProviders] = useState<AIProvider[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<string>(initialConfig?.provider || '');
  const [selectedModel, setSelectedModel] = useState<string>(initialConfig?.model || '');
  const [apiKey, setApiKey] = useState<string>(initialConfig?.apiKey || '');
  const [temperature, setTemperature] = useState<number>(initialConfig?.temperature || 0.7);
  const [maxTokens, setMaxTokens] = useState<number>(initialConfig?.maxTokens || 2048);
  const [loading, setLoading] = useState(true);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Load available providers and health status
  useEffect(() => {
    loadProviders();
  }, []);

  // Notify parent of config changes
  useEffect(() => {
    if (selectedProvider && selectedModel && apiKey) {
      onConfigChange({
        provider: selectedProvider,
        model: selectedModel,
        apiKey,
        temperature,
        maxTokens
      });
    }
  }, [selectedProvider, selectedModel, apiKey, temperature, maxTokens]);

  const loadProviders = async () => {
    try {
      const response = await fetch('/api/providers?action=list');
      const data = await response.json();
      
      if (data.providers) {
        // Add model information for each provider
        const enrichedProviders: AIProvider[] = data.providers.map((provider: any) => ({
          ...provider,
          models: getModelsForProvider(provider.type),
          pricing: getPricingForProvider(provider.type)
        }));
        
        setProviders(enrichedProviders);
        
        // Auto-select first configured provider if none selected
        if (!selectedProvider) {
          const configuredProvider = enrichedProviders.find(p => p.configured);
          if (configuredProvider) {
            setSelectedProvider(configuredProvider.id);
            const recommendedModel = configuredProvider.models.find(m => m.recommended);
            if (recommendedModel) {
              setSelectedModel(recommendedModel.id);
            }
          }
        }
      }
    } catch (error) {
      console.error('Failed to load providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const testConnection = async () => {
    if (!selectedProvider || !apiKey) return;
    
    setTesting(true);
    setTestResult(null);
    
    try {
      const response = await fetch('/api/providers/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: selectedProvider,
          model: selectedModel,
          apiKey: apiKey,
          testPrompt: 'Hello, this is a connection test. Please respond with "OK".'
        })
      });
      
      const result = await response.json();
      setTestResult({
        success: response.ok,
        message: result.message || (response.ok ? 'Connection successful!' : 'Connection failed')
      });
    } catch (error) {
      setTestResult({
        success: false,
        message: 'Network error while testing connection'
      });
    } finally {
      setTesting(false);
    }
  };

  const getModelsForProvider = (providerType: string): AIModel[] => {
    const modelDatabase: Record<string, AIModel[]> = {
      openai: [
        {
          id: 'gpt-4o-mini',
          name: 'GPT-4o Mini',
          contextWindow: 128000,
          maxTokens: 16384,
          specialty: ['code-analysis', 'reasoning', 'cost-effective'],
          recommended: true
        },
        {
          id: 'gpt-4o',
          name: 'GPT-4o',
          contextWindow: 128000,
          maxTokens: 16384,
          specialty: ['complex-reasoning', 'multimodal', 'premium'],
          recommended: false
        },
        {
          id: 'o1-mini',
          name: 'o1-mini',
          contextWindow: 128000,
          maxTokens: 65536,
          specialty: ['reasoning', 'math', 'coding', 'science'],
          recommended: false
        },
        {
          id: 'o1-preview',
          name: 'o1-preview',
          contextWindow: 128000,
          maxTokens: 32768,
          specialty: ['advanced-reasoning', 'complex-problems', 'premium'],
          recommended: false
        },
        {
          id: 'chatgpt-4o-latest',
          name: 'ChatGPT-4o Latest',
          contextWindow: 128000,
          maxTokens: 16384,
          specialty: ['latest-features', 'reasoning', 'general-purpose'],
          recommended: false
        }
      ],
      claude: [
        {
          id: 'claude-3-5-haiku-20241022',
          name: 'Claude 3.5 Haiku',
          contextWindow: 200000,
          maxTokens: 8192,
          specialty: ['code-analysis', 'fast', 'cost-effective'],
          recommended: true
        },
        {
          id: 'claude-3-5-sonnet-20241022',
          name: 'Claude 3.5 Sonnet',
          contextWindow: 200000,
          maxTokens: 8192,
          specialty: ['complex-reasoning', 'large-context', 'premium'],
          recommended: false
        },
        {
          id: 'claude-3-opus-20240229',
          name: 'Claude 3 Opus',
          contextWindow: 200000,
          maxTokens: 4096,
          specialty: ['complex-reasoning', 'creative-tasks', 'premium'],
          recommended: false
        }
      ],
      gemini: [
        {
          id: 'gemini-2.5-flash',
          name: 'Gemini 2.5 Flash',
          contextWindow: 1000000,
          maxTokens: 8192,
          specialty: ['fast', 'cost-effective', 'large-context'],
          recommended: true
        },
        {
          id: 'gemini-2.5-pro',
          name: 'Gemini 2.5 Pro',
          contextWindow: 2000000,
          maxTokens: 8192,
          specialty: ['multimodal', 'reasoning', 'premium'],
          recommended: false
        },
        {
          id: 'gemini-2.5-flash-lite',
          name: 'Gemini 2.5 Flash-Lite',
          contextWindow: 1000000,
          maxTokens: 8192,
          specialty: ['ultra-fast', 'cost-effective', 'lightweight'],
          recommended: false
        }
      ],
      groq: [
        {
          id: 'llama-3.3-70b-versatile',
          name: 'Llama 3.3 70B Versatile',
          contextWindow: 131072,
          maxTokens: 8192,
          specialty: ['versatile', 'fast', 'balanced'],
          recommended: true
        },
        {
          id: 'llama-3.1-70b-versatile',
          name: 'Llama 3.1 70B Versatile',
          contextWindow: 131072,
          maxTokens: 8192,
          specialty: ['versatile', 'fast', 'balanced'],
          recommended: false
        },
        {
          id: 'mixtral-8x7b-32768',
          name: 'Mixtral 8x7B',
          contextWindow: 32768,
          maxTokens: 32768,
          specialty: ['fast-inference', 'cost-effective'],
          recommended: false
        },
        {
          id: 'gemma2-9b-it',
          name: 'Gemma 2 9B IT',
          contextWindow: 8192,
          maxTokens: 8192,
          specialty: ['instruction-following', 'fast', 'lightweight'],
          recommended: false
        }
      ]
    };
    
    return modelDatabase[providerType] || [];
  };

  const getPricingForProvider = (providerType: string) => {
    const pricingDatabase: Record<string, any> = {
      openai: { 
        inputTokens: 0.0004, // $0.40 per 1M tokens (GPT-4.1-mini baseline)
        outputTokens: 0.0016, // $1.60 per 1M tokens
        currency: 'USD' 
      },
      claude: { 
        inputTokens: 0.0008, // $0.80 per 1M tokens (Claude 3.5 Haiku)
        outputTokens: 0.004, // $4 per 1M tokens
        currency: 'USD' 
      },
      gemini: { 
        inputTokens: 0.0001, // $0.10 per 1M tokens (Gemini 2.5 Flash-Lite)
        outputTokens: 0.0004, // $0.40 per 1M tokens
        currency: 'USD' 
      },
      groq: { 
        inputTokens: 0.00019, // $0.19 per 1M tokens (Llama 4 Scout avg)
        outputTokens: 0.00062, // $0.62 per 1M tokens
        currency: 'USD' 
      }
    };
    
    return pricingDatabase[providerType] || { inputTokens: 0, outputTokens: 0, currency: 'USD' };
  };

  const selectedProviderData = providers.find(p => p.id === selectedProvider);
  const selectedModelData = selectedProviderData?.models.find(m => m.id === selectedModel);

  if (loading) {
    return (
      <div className="bg-[#0a0c14] rounded-lg p-6 border border-[var(--border-color)]">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-1/3 mb-4"></div>
          <div className="h-32 bg-gray-800 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0c14] rounded-lg p-6 border border-[var(--border-color)] space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">
          🤖 AI Provider Configuration
        </h3>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm text-[var(--accent-blue)] hover:text-blue-400 transition-colors"
        >
          {showAdvanced ? 'Hide Advanced' : 'Show Advanced'}
        </button>
      </div>

      {/* Provider Selection */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-[var(--text-primary)]">
          AI Provider
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {providers.map((provider) => (
            <div
              key={provider.id}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${
                selectedProvider === provider.id
                  ? 'border-[var(--accent-blue)] bg-blue-900/10'
                  : 'border-[var(--border-color)] hover:border-gray-600'
              }`}
              onClick={() => {
                setSelectedProvider(provider.id);
                setSelectedModel(''); // Reset model selection
                setApiKey(''); // Reset API key
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-[var(--text-primary)]">{provider.name}</h4>
                <div className="flex items-center gap-2">
                  {provider.configured && (
                    <span className="text-xs bg-green-900/20 text-green-400 px-2 py-1 rounded">
                      API Key Set
                    </span>
                  )}
                  {provider.healthy !== undefined && (
                    <div className={`w-2 h-2 rounded-full ${
                      provider.healthy ? 'bg-green-400' : 'bg-red-400'
                    }`} />
                  )}
                </div>
              </div>
              <p className="text-xs text-[var(--text-secondary)] mb-2">
                {provider.description}
              </p>
              <div className="flex flex-wrap gap-1">
                {(Array.isArray(provider.capabilities) ? provider.capabilities : []).slice(0, 3).map((cap) => (
                  <span key={cap} className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Selection */}
      {selectedProviderData && (
        <div className="space-y-3">
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            AI Model
          </label>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            aria-label="Select AI model"
            className="w-full bg-[#111418] border border-[var(--border-color)] rounded-md px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-blue)]"
          >
            <option value="">Select a model...</option>
            {selectedProviderData.models.map((model) => (
              <option key={model.id} value={model.id}>
                {model.name} {model.recommended && '(Recommended)'}
              </option>
            ))}
          </select>
          
          {selectedModelData && (
            <div className="text-xs text-[var(--text-secondary)] space-y-1">
              <div>Context Window: {selectedModelData.contextWindow.toLocaleString()} tokens</div>
              <div>Max Output: {selectedModelData.maxTokens.toLocaleString()} tokens</div>
              <div>Best for: {selectedModelData.specialty.join(', ')}</div>
            </div>
          )}
        </div>
      )}

      {/* API Key Input */}
      {selectedProvider && (
        <div className="space-y-3">
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            API Key
            <span className="text-xs text-[var(--text-secondary)] ml-2">
              (Your key is encrypted and never shared)
            </span>
          </label>
          <div className="relative">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={`Enter your ${selectedProviderData?.name} API key...`}
              className="w-full bg-[#111418] border border-[var(--border-color)] rounded-md px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-blue)] pr-20"
            />
            <button
              onClick={testConnection}
              disabled={!apiKey || testing}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[var(--accent-blue)] hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed px-3 py-1 rounded text-xs font-medium transition-colors"
            >
              {testing ? 'Testing...' : 'Test'}
            </button>
          </div>
          
          {testResult && (
            <div className={`text-xs p-2 rounded ${
              testResult.success 
                ? 'bg-green-900/20 text-green-400 border border-green-800' 
                : 'bg-red-900/20 text-red-400 border border-red-800'
            }`}>
              {testResult.message}
            </div>
          )}
        </div>
      )}

      {/* Advanced Settings */}
      {showAdvanced && selectedProvider && (
        <div className="border-t border-[var(--border-color)] pt-6 space-y-4">
          <h4 className="text-sm font-medium text-[var(--text-primary)]">Advanced Settings</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                Temperature: {temperature}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                title={`Temperature: ${temperature}`}
                className="w-full"
              />
              <div className="text-xs text-[var(--text-secondary)] mt-1">
                Lower = more focused, Higher = more creative
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                Max Tokens: {maxTokens}
              </label>
              <input
                type="range"
                min="512"
                max={selectedModelData?.maxTokens || 4096}
                step="256"
                value={maxTokens}
                onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                title={`Max tokens: ${maxTokens}`}
                className="w-full"
              />
              <div className="text-xs text-[var(--text-secondary)] mt-1">
                Maximum response length
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pricing Information */}
      {selectedProviderData && (
        <div className="bg-[#111418] rounded-md p-3 border border-[var(--border-color)]">
          <div className="text-xs text-[var(--text-secondary)]">
            <div className="font-medium text-[var(--text-primary)] mb-1">Estimated Pricing</div>
            <div>Input: ${selectedProviderData.pricing.inputTokens.toFixed(6)} per token</div>
            <div>Output: ${selectedProviderData.pricing.outputTokens.toFixed(6)} per token</div>
            <div className="mt-1 text-[var(--text-tertiary)]">
              Typical analysis costs $0.10-$0.50 depending on code size
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 