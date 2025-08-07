'use client';

import React, { useState } from 'react';
import { CheckIcon, CloseIcon, SettingsIcon } from '@/components/ui/icons';
import AIProviderConfig from './AIProviderConfig';

export interface AnalysisConfig {
  repositoryUrl: string;
  analysisType: 'comprehensive' | 'security' | 'performance' | 'code_quality' | 'custom';
  analysisDepth: 'fast' | 'thorough' | 'deep';
  includeTests: boolean;
  includeSecurity: boolean;
  includeQuality: boolean;
  generateReport: boolean;
  focusAreas: ('security' | 'performance' | 'bugs' | 'style' | 'tests' | 'documentation')[];
  customRules: string[];
  scope: {
    includeAllFiles: boolean;
    filePatterns: string[];
    excludePatterns: string[];
  };
  // Workflow execution type
  workflowType: 'parallel' | 'sequential';
  // Agentic behavior settings
  autonomous: boolean;
  adaptiveScheduling: boolean;
  crossAgentLearning: boolean;
  // AI configuration
  aiProvider?: string;
  aiModel?: string;
  userApiKey?: string;
  temperature?: number;
  maxTokens?: number;
}

interface AnalysisConfigProps {
  onStart: (config: AnalysisConfig) => void;
  loading?: boolean;
  disabled?: boolean;
  repositoryUrl?: string;
}

