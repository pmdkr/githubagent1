'use client';

import { useState, useCallback, useEffect } from 'react';
import { GitHubRepository } from '@/types/auth';
import { AnalysisConfigurationPanel } from './AnalysisConfigurationPanel';
import { CodeViewerWithInsights } from '@/components/analysis/CodeViewerWithInsights';
import { InstantGratificationDashboard } from '@/components/analysis/InstantGratificationDashboard';
import { ThreeTierArchitecture } from '@/components/analysis/ThreeTierArchitecture';
import { SmartFileNavigator } from '@/components/analysis/SmartFileNavigator';
import { SmartConfigurationService, SmartAnalysisConfig } from '@/lib/smartConfig';
import { useAnalysis } from '@/hooks/useAnalysis';
import { transformToThreeTierArchitecture } from '@/utils/threeTierDataTransformer';
import { createMockRepositoryFiles } from '@/utils/fileNavigationTransformer';
import type { AnalysisConfig } from '@/components/analysis/AnalysisConfig';

interface AnalysisPageClientProps {
  repository: GitHubRepository;
  owner: string;
  repo: string;
}

export function AnalysisPageClient({ repository, owner, repo }: AnalysisPageClientProps) {
  const [viewMode, setViewMode] = useState<'instant' | 'configuration' | 'detailed' | 'three-tier'>('instant');
  const [analysisConfig, setAnalysisConfig] = useState<AnalysisConfig | null>(null);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [smartConfig, setSmartConfig] = useState<SmartAnalysisConfig | null>(null);
  const [isGeneratingConfig, setIsGeneratingConfig] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [fileContent, setFileContent] = useState<string | null>(null);
  const [fileLoading, setFileLoading] = useState(false);
  
  const {
    session,
    loading,
    error,
    streamData,
    startAnalysis,
    getResults
  } = useAnalysis();

  // Generate smart configuration on component mount
  useEffect(() => {
    const generateSmartConfig = async () => {
      if (!repository || smartConfig) return;
      
      setIsGeneratingConfig(true);
      try {
        const config = await SmartConfigurationService.generateSmartConfig(repository);
        setSmartConfig(config);
        console.log('Smart configuration generated:', config);
      } catch (error) {
        console.error('Failed to generate smart configuration:', error);
        // Fallback to minimal config
        setSmartConfig({
          repositoryUrl: repository.html_url,
          analysisType: 'comprehensive',
          aiProvider: 'openai',
          aiModel: 'gpt-4o-mini',
          userApiKey: 'server-provided',
          enableRealTimeUpdates: true,
          customInstructions: '',
          detectedLanguage: repository.language || 'Unknown',
          detectedProjectType: 'unknown',
          suggestedFocus: ['security', 'bugs'],
          estimatedComplexity: 'moderate'
        });
      } finally {
        setIsGeneratingConfig(false);
      }
    };

    generateSmartConfig();
  }, [repository, smartConfig]);

  const handleStartAnalysis = useCallback(async (config?: AnalysisConfig) => {
    // Use smart configuration if available, otherwise fall back to basic config
    let analysisConfig: AnalysisConfig;
    
    if (config) {
      // User provided specific configuration
      analysisConfig = config;
    } else if (smartConfig) {
      // Convert smart config to analysis config
      analysisConfig = {
        repositoryUrl: smartConfig.repositoryUrl,
        analysisType: smartConfig.analysisType,
        analysisDepth: smartConfig.estimatedComplexity === 'simple' ? 'fast' : 
                      smartConfig.estimatedComplexity === 'complex' ? 'deep' : 'thorough',
        includeTests: true,
        includeSecurity: smartConfig.suggestedFocus.includes('security'),
        includeQuality: true,
        generateReport: true,
        focusAreas: smartConfig.suggestedFocus as any[],
        customRules: [],
        scope: {
          includeAllFiles: true,
          filePatterns: [`**/*.{${smartConfig.detectedLanguage.toLowerCase()},js,ts}`],
          excludePatterns: ['node_modules/**', 'dist/**', 'build/**', '.git/**']
        },
        workflowType: 'sequential',
        autonomous: true,
        adaptiveScheduling: true,
        crossAgentLearning: true,
        aiProvider: smartConfig.aiProvider,
        aiModel: smartConfig.aiModel,
        userApiKey: smartConfig.userApiKey,
        temperature: 0.7,
        maxTokens: 4000
      };
    } else {
      // Fallback to basic configuration
      analysisConfig = {
        repositoryUrl: repository.html_url,
        analysisType: 'comprehensive',
        analysisDepth: 'thorough',
        includeTests: true,
        includeSecurity: true,
        includeQuality: true,
        generateReport: true,
        focusAreas: ['security', 'performance', 'bugs'],
        customRules: [],
        scope: {
          includeAllFiles: true,
          filePatterns: ['**/*.{js,ts,jsx,tsx,py,java}'],
          excludePatterns: ['node_modules/**', 'dist/**', 'build/**', '.git/**']
        },
        workflowType: 'sequential',
        autonomous: true,
        adaptiveScheduling: true,
        crossAgentLearning: true,
        aiProvider: 'openai',
        aiModel: 'gpt-4o-mini',
        userApiKey: 'server-provided',
        temperature: 0.7,
        maxTokens: 4000
      };
    }
    
    setAnalysisConfig(analysisConfig);
    setViewMode('instant'); // Stay in instant view during analysis
    
    await startAnalysis(owner, repo, analysisConfig);
  }, [owner, repo, startAnalysis, smartConfig, repository.html_url]);

  // Quick start analysis with smart defaults
  const handleQuickStartAnalysis = useCallback(async () => {
    await handleStartAnalysis(); // Use default config for instant start
  }, [handleStartAnalysis]);

  // Watch for analysis completion and fetch results
  useEffect(() => {
    if (session && streamData?.status === 'completed') {
      const fetchResults = async () => {
        try {
          const results = await getResults(session.id);
          setAnalysisResults(results);
        } catch (error) {
          console.error('Failed to fetch results:', error);
        }
      };
      
      fetchResults();
    }
  }, [session, streamData?.status, getResults]);

  const handleViewDetails = useCallback(() => {
    setViewMode('detailed');
  }, []);

  const handleViewThreeTier = useCallback(() => {
    setViewMode('three-tier');
  }, []);

  const handleBackToInstant = useCallback(() => {
    setViewMode('instant');
  }, []);

  const handleShowConfiguration = useCallback(() => {
    setViewMode('configuration');
  }, []);

  const handleApplyFix = useCallback(async (issue: any) => {
    console.log('Applying fix for issue:', issue);
    // TODO: Implement actual fix application logic
    // This will be enhanced in Phase 2
  }, []);

  const handleConversationalQuery = useCallback(async (query: string, intent: string) => {
    console.log('Processing conversational query:', { query, intent, repository: repository.full_name });
    
    // In a real implementation, this would:
    // 1. Send query to AI analysis backend with repository context
    // 2. Get contextual analysis based on intent
    // 3. Update the analysis results with targeted insights
    // 4. Possibly trigger a focused re-analysis
    
    // For now, we'll simulate the processing
    try {
      // TODO: Implement actual conversational query processing
      // This could trigger a focused analysis based on the intent
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate processing
      
      console.log('Conversational query processed successfully');
    } catch (error) {
      console.error('Failed to process conversational query:', error);
      throw error;
    }
  }, [repository.full_name]);

  // File content fetcher
  const fetchFileContent = useCallback(async (filePath: string) => {
    setFileLoading(true);
    try {
      const response = await fetch(`/api/repositories/${owner}/${repo}/files?path=${encodeURIComponent(filePath)}`);
      if (response.ok) {
        const data = await response.json();
        setFileContent(data.content || data.data?.content || '// File content could not be loaded');
      } else {
        console.error('Failed to fetch file content:', response.statusText);
        setFileContent('// Error: Could not load file content');
      }
    } catch (error) {
      console.error('Error fetching file content:', error);
      setFileContent('// Error: Could not load file content');
    } finally {
      setFileLoading(false);
    }
  }, [owner, repo]);

  // File navigation handlers
  const handleFileClick = useCallback((file: any) => {
    setSelectedFile(file.path);
    setFileContent(null); // Clear previous content
    console.log('File selected:', file);
    
    // Fetch real file content
    fetchFileContent(file.path);
  }, [fetchFileContent]);

  const handleIssueClick = useCallback((file: any, issue: any) => {
    setSelectedFile(file.path);
    console.log('Issue clicked:', { file: file.path, issue: issue.id, line: issue.line });
    // In a real implementation, this would navigate to the specific line
  }, []);

  const handleQuickFix = useCallback((file: any, issue: any) => {
    console.log('Quick fix requested:', { file: file.path, issue: issue.id, suggestion: issue.suggestion });
    // In a real implementation, this would apply the suggested fix
    handleApplyFix(issue);
  }, [handleApplyFix]);





  // Render based on view mode - Instant Gratification First
  if (viewMode === 'instant') {
    return (
      <div className="min-h-screen bg-[var(--background-color)]">
        {/* Navigation Header */}
        <div className="sticky top-0 z-10 bg-[var(--background-color)]/95 backdrop-blur-sm border-b border-[var(--border-color)]">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <h1 className="text-xl font-semibold text-[var(--text-primary)]">
                  {repository.full_name}
                </h1>
                {repository.language && (
                  <span className="px-2 py-1 bg-blue-900/20 text-blue-400 text-xs rounded">
                    {repository.language}
                  </span>
                )}
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleShowConfiguration}
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  ⚙️ Advanced Config
                </button>
                {analysisResults && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={handleViewThreeTier}
                      className="text-sm bg-[var(--accent-blue)] hover:bg-blue-600 text-white px-3 py-1.5 rounded transition-colors"
                    >
                      📊 Smart View
                    </button>
                    <button
                      onClick={handleViewDetails}
                      className="text-sm border border-[var(--border-color)] hover:border-gray-600 text-[var(--text-primary)] px-3 py-1.5 rounded transition-colors"
                    >
                      🔍 Code View
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Instant Gratification Dashboard */}
        <div className="py-8">
          <InstantGratificationDashboard
            repository={repository}
            smartConfig={smartConfig}
            isGeneratingConfig={isGeneratingConfig}
            analysisResults={analysisResults}
            analysisType={
              analysisConfig?.analysisType === 'custom' ? 'comprehensive' : 
              (analysisConfig?.analysisType || 'comprehensive')
            }
            onStartAnalysis={handleQuickStartAnalysis}
            onApplyFix={handleApplyFix}
            onViewDetails={handleViewDetails}
            onViewThreeTier={handleViewThreeTier}
            onConversationalQuery={handleConversationalQuery}
            isLoading={loading || (session?.status === 'running' && !analysisResults)}
          />
        </div>
      </div>
    );
  }

  if (viewMode === 'configuration') {
    return (
      <div className="space-y-8">
        {/* Repository Header */}
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-3">
                <div className="text-2xl">⚙️</div>
                <div>
                  <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                    Advanced Analysis Configuration
                  </h2>
                  <p className="text-[var(--text-secondary)] text-sm">
                    Customize your analysis settings for specific needs
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-[var(--text-secondary)]">Repository:</span>
                  <span className="font-mono text-[var(--text-primary)]">
                    {repository.full_name}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[var(--text-secondary)]">Language:</span>
                  <span className="text-[var(--text-primary)]">
                    {repository.language || 'Multiple'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[var(--text-secondary)]">Size:</span>
                  <span className="text-[var(--text-primary)]">
                    {repository.size ? `${Math.round(repository.size / 1024)} MB` : 'Unknown'}
                  </span>
                </div>
              </div>

              {repository.description && (
                <p className="text-[var(--text-secondary)] text-sm mt-3 max-w-2xl">
                  {repository.description}
                </p>
              )}
            </div>

            <div className="flex items-center space-x-2 ml-4">
              <button
                onClick={handleBackToInstant}
                className="text-sm bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1.5 rounded transition-colors"
              >
                ← Back to Dashboard
              </button>
            </div>
          </div>
        </div>

        {/* Configuration Panel */}
        <AnalysisConfigurationPanel
          repository={repository}
          onStartAnalysis={handleStartAnalysis}
          loading={loading}
          error={error}
        />
      </div>
    );
  }

  // Three-Tier Architecture View: Progressive disclosure with smart organization
  if (viewMode === 'three-tier' && analysisResults) {
    const tierData = transformToThreeTierArchitecture(analysisResults);
    
    return (
      <div className="min-h-screen bg-[var(--background-color)]">
        {/* Navigation Header */}
        <div className="sticky top-0 z-10 bg-[var(--background-color)]/95 backdrop-blur-sm border-b border-[var(--border-color)]">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleBackToInstant}
                  className="bg-[var(--card-background-color)] hover:bg-gray-700 text-[var(--text-primary)] px-3 py-2 rounded-lg text-sm font-medium border border-[var(--border-color)] transition-colors flex items-center space-x-2"
                >
                  <span>←</span>
                  <span>Dashboard</span>
                </button>
                <h1 className="text-xl font-semibold text-[var(--text-primary)]">
                  Smart Analysis View
                </h1>
                {repository.language && (
                  <span className="px-2 py-1 bg-blue-900/20 text-blue-400 text-xs rounded">
                    {repository.language}
                  </span>
                )}
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleShowConfiguration}
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  ⚙️ Settings
                </button>
                <button
                  onClick={handleViewDetails}
                  className="text-sm border border-[var(--border-color)] hover:border-gray-600 text-[var(--text-primary)] px-3 py-1.5 rounded transition-colors"
                >
                  🔍 Code View
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Three-Tier Content */}
        <div className="max-w-6xl mx-auto px-6 py-8">
          <ThreeTierArchitecture
            data={tierData}
            onItemAction={(tier, itemId, action) => {
              console.log('Three-tier action:', { tier, itemId, action });
              // Handle actions like apply-fix, ignore, etc.
              if (action === 'apply-fix') {
                // Find the specific issue and apply fix
                handleApplyFix({ id: itemId } as any);
              }
            }}
            defaultExpanded={tierData.find(t => t.severity === 'critical')?.id}
          />
        </div>
      </div>
    );
  }

  // Detailed view: Enhanced file-based navigation with code viewer
  return (
    <div className="min-h-screen bg-[var(--background-color)]">
      {/* Navigation Header */}
      <div className="sticky top-0 z-10 bg-[var(--background-color)]/95 backdrop-blur-sm border-b border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={handleBackToInstant}
                className="bg-[var(--card-background-color)] hover:bg-gray-700 text-[var(--text-primary)] px-3 py-2 rounded-lg text-sm font-medium border border-[var(--border-color)] transition-colors flex items-center space-x-2"
              >
                <span>←</span>
                <span>Dashboard</span>
              </button>
              <h1 className="text-xl font-semibold text-[var(--text-primary)]">
                Code Explorer
              </h1>
              {repository.language && (
                <span className="px-2 py-1 bg-blue-900/20 text-blue-400 text-xs rounded">
                  {repository.language}
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handleShowConfiguration}
                className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                ⚙️ Settings
              </button>
              <button
                onClick={handleViewThreeTier}
                className="text-sm bg-[var(--accent-blue)] hover:bg-blue-600 text-white px-3 py-1.5 rounded transition-colors"
              >
                📊 Smart View
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content: File Navigator + Code Viewer */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
          {/* Left Panel: Smart File Navigator */}
          <div className="lg:col-span-1">
            {analysisResults ? (
              <SmartFileNavigator
                files={createMockRepositoryFiles(analysisResults)}
                onFileClick={handleFileClick}
                onIssueClick={handleIssueClick}
                onQuickFix={handleQuickFix}
                selectedFile={selectedFile || undefined}
              />
            ) : (
              <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-8 text-center">
                <div className="text-4xl mb-4">📁</div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                  No Analysis Results
                </h3>
                <p className="text-[var(--text-secondary)]">
                  Run an analysis to explore files and issues
                </p>
                <button
                  onClick={handleQuickStartAnalysis}
                  className="mt-4 bg-[var(--accent-blue)] hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Start Analysis
                </button>
              </div>
            )}
          </div>

          {/* Right Panel: Code Viewer with AI Insights */}
          <div className="lg:col-span-2">
            {selectedFile ? (
              <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] h-full">
                <div className="p-4 border-b border-[var(--border-color)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {selectedFile.split('/').pop()}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {selectedFile}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="text-sm bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1.5 rounded transition-colors">
                        📝 Edit
                      </button>
                      <button className="text-sm bg-[var(--accent-blue)] hover:bg-blue-600 text-white px-3 py-1.5 rounded transition-colors">
                        🔧 Fix Issues
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Real File Content Display */}
                <div className="p-6 h-96 overflow-auto">
                  {fileLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
                        <p className="text-[var(--text-secondary)]">Loading file content...</p>
                      </div>
                    </div>
                  ) : fileContent ? (
                    <div className="bg-gray-900/50 rounded p-4 font-mono text-sm">
                      <div className="text-green-400 mb-2">// {selectedFile}</div>
                      <div className="text-gray-300">
                        <pre className="whitespace-pre-wrap break-words">
                          {fileContent}
                        </pre>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <div className="text-4xl mb-4">📄</div>
                        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                          File Content
                        </h3>
                        <p className="text-[var(--text-secondary)]">
                          File content will appear here once loaded
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-8 text-center h-full flex items-center justify-center">
                <div>
                  <div className="text-4xl mb-4">👈</div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                    Select a File to Explore
                  </h3>
                  <p className="text-[var(--text-secondary)]">
                    Choose a file from the navigator to view its content and issues
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}