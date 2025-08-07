'use client';

import React, { useEffect, useState } from 'react';
import { CheckIcon, CloseIcon, StopIcon } from '@/components/ui/icons';

export interface AnalysisTask {
  id: string;
  type: 'code-analysis' | 'test-generation' | 'security-scan' | 'report-generation';
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  progress: number;
  result?: Record<string, unknown>;
  error?: string;
  startTime?: Date;
  endTime?: Date;
}

export interface AnalysisSession {
  id: string;
  status: 'initializing' | 'running' | 'completed' | 'failed' | 'cancelled';
  progress: number;
  startTime: Date;
  endTime?: Date;
  tasks: AnalysisTask[];
}

interface ProgressTrackerProps {
  sessionId: string;
  // Stream data received from parent component (useAnalysis)
  streamData?: {
    status: string;
    progress: number;
    currentStep?: any;
    stepProgress?: any;
    debug?: any;
  };
  onComplete?: (results: Record<string, unknown>) => void;
  onError?: (error: string) => void;
  onCancel?: () => void;
}

// Enhanced configuration for all 8 sequential workflow steps
const SEQUENTIAL_STEP_CONFIGS = {
  'Repository Structure & Context Analysis': {
    name: 'Repository Analysis',
    icon: '📁',
    description: 'Analyzing repository structure, files, and dependencies',
    estimatedDuration: '~5 seconds'
  },
  'Code Quality Analysis': {
    name: 'Code Quality Analysis',
    icon: '📊',
    description: 'Deep code analysis with AI - this step takes ~2.3 minutes',
    estimatedDuration: '~2.3 minutes',
    isLongRunning: true
  },
  'Security Vulnerability Scan': {
    name: 'Security Scanning',
    icon: '🛡️',
    description: 'Scanning for security vulnerabilities and issues',
    estimatedDuration: '~1 second'
  },
  'Intelligent Test Generation': {
    name: 'Test Generation',
    icon: '🧪',
    description: 'Generating test cases based on code analysis',
    estimatedDuration: '~1 second'
  },
  'Test Validation': {
    name: 'Test Validation',
    icon: '✅',
    description: 'Validating generated tests for correctness',
    estimatedDuration: '<1 second'
  },
  'Syntax Validation': {
    name: 'Syntax Validation',
    icon: '🔍',
    description: 'Checking code syntax and basic formatting',
    estimatedDuration: '<1 second'
  },
  'Dockerfile Generation': {
    name: 'Dockerfile Generation',
    icon: '🐳',
    description: 'Creating containerization configuration',
    estimatedDuration: '<1 second'
  },
  'Comprehensive Report Generation': {
    name: 'Report Generation',
    icon: '📄',
    description: 'Compiling final analysis report',
    estimatedDuration: '<1 second'
  }
};

// Fallback for legacy task types
const LEGACY_TASK_CONFIGS = {
  'code-analysis': SEQUENTIAL_STEP_CONFIGS['Code Quality Analysis'],
  'security-scan': SEQUENTIAL_STEP_CONFIGS['Security Vulnerability Scan'],
  'test-generation': SEQUENTIAL_STEP_CONFIGS['Intelligent Test Generation'],
  'report-generation': SEQUENTIAL_STEP_CONFIGS['Comprehensive Report Generation']
};