export default function AnalysisConfig({ 
  onStart, 
  loading = false, 
  disabled = false,
  repositoryUrl = ''
}: AnalysisConfigProps) {
  const [config, setConfig] = useState<AnalysisConfig>({
    repositoryUrl,
    analysisType: 'comprehensive',
    analysisDepth: 'thorough',
    includeTests: true,
    includeSecurity: true,
    includeQuality: true,
    generateReport: true,
    focusAreas: ['security', 'performance', 'bugs', 'style'],
    customRules: [],
    scope: {
      includeAllFiles: true,
      filePatterns: ['**/*.{js,ts,jsx,tsx,py,java,cs,cpp,c,h,go,rs,rb,php}'],
      excludePatterns: ['node_modules/**', 'dist/**', 'build/**', '.git/**', 'vendor/**', '__pycache__/**']
    },
    // Workflow execution type
    workflowType: 'sequential',
    // Advanced agentic features
    autonomous: true,
    adaptiveScheduling: true,
    crossAgentLearning: true
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showAgentic, setShowAgentic] = useState(false);
  const [aiConfigReady, setAiConfigReady] = useState(false);

  // Auto-populate repository URL when prop changes
  React.useEffect(() => {
    if (repositoryUrl && repositoryUrl !== config.repositoryUrl) {
      updateConfig({ repositoryUrl });
    }
  }, [repositoryUrl]);

  // Auto-populate AI provider configuration
  React.useEffect(() => {
    const loadDefaultConfig = async () => {
      try {
        const response = await fetch('/api/config');
        const { config: serverConfig } = await response.json();
        
        // Auto-select first available provider
        if (serverConfig.openai?.available) {
          updateConfig({
            aiProvider: 'openai',
            aiModel: serverConfig.openai.model,
            userApiKey: 'server-provided', // Indicate server has the key
          });
          setAiConfigReady(true);
        } else if (serverConfig.claude?.available) {
          updateConfig({
            aiProvider: 'claude',
            aiModel: serverConfig.claude.model,
            userApiKey: 'server-provided',
          });
          setAiConfigReady(true);
        }
      } catch (error) {
        console.log('Could not load server config, user will need to provide API key');
      }
    };
    
    loadDefaultConfig();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiConfigReady) {
      alert('Please configure your AI provider settings first.');
      return;
    }
    onStart(config);
  };

  const updateConfig = (updates: Partial<AnalysisConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const updateScope = (updates: Partial<AnalysisConfig['scope']>) => {
    setConfig(prev => ({
      ...prev,
      scope: { ...prev.scope, ...updates }
    }));
  };

  const handleAIConfigChange = (aiConfig: any) => {
    updateConfig({
      aiProvider: aiConfig.provider,
      aiModel: aiConfig.model,
      userApiKey: aiConfig.apiKey,
      temperature: aiConfig.temperature,
      maxTokens: aiConfig.maxTokens
    });
    setAiConfigReady(true);
  };

  const estimatedTime = () => {
    let baseTime = 0;
    switch (config.analysisType) {
      case 'comprehensive': baseTime = 300; break;
      case 'security': baseTime = 120; break;
      case 'performance': baseTime = 150; break;
      case 'code_quality': baseTime = 90; break;
      case 'custom': baseTime = 240; break;
    }
    
    if (config.includeTests) baseTime += 90;
    if (config.includeSecurity) baseTime += 120;
    if (config.generateReport) baseTime += 60;
    if (config.autonomous) baseTime *= 0.8; // Autonomous agents are more efficient
    
    return Math.round(baseTime);
  };

  const getAgentCount = () => {
    let count = 1; // Always have report generator
    if (config.includeQuality) count++;
    if (config.includeSecurity) count++;
    if (config.includeTests) count++;
    return count;
  };

  return (
    <div className="bg-[#0a0c14] rounded-lg border border-[var(--border-color)] overflow-hidden">
      <div className="p-6 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3 mb-2">
          <SettingsIcon className="text-[var(--accent-blue)]" />
          <h3 className="text-xl font-semibold text-[var(--text-primary)]">
            🤖 Agentic Analysis Configuration
          </h3>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">
          Configure your AI agents for autonomous code analysis with real-time collaboration
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-8">
        
        {/* AI Provider Configuration - Most Important */}
        <div className="space-y-4">
          <AIProviderConfig 
            onConfigChange={handleAIConfigChange}
            initialConfig={{
              provider: config.aiProvider,
              model: config.aiModel,
              apiKey: config.userApiKey,
              temperature: config.temperature,
              maxTokens: config.maxTokens
            }}
          />
          {!aiConfigReady && (
            <div className="text-sm text-yellow-400 bg-yellow-900/20 border border-yellow-800 rounded p-3">
              ⚠️ Please configure your AI provider above to enable analysis
            </div>
          )}
        </div>

        {/* Repository URL */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Repository URL
          </label>
          <input
            type="url"
            value={config.repositoryUrl}
            onChange={(e) => updateConfig({ repositoryUrl: e.target.value })}
            placeholder="https://github.com/username/repository"
            className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-[#111418] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-blue)]"
            disabled={disabled}
            required
          />
        </div>

        {/* Analysis Type */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Analysis Type
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              { value: 'comprehensive', label: 'Comprehensive', desc: 'Full agentic analysis suite', agents: 4, time: '5-8 min', icon: '🚀' },
              { value: 'security', label: 'Security Focus', desc: 'Deep security analysis', agents: 2, time: '3-5 min', icon: '🛡️' },
              { value: 'performance', label: 'Performance', desc: 'Optimization analysis', agents: 2, time: '3-6 min', icon: '⚡' },
              { value: 'code_quality', label: 'Code Quality', desc: 'Quality assessment', agents: 2, time: '2-4 min', icon: '📊' }
            ].map((type) => (
              <label key={type.value} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="analysisType"
                  value={type.value}
                  checked={config.analysisType === type.value}
                  onChange={(e) => updateConfig({ analysisType: e.target.value as any })}
                  className="sr-only"
                  disabled={disabled}
                />
                <div className={`p-4 rounded-lg border-2 transition-all ${
                  config.analysisType === type.value
                    ? 'border-[var(--accent-blue)] bg-blue-900/20'
                    : 'border-[var(--border-color)] hover:border-gray-600'
                }`}>
                  <div className="text-lg mb-1">{type.icon}</div>
                  <div className="font-medium text-[var(--text-primary)]">{type.label}</div>
                  <div className="text-xs text-[var(--text-secondary)] mt-1">{type.desc}</div>
                  <div className="text-xs text-[var(--accent-blue)] mt-2">
                    {type.agents} agents • {type.time}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Workflow Execution Type */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            🤖 Workflow Execution Type
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { 
                value: 'sequential', 
                label: 'Sequential Agentic Workflow', 
                desc: 'CrewAI-style step-by-step execution with task dependencies', 
                icon: '🔄',
                features: ['Task Dependencies', 'Sequential Steps', 'Cross-Agent Communication'],
                recommended: true
              },
              { 
                value: 'parallel', 
                label: 'Parallel Execution', 
                desc: 'All agents run simultaneously for faster completion', 
                icon: '⚡',
                features: ['Fast Execution', 'Independent Agents', 'Concurrent Processing'],
                recommended: false
              }
            ].map((type) => (
              <label key={type.value} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="workflowType"
                  value={type.value}
                  checked={config.workflowType === type.value}
                  onChange={(e) => updateConfig({ workflowType: e.target.value as 'parallel' | 'sequential' })}
                  className="sr-only"
                  disabled={disabled}
                />
                <div className={`p-4 rounded-lg border-2 transition-all relative ${
                  config.workflowType === type.value
                    ? 'border-[var(--accent-blue)] bg-blue-900/20'
                    : 'border-[var(--border-color)] hover:border-gray-600'
                }`}>
                  {type.recommended && (
                    <div className="absolute -top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      Recommended
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{type.icon}</div>
                    <div className="flex-1">
                      <div className="font-medium text-[var(--text-primary)] mb-1">{type.label}</div>
                      <div className="text-sm text-[var(--text-secondary)] mb-3">{type.desc}</div>
                      <div className="space-y-1">
                        {type.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs">
                            <span className="text-green-400">✓</span>
                            <span className="text-[var(--text-secondary)]">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  {config.workflowType === type.value && (
                    <div className="absolute top-2 right-2">
                      <CheckIcon className="w-5 h-5 text-[var(--accent-blue)]" />
                    </div>
                  )}
                </div>
              </label>
            ))}
          </div>
          
          {/* Workflow Type Info */}
          <div className="bg-[#0d1117] border border-[var(--border-color)] rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="text-lg">
                {config.workflowType === 'sequential' ? '🤖' : '⚡'}
              </div>
              <div>
                <div className="font-medium text-[var(--text-primary)] mb-1">
                  {config.workflowType === 'sequential' ? 'Sequential Workflow Selected' : 'Parallel Workflow Selected'}
                </div>
                <div className="text-sm text-[var(--text-secondary)]">
                  {config.workflowType === 'sequential' 
                    ? 'Agents will execute tasks step-by-step with dependencies, similar to CrewAI workflow orchestration. Each step waits for prerequisites to complete before starting.'
                    : 'All agents will start simultaneously for faster completion. Best for independent analysis tasks that don\'t require cross-agent communication.'
                  }
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Components */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            AI Agents & Components
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { key: 'includeQuality', label: 'Code Analysis Agent', icon: '🤖', desc: 'AI-powered code quality analysis' },
              { key: 'includeSecurity', label: 'Security Scanner Agent', icon: '🛡️', desc: 'Autonomous security vulnerability detection' },
              { key: 'includeTests', label: 'Test Generator Agent', icon: '🧪', desc: 'Intelligent test case generation' },
              { key: 'generateReport', label: 'Report Generator Agent', icon: '📄', desc: 'Comprehensive analysis reporting' }
            ].map((component) => (
              <label key={component.key} className="flex items-start gap-3 cursor-pointer p-4 rounded-lg border border-[var(--border-color)] hover:bg-[#111418] transition-colors">
                <input
                  type="checkbox"
                  checked={config[component.key as keyof AnalysisConfig] as boolean}
                  onChange={(e) => updateConfig({ [component.key]: e.target.checked })}
                  className="mt-1 rounded border-[var(--border-color)]"
                  disabled={disabled}
                />
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                    <span>{component.icon}</span>
                    {component.label}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] mt-1">{component.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Analysis Depth */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-[var(--text-primary)]">
            Analysis Depth
          </label>
          <div className="flex gap-3">
            {[
              { value: 'fast', label: '⚡ Fast', desc: '2-5 min', detail: 'Basic patterns and obvious issues' },
              { value: 'thorough', label: '🔍 Thorough', desc: '5-15 min', detail: 'Comprehensive analysis with AI insights' },
              { value: 'deep', label: '🧠 Deep', desc: '10-30 min', detail: 'Advanced reasoning and complex pattern detection' }
            ].map((depth) => (
              <label key={depth.value} className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="analysisDepth"
                  value={depth.value}
                  checked={config.analysisDepth === depth.value}
                  onChange={(e) => updateConfig({ analysisDepth: e.target.value as any })}
                  className="sr-only"
                  disabled={disabled}
                />
                <div className={`p-3 rounded-lg border text-center transition-all ${
                  config.analysisDepth === depth.value
                    ? 'border-[var(--accent-blue)] bg-blue-900/20'
                    : 'border-[var(--border-color)] hover:border-gray-600'
                }`}>
                  <div className="font-medium text-[var(--text-primary)]">{depth.label}</div>
                  <div className="text-xs text-[var(--accent-blue)] mt-1">{depth.desc}</div>
                  <div className="text-xs text-[var(--text-secondary)] mt-1">{depth.detail}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Agentic Behavior Settings */}
        <div className="border-t border-[var(--border-color)] pt-6">
          <button
            type="button"
            onClick={() => setShowAgentic(!showAgentic)}
            className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-white transition-colors mb-4"
            disabled={disabled}
          >
            {showAgentic ? <CloseIcon size={16} /> : <SettingsIcon size={16} />}
            {showAgentic ? 'Hide' : 'Show'} Agentic Behavior Settings
          </button>

          {showAgentic && (
            <div className="space-y-4 p-4 rounded-lg bg-[#111418] border border-[var(--border-color)]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.autonomous}
                    onChange={(e) => updateConfig({ autonomous: e.target.checked })}
                    className="mt-1 rounded border-[var(--border-color)]"
                    disabled={disabled}
                  />
                  <div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">🧠 Autonomous Decision Making</div>
                    <div className="text-xs text-[var(--text-secondary)]">Agents make intelligent decisions independently</div>
                  </div>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.adaptiveScheduling}
                    onChange={(e) => updateConfig({ adaptiveScheduling: e.target.checked })}
                    className="mt-1 rounded border-[var(--border-color)]"
                    disabled={disabled}
                  />
                  <div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">⚖️ Adaptive Scheduling</div>
                    <div className="text-xs text-[var(--text-secondary)]">Dynamic task prioritization and load balancing</div>
                  </div>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.crossAgentLearning}
                    onChange={(e) => updateConfig({ crossAgentLearning: e.target.checked })}
                    className="mt-1 rounded border-[var(--border-color)]"
                    disabled={disabled}
                  />
                  <div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">🤝 Cross-Agent Learning</div>
                    <div className="text-xs text-[var(--text-secondary)]">Agents share insights and collaborate</div>
                  </div>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Advanced Scope Options */}
        <div className="border-t border-[var(--border-color)] pt-6">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-white transition-colors mb-4"
            disabled={disabled}
          >
            {showAdvanced ? <CloseIcon size={16} /> : <SettingsIcon size={16} />}
            {showAdvanced ? 'Hide' : 'Show'} Advanced Scope Options
          </button>

          {showAdvanced && (
            <div className="space-y-4 p-4 rounded-lg bg-[#111418] border border-[var(--border-color)]">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[var(--text-primary)]">Include File Patterns</label>
                <textarea
                  value={config.scope.filePatterns.join('\n')}
                  onChange={(e) => updateScope({ 
                    filePatterns: e.target.value.split('\n').filter(p => p.trim()) 
                  })}
                  placeholder="**/*.{js,ts,jsx,tsx}&#10;**/*.py&#10;**/*.java"
                  className="w-full p-3 rounded border border-[var(--border-color)] bg-[#0a0c14] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent-blue)]"
                  rows={3}
                  disabled={disabled}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-[var(--text-primary)]">Exclude Patterns</label>
                <textarea
                  value={config.scope.excludePatterns.join('\n')}
                  onChange={(e) => updateScope({ 
                    excludePatterns: e.target.value.split('\n').filter(p => p.trim()) 
                  })}
                  placeholder="node_modules/**&#10;dist/**&#10;build/**"
                  className="w-full p-3 rounded border border-[var(--border-color)] bg-[#0a0c14] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent-blue)]"
                  rows={3}
                  disabled={disabled}
                />
              </div>
            </div>
          )}
        </div>

        {/* Analysis Summary */}
        <div className="bg-[#111418] rounded-lg p-4 border border-[var(--border-color)]">
          <h4 className="text-sm font-medium text-[var(--text-primary)] mb-3">Analysis Summary</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-[var(--text-secondary)]">AI Agents</div>
              <div className="text-[var(--accent-blue)] font-medium">{getAgentCount()} active</div>
            </div>
            <div>
              <div className="text-[var(--text-secondary)]">Estimated Time</div>
              <div className="text-[var(--accent-blue)] font-medium">{Math.floor(estimatedTime() / 60)}:{String(estimatedTime() % 60).padStart(2, '0')}</div>
            </div>
            <div>
              <div className="text-[var(--text-secondary)]">Analysis Type</div>
              <div className="text-[var(--accent-blue)] font-medium capitalize">{config.analysisType.replace('_', ' ')}</div>
            </div>
            <div>
              <div className="text-[var(--text-secondary)]">Agentic Features</div>
              <div className="text-[var(--accent-blue)] font-medium">
                {[config.autonomous && 'Autonomous', config.adaptiveScheduling && 'Adaptive', config.crossAgentLearning && 'Collaborative'].filter(Boolean).length} enabled
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={disabled || loading || !aiConfigReady || !config.repositoryUrl}
          className="w-full bg-[var(--accent-blue)] hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Starting Agentic Analysis...
            </>
          ) : (
            <>
              <span>🚀</span>
              Start AI Agent Analysis
            </>
          )}
        </button>
      </form>
    </div>
  );
} 