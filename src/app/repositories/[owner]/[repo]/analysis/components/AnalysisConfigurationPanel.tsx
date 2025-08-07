'use client';

import { useState, useEffect } from 'react';
import { GitHubRepository } from '@/types/auth';
import type { AnalysisConfig } from '@/components/analysis/AnalysisConfig';

interface AnalysisConfigurationPanelProps {
  repository: GitHubRepository;
  onStartAnalysis: (config: AnalysisConfig) => void;
  loading: boolean;
  error: string | null;
}

interface AIProvider {
  id: string;
  name: string;
  icon: string;
  models: string[];
  description: string;
  available: boolean;
  recommended?: boolean;
}

export function AnalysisConfigurationPanel({ 
  repository, 
  onStartAnalysis, 
  loading, 
  error 
}: AnalysisConfigurationPanelProps) {
  const [providers, setProviders] = useState<AIProvider[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<string>('openai');
  const [selectedModel, setSelectedModel] = useState<string>('gpt-4o-mini');
  const [analysisType, setAnalysisType] = useState<string>('code_quality');
  const [analysisDepth, setAnalysisDepth] = useState<string>('thorough');
  const [focusAreas, setFocusAreas] = useState<('security' | 'performance' | 'documentation' | 'style' | 'bugs' | 'tests')[]>(['security', 'tests']);
  const [customApiKey, setCustomApiKey] = useState<string>('');
  const [providersLoading, setProvidersLoading] = useState(true);

  // Fetch available AI providers
  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const response = await fetch('/api/config');
        const data = await response.json();
        
        const availableProviders: AIProvider[] = [
          {
            id: 'openai',
            name: 'OpenAI',
            icon: '🤖',
            models: data.providers.openai?.models || ['gpt-4o-mini', 'gpt-4o', 'gpt-4-turbo'],
            description: 'Most reliable for code analysis with excellent reasoning',
            available: !!data.providers.openai,
            recommended: true
          },
          {
            id: 'anthropic',
            name: 'Anthropic Claude',
            icon: '🧠',
            models: data.providers.anthropic?.models || ['claude-3-5-haiku-20241022', 'claude-3-5-sonnet-20241022'],
            description: 'Excellent for security analysis and detailed explanations',
            available: !!data.providers.anthropic
          },
          {
            id: 'google',
            name: 'Google Gemini',
            icon: '💎',
            models: data.providers.google?.models || ['gemini-1.5-flash', 'gemini-1.5-pro'],
            description: 'Fast processing with good code understanding',
            available: !!data.providers.google
          },
          {
            id: 'groq',
            name: 'Groq',
            icon: '⚡',
            models: data.providers.groq?.models || ['llama-3.1-70b-versatile', 'mixtral-8x7b-32768'],
            description: 'Ultra-fast inference for quick analysis',
            available: !!data.providers.groq
          }
        ];

        setProviders(availableProviders);
        
        // Select first available provider and use API's default model
        const firstAvailable = availableProviders.find(p => p.available);
        if (firstAvailable) {
          setSelectedProvider(firstAvailable.id);
          // Use API's default model if available, otherwise fall back to first model
          const defaultModel = data.providers[firstAvailable.id]?.defaultModel || firstAvailable.models[0];
          setSelectedModel(defaultModel);
        }
      } catch (error) {
        console.error('Failed to fetch providers:', error);
      } finally {
        setProvidersLoading(false);
      }
    };

    fetchProviders();
  }, []);

  const handleProviderChange = (providerId: string) => {
    setSelectedProvider(providerId);
    const provider = providers.find(p => p.id === providerId);
    if (provider && provider.models.length > 0) {
      // Enhanced: Try to use the original API's default model for this provider
      fetch('/api/config')
        .then(res => res.json())
        .then(data => {
          const defaultModel = data.providers[providerId]?.defaultModel || provider.models[0];
          setSelectedModel(defaultModel);
        })
        .catch(() => {
          // Fallback to first model if API call fails
          setSelectedModel(provider.models[0]);
        });
    }
  };

  const handleFocusAreaToggle = (area: 'security' | 'performance' | 'documentation' | 'style' | 'bugs' | 'tests') => {
    setFocusAreas(prev => 
      prev.includes(area) 
        ? prev.filter(a => a !== area)
        : [...prev, area]
    );
  };

  const handleStartAnalysis = () => {
    const config: AnalysisConfig = {
      repositoryUrl: repository.clone_url,
      analysisType: analysisType as any,
      aiProvider: selectedProvider,
      aiModel: selectedModel,
      userApiKey: customApiKey || 'server-provided',
      analysisDepth: analysisDepth as any,
      focusAreas,
      // Required properties from AnalysisConfig interface
      includeTests: focusAreas.includes('tests'),
      includeSecurity: focusAreas.includes('security'),
      includeQuality: focusAreas.includes('style'),
      generateReport: true,
      customRules: [],
      scope: {
        includeAllFiles: true,
        filePatterns: ['**/*.{js,ts,jsx,tsx,py,java,cs,cpp,c,h,go,rs,rb,php}'],
        excludePatterns: ['node_modules/**', 'dist/**', 'build/**', '.git/**', 'vendor/**', '__pycache__/**']
      },
      workflowType: 'sequential',
      autonomous: true,
      adaptiveScheduling: true,
      crossAgentLearning: true
    };

    onStartAnalysis(config);
  };

  const analysisTypes = [
    { id: 'code_quality', name: 'Code Quality', description: 'Focus on code quality analysis (~3 minutes)', icon: '📊' },
    { id: 'security', name: 'Security Focus', description: 'Enhanced security scanning (~4 minutes)', icon: '🛡️' },
    { id: 'performance', name: 'Performance', description: 'Performance optimization analysis (~5 minutes)', icon: '⚡' },
    { id: 'comprehensive', name: 'Comprehensive', description: 'Full analysis with all features (~8 minutes)', icon: '🔍' }
  ];

  const depthOptions = [
    { id: 'fast', name: 'Fast', description: 'Quick surface-level analysis' },
    { id: 'thorough', name: 'Thorough', description: 'Balanced depth and comprehensive insights' },
    { id: 'deep', name: 'Deep', description: 'Extensive analysis with detailed insights' }
  ];

  const focusAreaOptions = [
    { id: 'style' as const, name: 'Code Quality', icon: '📊', description: 'Code patterns, complexity, maintainability' },
    { id: 'security' as const, name: 'Security', icon: '🛡️', description: 'Vulnerabilities, dependency scanning' },
    { id: 'tests' as const, name: 'Testing', icon: '🧪', description: 'Test coverage, test generation' },
    { id: 'performance' as const, name: 'Performance', icon: '⚡', description: 'Performance bottlenecks, optimization' },
    { id: 'bugs' as const, name: 'Bug Detection', icon: '🐛', description: 'Logic errors and potential bugs' },
    { id: 'documentation' as const, name: 'Documentation', icon: '📝', description: 'Code documentation, comments' }
  ];

  if (providersLoading) {
    return (
      <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-48 bg-[var(--border-color)] rounded"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-20 bg-[var(--border-color)] rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Provider Selection */}
      <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
          🤖 AI Provider Configuration
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {providers.map(provider => (
            <div
              key={provider.id}
              className={`
                relative p-4 rounded-lg border cursor-pointer transition-all
                ${selectedProvider === provider.id
                  ? 'border-[var(--primary-color)] bg-[var(--primary-color)]/10'
                  : 'border-[var(--border-color)] hover:border-[var(--primary-color)]/50'
                }
                ${!provider.available ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              onClick={() => provider.available && handleProviderChange(provider.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{provider.icon}</span>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-[var(--text-primary)]">
                        {provider.name}
                      </h4>
                      {provider.recommended && (
                        <span className="px-2 py-1 bg-green-900/30 text-green-400 text-xs rounded">
                          Recommended
                        </span>
                      )}
                      {!provider.available && (
                        <span className="px-2 py-1 bg-red-900/30 text-red-400 text-xs rounded">
                          Unavailable
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      {provider.description}
                    </p>
                  </div>
                </div>
                
                {selectedProvider === provider.id && (
                  <div className="w-4 h-4 rounded-full bg-[var(--primary-color)] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Model Selection */}
        {selectedProvider && (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-[var(--text-primary)]">
              Model
            </label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full px-3 py-2 bg-[var(--background-color)] border border-[var(--border-color)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
            >
              {providers.find(p => p.id === selectedProvider)?.models.map(model => (
                <option key={model} value={model}>{model}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Analysis Type Selection */}
      <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
          📊 Analysis Configuration
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {analysisTypes.map(type => (
            <div
              key={type.id}
              className={`
                p-4 rounded-lg border cursor-pointer transition-all
                ${analysisType === type.id
                  ? 'border-[var(--primary-color)] bg-[var(--primary-color)]/10'
                  : 'border-[var(--border-color)] hover:border-[var(--primary-color)]/50'
                }
              `}
              onClick={() => setAnalysisType(type.id)}
            >
              <div className="flex items-start space-x-3">
                <span className="text-xl">{type.icon}</span>
                <div>
                  <h4 className="font-medium text-[var(--text-primary)]">
                    {type.name}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    {type.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Analysis Depth */}
        <div className="space-y-2 mb-6">
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Analysis Depth
          </label>
          <div className="flex space-x-4">
            {depthOptions.map(depth => (
              <button
                key={depth.id}
                onClick={() => setAnalysisDepth(depth.id)}
                className={`
                  px-4 py-2 rounded-lg border transition-all
                  ${analysisDepth === depth.id
                    ? 'border-[var(--primary-color)] bg-[var(--primary-color)] text-white'
                    : 'border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--primary-color)]/50'
                  }
                `}
              >
                {depth.name}
              </button>
            ))}
          </div>
        </div>

        {/* Focus Areas */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Focus Areas
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {focusAreaOptions.map(area => (
              <button
                key={area.id}
                onClick={() => handleFocusAreaToggle(area.id)}
                className={`
                  p-3 rounded-lg border transition-all text-left
                  ${focusAreas.includes(area.id)
                    ? 'border-[var(--primary-color)] bg-[var(--primary-color)]/10'
                    : 'border-[var(--border-color)] hover:border-[var(--primary-color)]/50'
                  }
                `}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <span>{area.icon}</span>
                  <span className="font-medium text-sm text-[var(--text-primary)]">
                    {area.name}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {area.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <span className="text-red-400">❌</span>
            <span className="text-red-300 text-sm">{error}</span>
          </div>
        </div>
      )}

      {/* Start Analysis Button */}
      <div className="flex justify-end">
        <button
          onClick={handleStartAnalysis}
          disabled={loading || !selectedProvider || focusAreas.length === 0}
          className={`
            px-6 py-3 rounded-lg font-medium transition-all flex items-center space-x-2
            ${loading || !selectedProvider || focusAreas.length === 0
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-[var(--primary-color)] text-white hover:bg-[var(--primary-color)]/90'
            }
          `}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span>Starting Analysis...</span>
            </>
          ) : (
            <>
              <span>🚀</span>
              <span>Start Analysis</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}