export default function ProgressTracker({ 
  sessionId, 
  streamData,
  onComplete, 
  onError, 
  onCancel 
}: ProgressTrackerProps) {
  const [session, setSession] = useState<AnalysisSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  // Fetch initial session data
  useEffect(() => {
    const fetchSession = async () => {
      try {
        // Use the workflow API endpoint
        const response = await fetch(`/api/agents/workflow?sessionId=${sessionId}`);
        if (!response.ok) throw new Error('Failed to fetch session');
        
        const data = await response.json();
        setSession({
          id: data.sessionId,
          status: data.status,
          progress: data.progress,
          startTime: new Date(), // Will be updated by real-time stream
          endTime: data.endTime ? new Date(data.endTime) : undefined,
          tasks: data.tasks || [] // Initialize with empty array if no tasks yet
        });
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch session:', error);
        onError?.('Failed to load analysis session');
        setLoading(false);
      }
    };

    fetchSession();
  }, [sessionId, onError]);

  // Fetch analysis results and transform for ResultsDashboard
  const fetchAnalysisResults = async () => {
    try {
      const response = await fetch(`/api/agents/results?sessionId=${sessionId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch analysis results');
      }
      
      const data = await response.json();
      
      // Transform API response to ResultsDashboard format
      const transformedResults = transformResultsForDashboard(data);
      onComplete?.(transformedResults);
      
    } catch (error) {
      console.error('Failed to fetch analysis results:', error);
      onError?.('Failed to load analysis results');
    }
  };

  // Transform results from agent orchestrator format to ResultsDashboard format
  const transformResultsForDashboard = (apiResponse: any) => {
    const { results, summary, sessionId } = apiResponse;
    
    // Extract data from agent results
    let codeQuality: any = null;
    let securityScan: any = null;
    let testGeneration: any = null;
    
    // Process results from different agents
    results.forEach((result: any) => {
      const { agentType, data } = result;
      
      switch (agentType) {
        case 'CodeAnalysisAgent':
          if (data?.issues) {
            codeQuality = {
              score: data.score || calculateScoreFromIssues(data.issues),
              issues: data.issues.map((issue: any) => ({
                id: issue.id || `issue-${Math.random()}`,
                severity: issue.severity || 'medium',
                type: issue.type || 'Code Quality',
                message: issue.message || issue.description || 'Issue detected',
                file: issue.file || issue.path || 'unknown',
                line: issue.line,
                suggestion: issue.suggestion || issue.fix
              }))
            };
          }
          break;
          
        case 'SecurityScannerAgent':
          if (data?.vulnerabilities || data?.issues) {
            const vulns = data.vulnerabilities || data.issues || [];
            securityScan = {
              score: data.score || calculateScoreFromIssues(vulns),
              vulnerabilities: vulns.map((vuln: any) => ({
                id: vuln.id || `vuln-${Math.random()}`,
                severity: vuln.severity || 'medium',
                type: vuln.type || 'Security Issue',
                description: vuln.description || vuln.message || 'Security vulnerability detected',
                file: vuln.file || vuln.path || 'unknown',
                recommendation: vuln.recommendation || vuln.fix || 'Review and address this vulnerability'
              }))
            };
          }
          break;
          
        case 'TestGeneratorAgent':
          if (data?.tests || data?.coverage !== undefined) {
            testGeneration = {
              coverage: data.coverage || 0,
              tests: (data.tests || []).map((test: any) => ({
                id: test.id || `test-${Math.random()}`,
                file: test.file || test.path || 'unknown',
                testType: test.testType || test.type || 'Unit Test',
                coverage: test.coverage || 0,
                generated: test.generated !== false
              }))
            };
          }
          break;
      }
    });
    
    // Fallback summary calculations
    const codeIssues: any[] = codeQuality?.issues || [];
    const securityVulns: any[] = securityScan?.vulnerabilities || [];
    const allIssues = [...codeIssues, ...securityVulns];
    
    const criticalIssues = allIssues.filter((i: any) => i.severity === 'critical').length;
    const totalIssues = allIssues.length;
    const testsGenerated = testGeneration?.tests?.length || 0;
    const vulnerabilities = securityVulns.length;
    
    return {
      sessionId,
      summary: {
        overallScore: summary?.overallScore || calculateOverallScore([codeQuality, securityScan, testGeneration]),
        issuesFound: totalIssues,
        criticalIssues,
        testsGenerated,
        vulnerabilities,
        recommendations: summary?.recommendations || Math.max(criticalIssues, Math.floor(totalIssues * 0.6))
      },
      codeQuality,
      securityScan,
      testGeneration,
      reports: [
        { format: 'json' as const, url: `/api/agents/results?sessionId=${sessionId}&format=json` },
        { format: 'pdf' as const, url: `/api/agents/results?sessionId=${sessionId}&format=pdf` }
      ]
    };
  };

  // Helper function to calculate score from issues
  const calculateScoreFromIssues = (issues: any[]) => {
    if (!issues || issues.length === 0) return 100;
    
    const criticalCount = issues.filter(i => i.severity === 'critical').length;
    const highCount = issues.filter(i => i.severity === 'high').length;
    const mediumCount = issues.filter(i => i.severity === 'medium').length;
    
    const penalty = (criticalCount * 25) + (highCount * 15) + (mediumCount * 8);
    return Math.max(0, 100 - penalty);
  };

  // Helper function to calculate overall score
  const calculateOverallScore = (components: any[]) => {
    const scores = components
      .filter(c => c && typeof c.score === 'number')
      .map(c => c.score);
    
    if (scores.length === 0) return 75; // Default score
    return Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
  };

  // Process stream data received from parent useAnalysis hook
  useEffect(() => {
    if (!streamData || loading) return;

    console.log('ProgressTracker processing stream data:', {
      status: streamData.status,
      progress: streamData.progress,
      currentStep: streamData.currentStep?.name,
      stepProgress: streamData.stepProgress,
      debug: streamData.debug
    });

    // Update session based on stream data
    setSession(prev => prev ? {
      ...prev,
      status: streamData.status as 'initializing' | 'running' | 'completed' | 'failed' | 'cancelled',
      progress: streamData.progress,
      // Enhanced task tracking based on enhanced stream data
      tasks: streamData.currentStep ? [{
        id: `step-${streamData.currentStep.stepNumber}`,
        type: streamData.currentStep.name,
        status: streamData.status === 'running' ? 'running' as const : 
                streamData.status === 'completed' ? 'completed' as const : 'pending' as const,
        progress: streamData.progress || 0,
        startTime: new Date(Date.now() - (streamData.currentStep.elapsedTime || 0)),
        endTime: streamData.status === 'completed' ? new Date() : undefined,
        result: {
          stepNumber: streamData.currentStep.stepNumber,
          totalSteps: streamData.currentStep.totalSteps,
          elapsedTime: streamData.currentStep.elapsedTime,
          estimatedRemaining: streamData.currentStep.estimatedRemaining,
          isLongRunning: streamData.currentStep.isLongRunning,
          description: streamData.currentStep.description
        }
      }] : prev.tasks
    } : null);

    // Handle completion
    if (streamData.status === 'completed') {
      setSession(prev => prev ? {
        ...prev,
        status: 'completed' as const,
        progress: 100,
        endTime: new Date(),
        tasks: prev.tasks.map(task => ({
          ...task,
          status: 'completed' as const,
          progress: 100
        }))
      } : null);
      
      // Fetch complete results from the API when analysis completes
      fetchAnalysisResults();
    }
  }, [streamData, loading, onComplete, onError]);

  const handleCancel = async () => {
    if (!sessionId || cancelling) return;
    
    setCancelling(true);
    try {
      // Use the workflow API endpoint for cancellation
      const response = await fetch(`/api/agents/workflow?sessionId=${sessionId}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) throw new Error('Failed to cancel analysis');
      
      setSession(prev => prev ? { ...prev, status: 'cancelled' } : null);
      onCancel?.();
    } catch (error) {
      console.error('Failed to cancel analysis:', error);
    } finally {
      setCancelling(false);
    }
  };

  const formatDuration = (startTime: Date, endTime?: Date) => {
    const end = endTime || new Date();
    const duration = Math.floor((end.getTime() - startTime.getTime()) / 1000);
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckIcon className="text-green-400" />;
      case 'failed': return <CloseIcon className="text-red-400" />;
      case 'running': return <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[var(--primary-color)]"></div>;
      case 'cancelled': return <StopIcon className="text-yellow-400" />;
      default: return <div className="w-4 h-4 rounded-full bg-[var(--border-color)]"></div>;
    }
  };

  if (loading) {
    return (
      <div className="bg-[#181c20] rounded-lg p-6 border border-[var(--border-color)]">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-[var(--border-color)] rounded w-1/3"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-16 bg-[var(--border-color)] rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="bg-[#181c20] rounded-lg p-6 border border-red-500/30 text-center">
        <CloseIcon className="mx-auto text-red-400 mb-2" size={24} />
        <p className="text-red-300">Failed to load analysis session</p>
      </div>
    );
  }

  return (
    <div className="bg-[#181c20] rounded-lg p-6 border border-[var(--border-color)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            {getStatusIcon(session.status)}
            Analysis Progress
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {session.status === 'completed' ? 'Completed' : 
             session.status === 'failed' ? 'Failed' :
             session.status === 'cancelled' ? 'Cancelled' :
             'Running'} • Duration: {formatDuration(session.startTime, session.endTime)}
          </p>
        </div>

        {(session.status === 'running' || session.status === 'initializing') && (
          <button
            onClick={handleCancel}
            disabled={cancelling}
            className="btn-secondary text-sm px-3 py-1 flex items-center gap-2"
          >
            {cancelling ? (
              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current"></div>
            ) : (
              <StopIcon size={14} />
            )}
            {cancelling ? 'Cancelling...' : 'Cancel'}
          </button>
        )}
      </div>

      {/* Overall Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Overall Progress</span>
          <span className="text-sm text-[var(--text-secondary)]">{session.progress}%</span>
        </div>
        <div className="w-full bg-[var(--border-color)] rounded-full h-2">
          <div 
            className="bg-[var(--primary-color)] h-2 rounded-full transition-all duration-300"
            style={{ width: `${session.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Task Progress */}
      <div className="space-y-4">
        <h4 className="font-medium">Analysis Tasks</h4>
        <div className="space-y-3">
          {session.tasks.map((task) => {
            // Enhanced config lookup for sequential workflow steps
            const config = (SEQUENTIAL_STEP_CONFIGS as any)[task.type] || (LEGACY_TASK_CONFIGS as any)[task.type] || {
              name: task.type,
              icon: '⚙️',
              description: 'Processing workflow step...',
              estimatedDuration: 'Unknown'
            };
            
            const taskResult = task.result as any;
            
            return (
              <div key={task.id} className="bg-[#111418] rounded-lg p-4 border border-[var(--border-color)]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(task.status)}
                    <div>
                      <div className="font-medium text-sm flex items-center gap-2">
                        {config.icon} {config.name}
                        {taskResult?.stepNumber && (
                          <span className="text-xs text-[var(--text-secondary)] bg-[var(--border-color)] px-2 py-1 rounded">
                            Step {taskResult.stepNumber}/{taskResult.totalSteps}
                          </span>
                        )}
                        {config.isLongRunning && task.status === 'running' && (
                          <span className="text-xs text-yellow-400 bg-yellow-900/20 px-2 py-1 rounded">
                            Long Running
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {config.description}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] mt-1">
                        Estimated: {config.estimatedDuration}
                        {taskResult?.elapsedTime && (
                          <span className="ml-2">
                            • Elapsed: {Math.round(taskResult.elapsedTime / 1000)}s
                          </span>
                        )}
                        {taskResult?.estimatedRemaining && taskResult.estimatedRemaining > 0 && (
                          <span className="ml-2">
                            • Remaining: ~{Math.round(taskResult.estimatedRemaining / 1000)}s
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {task.progress}%
                  </span>
                </div>

                {/* Enhanced Task Progress Bar with special handling for long-running steps */}
                <div className="w-full bg-[var(--border-color)] rounded-full h-1.5 mb-2">
                  <div 
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      task.status === 'completed' ? 'bg-green-400' :
                      task.status === 'failed' ? 'bg-red-400' :
                      task.status === 'running' ? (
                        config.isLongRunning ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-[var(--primary-color)]'
                      ) :
                      'bg-[var(--border-color)]'
                    }`}
                    style={{ width: `${task.progress}%` }}
                  ></div>
                </div>
                
                {/* Special indicator for Code Quality Analysis (the problematic step 2) */}
                {config.isLongRunning && task.status === 'running' && (
                  <div className="text-xs text-blue-300 bg-blue-900/20 border border-blue-500/30 rounded p-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-400"></div>
                      <span>
                        Deep AI analysis in progress - this typically takes 2-3 minutes for thorough code review
                      </span>
                    </div>
                    {taskResult?.elapsedTime && taskResult.elapsedTime > 30000 && (
                      <div className="mt-1">
                        Progress: {Math.round(task.progress)}% • 
                        Elapsed: {Math.round(taskResult.elapsedTime / 1000)}s
                        {taskResult.estimatedRemaining > 0 && (
                          <> • Remaining: ~{Math.round(taskResult.estimatedRemaining / 1000)}s</>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Task Error */}
                {task.error && (
                  <div className="text-xs text-red-300 bg-red-900/20 border border-red-500/30 rounded p-2">
                    Error: {task.error}
                  </div>
                )}

                {/* Task Result Preview */}
                {task.result && task.status === 'completed' && (
                  <div className="text-xs text-green-300 bg-green-900/20 border border-green-500/30 rounded p-2">
                    ✓ Completed successfully
                    {task.type === 'code-analysis' && task.result && (task.result as any).issues && (
                      <span> • Found {(task.result as any).issues.length} issues</span>
                    )}
                    {task.type === 'security-scan' && task.result && (task.result as any).vulnerabilities && (
                      <span> • Found {(task.result as any).vulnerabilities.length} vulnerabilities</span>
                    )}
                    {task.type === 'test-generation' && task.result && (task.result as any).tests && (
                      <span> • Generated {(task.result as any).tests.length} test cases</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Status Messages */}
      {session.status === 'completed' && (
        <div className="mt-4 p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
          <div className="flex items-center gap-2">
            <CheckIcon className="text-green-400" size={16} />
            <span className="text-green-300 text-sm font-medium">
              Analysis completed successfully!
            </span>
          </div>
        </div>
      )}

      {session.status === 'failed' && (
        <div className="mt-4 p-3 bg-red-900/20 border border-red-500/30 rounded-lg">
          <div className="flex items-center gap-2">
            <CloseIcon className="text-red-400" size={16} />
            <span className="text-red-300 text-sm font-medium">
              Analysis failed. Please try again.
            </span>
          </div>
        </div>
      )}
    </div>
  );
} 