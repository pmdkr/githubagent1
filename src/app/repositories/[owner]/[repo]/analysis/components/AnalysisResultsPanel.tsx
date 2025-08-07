'use client';

import { useState, useEffect } from 'react';
import { GitHubRepository } from '@/types/auth';
import { AnalysisSession } from '@/hooks/useAnalysis';
import ResultsDashboard from '@/components/analysis/ResultsDashboard';

interface AnalysisResultsPanelProps {
  repository: GitHubRepository;
  session: AnalysisSession;
  onBackToConfiguration: () => void;
  onDownloadReport: (format: string) => Promise<void>;
  getResults: () => Promise<any>;
}

export function AnalysisResultsPanel({ 
  repository, 
  session, 
  onBackToConfiguration, 
  onDownloadReport,
  getResults 
}: AnalysisResultsPanelProps) {
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const analysisResults = await getResults();
        setResults(analysisResults);
      } catch (err) {
        setError('Failed to load analysis results');
        console.error('Error fetching results:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [getResults]);

  const handleDownload = async (format: string) => {
    try {
      if (format === 'detailed-analysis') {
        // Open detailed analysis in a new modal/page
        await handleDetailedAnalysis();
      } else {
        await onDownloadReport(format);
      }
    } catch (err) {
      console.error('Download failed:', err);
      // Show user-friendly error message
      alert(`Failed to download ${format.toUpperCase()} report. Please try again.`);
    }
  };

  const handleApplyFixes = async () => {
    try {
      // This would integrate with GitHub API to create PRs with fixes
      // For now, show a placeholder message
      alert('Apply Fixes functionality coming soon! This will automatically generate pull requests with suggested improvements based on the analysis results.');
    } catch (err) {
      console.error('Failed to apply fixes:', err);
      alert('Failed to apply fixes. This feature is under development.');
    }
  };

  const handleTrackProgress = async () => {
    try {
      // This would show historical analysis data
      // For now, show a placeholder message
      alert('Track Progress functionality coming soon! This will show historical analysis data and trends over time.');
    } catch (err) {
      console.error('Failed to track progress:', err);
      alert('Failed to track progress. This feature is under development.');
    }
  };

  const handleDetailedAnalysis = async () => {
    try {
      // Fetch detailed analysis data
      const response = await fetch(`/api/agents/detailed-analysis?sessionId=${session.id}`);
      if (!response.ok) throw new Error('Failed to fetch detailed analysis');
      
      const data = await response.json();
      
      // Open in a new window/tab for detailed analysis
      const analysisWindow = window.open('', '_blank');
      if (analysisWindow) {
        analysisWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Detailed Analysis Report - ${repository.full_name}</title>
              <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; margin: 0; padding: 20px; background: #0a0c14; color: #e2e8f0; }
                .container { max-width: 1200px; margin: 0 auto; }
                .header { background: linear-gradient(135deg, #1a1d2e, #2a2d3e); padding: 2rem; border-radius: 8px; margin-bottom: 2rem; }
                h1 { margin: 0; font-size: 2rem; color: #60a5fa; }
                .subtitle { color: #94a3b8; margin-top: 0.5rem; }
                .section { background: #111418; border: 1px solid #374151; border-radius: 8px; padding: 1.5rem; margin-bottom: 2rem; }
                .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; }
                .card { background: #0a0c14; border: 1px solid #374151; border-radius: 6px; padding: 1rem; }
                .metric { font-size: 1.5rem; font-weight: bold; color: #60a5fa; }
                .label { color: #94a3b8; font-size: 0.875rem; }
                pre { background: #0a0c14; border: 1px solid #374151; padding: 1rem; border-radius: 6px; overflow-x: auto; font-size: 0.875rem; }
                .step { border: 1px solid #374151; border-radius: 6px; margin-bottom: 1rem; overflow: hidden; }
                .step-header { background: #1a1d2e; padding: 1rem; cursor: pointer; }
                .step-content { padding: 1rem; display: none; }
                .step-content.expanded { display: block; }
                .status-completed { color: #10b981; }
                .status-failed { color: #ef4444; }
                .status-running { color: #f59e0b; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>🔬 Detailed Analysis Report</h1>
                  <div class="subtitle">
                    Repository: ${repository.full_name} | Session: ${session.id}
                  </div>
                </div>
                
                <div class="section">
                  <h2>📊 Analysis Overview</h2>
                  <div class="grid">
                    <div class="card">
                      <div class="metric">${data.data.workflowExecution.completedSteps}/${data.data.workflowExecution.totalSteps}</div>
                      <div class="label">Steps Completed</div>
                    </div>
                    <div class="card">
                      <div class="metric">${Math.round(data.data.workflowExecution.overallDuration / 1000)}s</div>
                      <div class="label">Total Duration</div>
                    </div>
                    <div class="card">
                      <div class="metric">${data.data.aiProviderUsage.totalTokens.toLocaleString()}</div>
                      <div class="label">Tokens Used</div>
                    </div>
                    <div class="card">
                      <div class="metric">$${data.data.aiProviderUsage.totalCost.toFixed(4)}</div>
                      <div class="label">Estimated Cost</div>
                    </div>
                  </div>
                </div>

                <div class="section">
                  <h2>🔄 Workflow Steps</h2>
                  ${data.data.workflowExecution.steps.map((step: any, index: number) => `
                    <div class="step">
                      <div class="step-header" onclick="toggleStep(${index})">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                          <div>
                            <span class="status-${step.status}">●</span>
                            <strong>Step ${step.stepNumber}: ${step.stepName}</strong>
                          </div>
                          <div style="color: #94a3b8; font-size: 0.875rem;">
                            ${Math.round(step.duration / 1000)}s | ${step.agentExecution.metrics.tokensUsed.toLocaleString()} tokens
                          </div>
                        </div>
                      </div>
                      <div class="step-content" id="step-${index}">
                        <p><strong>Description:</strong> ${step.description}</p>
                        <p><strong>Agent:</strong> ${step.agentExecution.agentName} (${step.agentExecution.agentType})</p>
                        <p><strong>Reasoning:</strong> ${step.agentExecution.reasoning}</p>
                        
                        <h4>Agent Metrics</h4>
                        <div class="grid" style="grid-template-columns: repeat(4, 1fr);">
                          <div class="card">
                            <div class="metric">${step.agentExecution.metrics.tokensUsed.toLocaleString()}</div>
                            <div class="label">Tokens</div>
                          </div>
                          <div class="card">
                            <div class="metric">${step.agentExecution.metrics.apiCalls}</div>
                            <div class="label">API Calls</div>
                          </div>
                          <div class="card">
                            <div class="metric">${Math.round(step.agentExecution.metrics.confidence * 100)}%</div>
                            <div class="label">Confidence</div>
                          </div>
                          <div class="card">
                            <div class="metric">${step.agentExecution.metrics.cacheHits}</div>
                            <div class="label">Cache Hits</div>
                          </div>
                        </div>

                        ${step.agentExecution.decisions.length > 0 ? `
                          <h4>Agent Decisions</h4>
                          ${step.agentExecution.decisions.map((decision: any) => `
                            <div class="card">
                              <strong>${decision.decision}</strong> (${Math.round(decision.confidence * 100)}% confident)
                              <br><small><strong>Reasoning:</strong> ${decision.reasoning}</small>
                              <br><small><strong>Outcome:</strong> ${decision.outcome}</small>
                            </div>
                          `).join('')}
                        ` : ''}

                        <h4>Raw Data</h4>
                        <details>
                          <summary>Input Data</summary>
                          <pre>${JSON.stringify(step.agentExecution.inputData, null, 2)}</pre>
                        </details>
                        <details>
                          <summary>Output Data</summary>
                          <pre>${JSON.stringify(step.agentExecution.outputData, null, 2)}</pre>
                        </details>
                      </div>
                    </div>
                  `).join('')}
                </div>

                <div class="section">
                  <h2>📈 System Metrics</h2>
                  <div class="grid">
                    <div class="card">
                      <div class="metric">${data.data.systemMetrics.memoryUsage}MB</div>
                      <div class="label">Memory Usage</div>
                    </div>
                    <div class="card">
                      <div class="metric">${data.data.systemMetrics.cpuUsage}%</div>
                      <div class="label">CPU Usage</div>
                    </div>
                    <div class="card">
                      <div class="metric">${data.data.systemMetrics.networkLatency}ms</div>
                      <div class="label">Network Latency</div>
                    </div>
                    <div class="card">
                      <div class="metric">${data.data.systemMetrics.cacheEfficiency}%</div>
                      <div class="label">Cache Efficiency</div>
                    </div>
                  </div>
                </div>

                <div class="section">
                  <h2>📄 Raw Session Data</h2>
                  <details>
                    <summary>Complete Analysis Data (JSON)</summary>
                    <pre>${JSON.stringify(data.data, null, 2)}</pre>
                  </details>
                </div>
              </div>

              <script>
                function toggleStep(index) {
                  const content = document.getElementById('step-' + index);
                  content.classList.toggle('expanded');
                }
              </script>
            </body>
          </html>
        `);
        analysisWindow.document.close();
      }
    } catch (err) {
      console.error('Failed to open detailed analysis:', err);
      alert('Failed to load detailed analysis. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-6 w-48 bg-[var(--border-color)] rounded"></div>
            <div className="h-4 w-96 bg-[var(--border-color)] rounded"></div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-16 bg-[var(--border-color)] rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
          <div className="text-center py-8">
            <div className="text-red-400 text-4xl mb-4">❌</div>
            <h3 className="text-lg font-semibold text-red-300 mb-2">
              Failed to Load Results
            </h3>
            <p className="text-red-400 text-sm mb-6">
              {error}
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                Retry
              </button>
              <button
                onClick={onBackToConfiguration}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
              >
                Start New Analysis
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2 flex items-center space-x-2">
              <span>📊</span>
              <span>Analysis Results</span>
            </h3>
            <p className="text-[var(--text-secondary)] text-sm">
              Comprehensive analysis completed for <span className="font-mono">{repository.full_name}</span>
            </p>
            
            {/* Analysis Metadata */}
            <div className="flex items-center space-x-6 mt-3 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-[var(--text-secondary)]">Session:</span>
                <span className="font-mono text-xs text-[var(--text-primary)] bg-[var(--background-color)] px-2 py-1 rounded border">
                  {session.id}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-[var(--text-secondary)]">Duration:</span>
                <span className="text-[var(--text-primary)]">
                  {session.endTime && session.startTime 
                    ? `${Math.round((session.endTime.getTime() - session.startTime.getTime()) / 1000)}s`
                    : 'Unknown'
                  }
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-[var(--text-secondary)]">Completed:</span>
                <span className="text-[var(--text-primary)]">
                  {session.endTime ? new Date(session.endTime).toLocaleString() : 'Now'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Export Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleDownload('json')}
                className="px-3 py-1 text-sm bg-blue-600/20 text-blue-400 rounded border border-blue-500/30 hover:bg-blue-600/30 transition-colors"
                title="Download JSON Report - Machine readable format"
              >
                📄 JSON
              </button>
              <button
                onClick={() => handleDownload('html')}
                className="px-3 py-1 text-sm bg-green-600/20 text-green-400 rounded border border-green-500/30 hover:bg-green-600/30 transition-colors"
                title="Download HTML Report - Interactive web report"
              >
                🌐 HTML
              </button>
              <button
                onClick={() => handleDownload('pdf')}
                className="px-3 py-1 text-sm bg-red-600/20 text-red-400 rounded border border-red-500/30 hover:bg-red-600/30 transition-colors"
                title="Download PDF Report - Printable document"
              >
                📋 PDF
              </button>
              <button
                onClick={() => handleDownload('csv')}
                className="px-3 py-1 text-sm bg-purple-600/20 text-purple-400 rounded border border-purple-500/30 hover:bg-purple-600/30 transition-colors"
                title="Download CSV Report - Spreadsheet format"
              >
                📊 CSV
              </button>
              <button
                onClick={() => handleDownload('detailed-analysis')}
                className="px-3 py-1 text-sm bg-yellow-600/20 text-yellow-400 rounded border border-yellow-500/30 hover:bg-yellow-600/30 transition-colors"
                title="View Detailed Analysis - Comprehensive agent execution details"
              >
                🔬 Detailed
              </button>
            </div>
            
            <button
              onClick={onBackToConfiguration}
              className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg hover:bg-[var(--primary-color)]/90 transition-colors text-sm"
            >
              New Analysis
            </button>
          </div>
        </div>

        {/* Data Source Indicator */}
        {results?.summary?.dataSource && (
          <div className="mt-4 p-3 bg-[var(--background-color)] rounded border border-[var(--border-color)]">
            <div className="flex items-start space-x-3 text-sm">
              <div className="text-blue-400 mt-0.5">ℹ️</div>
              <div>
                <h6 className="font-medium text-[var(--text-primary)] mb-1">Data Source</h6>
                <div className="text-[var(--text-secondary)] space-y-1">
                  <div>
                    Workflow: <span className="font-mono text-xs bg-[var(--card-background-color)] px-2 py-0.5 rounded">
                      {results.summary.dataSource.sessionFormat}
                    </span>
                  </div>
                  <div>
                    Analysis Type: <span className={`font-medium ${
                      results.summary.dataSource.realAnalysis 
                        ? 'text-green-400' 
                        : 'text-yellow-400'
                    }`}>
                      {results.summary.dataSource.realAnalysis 
                        ? 'Real repository analysis with findings' 
                        : 'Clean repository with enhanced recommendations'
                      }
                    </span>
                  </div>
                  {results.summary.dataSource.enhancedRecommendations && (
                    <div className="text-yellow-400">
                      • Enhanced recommendations provided for clean repositories
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Dashboard */}
      {results && (
        <ResultsDashboard 
          results={results}
          onDownload={handleDownload}
        />
      )}

      {/* Actions */}
      <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
        <h4 className="font-semibold text-[var(--text-primary)] mb-3">
          🚀 Next Steps
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-[var(--background-color)] rounded border border-[var(--border-color)]">
            <h5 className="font-medium text-[var(--text-primary)] mb-2 flex items-center space-x-2">
              <span>📊</span>
              <span>Review Results</span>
            </h5>
            <p className="text-sm text-[var(--text-secondary)] mb-3">
              Examine code quality issues, security findings, and test coverage recommendations.
            </p>
            <button 
              onClick={() => handleDownload('detailed-analysis')}
              className="text-sm text-[var(--primary-color)] hover:underline"
            >
              View Detailed Report →
            </button>
          </div>
          
          <div className="p-4 bg-[var(--background-color)] rounded border border-[var(--border-color)]">
            <h5 className="font-medium text-[var(--text-primary)] mb-2 flex items-center space-x-2">
              <span>🔧</span>
              <span>Apply Fixes</span>
            </h5>
            <p className="text-sm text-[var(--text-secondary)] mb-3">
              Auto-generate pull requests with suggested improvements and fixes.
            </p>
            <button 
              onClick={handleApplyFixes}
              className="text-sm text-[var(--primary-color)] hover:underline"
            >
              Generate PR →
            </button>
          </div>
          
          <div className="p-4 bg-[var(--background-color)] rounded border border-[var(--border-color)]">
            <h5 className="font-medium text-[var(--text-primary)] mb-2 flex items-center space-x-2">
              <span>📈</span>
              <span>Track Progress</span>
            </h5>
            <p className="text-sm text-[var(--text-secondary)] mb-3">
              Monitor code quality improvements over time with historical analysis.
            </p>
            <button 
              onClick={handleTrackProgress}
              className="text-sm text-[var(--primary-color)] hover:underline"
            >
              View History →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}