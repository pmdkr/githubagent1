'use client';

import { GitHubRepository } from '@/types/auth';
import { AnalysisSession } from '@/hooks/useAnalysis';
import type { AnalysisConfig } from '@/components/analysis/AnalysisConfig';
import ProgressTracker from '@/components/analysis/ProgressTracker';

interface AnalysisExecutionPanelProps {
  repository: GitHubRepository;
  config: AnalysisConfig;
  session: AnalysisSession | null;
  // Stream data from useAnalysis hook
  streamData?: {
    status: string;
    progress: number;
    currentStep?: any;
    stepProgress?: any;
    debug?: any;
  };
  onComplete: (results: any) => void;
  onCancel: () => void;
  onViewResults: () => void;
}

export function AnalysisExecutionPanel({ 
  repository, 
  config, 
  session, 
  streamData,
  onComplete, 
  onCancel,
  onViewResults 
}: AnalysisExecutionPanelProps) {
  const handleError = (error: string) => {
    console.error('Analysis error:', error);
  };

  return (
    <div className="space-y-6">
      {/* Analysis Overview */}
      <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
              🔄 Analysis in Progress
            </h3>
            <p className="text-[var(--text-secondary)] text-sm">
              AI-powered analysis of <span className="font-mono">{repository.full_name}</span>
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={onCancel}
              className="px-3 py-1 text-sm bg-red-600/20 text-red-400 rounded border border-red-500/30 hover:bg-red-600/30 transition-colors"
            >
              Cancel
            </button>
            {session?.status === 'completed' && (
              <button
                onClick={onViewResults}
                className="px-3 py-1 text-sm bg-green-600/20 text-green-400 rounded border border-green-500/30 hover:bg-green-600/30 transition-colors"
              >
                View Results
              </button>
            )}
          </div>
        </div>

        {/* Configuration Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="space-y-1">
            <span className="text-[var(--text-secondary)]">AI Provider</span>
            <div className="font-medium text-[var(--text-primary)]">
              {config.aiProvider} ({config.aiModel})
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-[var(--text-secondary)]">Analysis Type</span>
            <div className="font-medium text-[var(--text-primary)] capitalize">
              {config.analysisType}
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-[var(--text-secondary)]">Depth</span>
            <div className="font-medium text-[var(--text-primary)] capitalize">
              {config.analysisDepth}
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-[var(--text-secondary)]">Focus Areas</span>
            <div className="font-medium text-[var(--text-primary)]">
              {config.focusAreas?.length || 0} selected
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Progress Tracker */}
      {session && (
        <ProgressTracker
          sessionId={session.id}
          streamData={streamData}
          onComplete={onComplete}
          onError={handleError}
          onCancel={onCancel}
        />
      )}

      {/* Analysis Information */}
      <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
        <h4 className="font-semibold text-[var(--text-primary)] mb-3">
          📋 What's Being Analyzed
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-[var(--text-primary)] mb-2 flex items-center space-x-2">
              <span>🔍</span>
              <span>Analysis Steps</span>
            </h5>
            <ul className="space-y-1 text-sm text-[var(--text-secondary)]">
              <li>• Repository structure analysis (~5 seconds)</li>
              <li>• Deep code quality review (~2.3 minutes)</li>
              <li>• Security vulnerability scanning (~1 second)</li>
              <li>• Intelligent test generation (~1 second)</li>
              <li>• Test validation and syntax check</li>
              <li>• Dockerfile generation</li>
              <li>• Comprehensive report compilation</li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-medium text-[var(--text-primary)] mb-2 flex items-center space-x-2">
              <span>🎯</span>
              <span>Focus Areas</span>
            </h5>
            <div className="flex flex-wrap gap-2">
              {config.focusAreas?.map(area => (
                <span
                  key={area}
                  className="px-2 py-1 bg-[var(--primary-color)]/20 text-[var(--primary-color)] text-xs rounded border border-[var(--primary-color)]/30"
                >
                  {area.replace('-', ' ')}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Progress Insights */}
        {session?.status === 'running' && (
          <div className="mt-4 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
            <div className="flex items-start space-x-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-400 mt-0.5"></div>
              <div>
                <h6 className="font-medium text-blue-300 mb-1">Analysis In Progress</h6>
                <p className="text-blue-200 text-sm">
                  The AI is performing a comprehensive analysis of your repository. 
                  The Code Quality Analysis step typically takes the longest (~2.3 minutes) 
                  as it involves deep code review and pattern analysis.
                </p>
              </div>
            </div>
          </div>
        )}

        {session?.status === 'completed' && (
          <div className="mt-4 p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
            <div className="flex items-start space-x-3">
              <div className="text-green-400 mt-0.5">✅</div>
              <div>
                <h6 className="font-medium text-green-300 mb-1">Analysis Complete!</h6>
                <p className="text-green-200 text-sm">
                  Your repository analysis is complete. Review the results to see 
                  code quality insights, security findings, and improvement recommendations.
                </p>
              </div>
            </div>
          </div>
        )}

        {session?.status === 'failed' && (
          <div className="mt-4 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
            <div className="flex items-start space-x-3">
              <div className="text-red-400 mt-0.5">❌</div>
              <div>
                <h6 className="font-medium text-red-300 mb-1">Analysis Failed</h6>
                <p className="text-red-200 text-sm">
                  The analysis encountered an error. Please try again or contact support 
                  if the issue persists.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}