'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import type { AnalysisConfig } from '@/components/analysis/AnalysisConfig';

export interface AnalysisSession {
  id: string;
  status: 'initializing' | 'running' | 'completed' | 'failed' | 'cancelled';
  progress: number;
  startTime: Date;
  endTime?: Date;
  tasks: Array<{
    id: string;
    type: string;
    status: string;
    progress: number;
    result?: any;
    error?: string;
  }>;
}

interface UseAnalysisResult {
  session: AnalysisSession | null;
  loading: boolean;
  error: string | null;
  // Stream data for ProgressTracker
  streamData?: {
    status: string;
    progress: number;
    currentStep?: any;
    stepProgress?: any;
    debug?: any;
  };
  startAnalysis: (owner: string, repo: string, config: AnalysisConfig) => Promise<void>;
  cancelAnalysis: () => Promise<void>;
  getResults: (sessionId?: string) => Promise<any>;
  downloadReport: (format: string) => Promise<void>;
}

export function useAnalysis(): UseAnalysisResult {
  const [session, setSession] = useState<AnalysisSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [streamData, setStreamData] = useState<{
    status: string;
    progress: number;
    currentStep?: any;
    stepProgress?: any;
    debug?: any;
  } | undefined>(undefined);
  const eventSourceRef = useRef<EventSource | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 5;
  const reconnectDelay = useRef(1000); // Start with 1 second, exponential backoff

  const startAnalysis = useCallback(async (owner: string, repo: string, config: AnalysisConfig) => {
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      // Use the new workflow API endpoint that connects to AgentWorkflowInitializer
      const response = await fetch('/api/agents/workflow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repositoryUrl: config.repositoryUrl,
          owner,
          repo,
          analysisType: config.analysisType,
          aiProvider: config.aiProvider,
          aiModel: config.aiModel,
          userApiKey: config.userApiKey
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to start analysis');
      }

      const data = await response.json();
      
      // CRITICAL: Session ID unification - ensure exact ID consistency
      const unifiedSessionId = data.sessionId;
      
      // Enhanced logging for session tracking
      console.log('Analysis started with unified session ID:', {
        sessionId: unifiedSessionId,
        format: unifiedSessionId.startsWith('seq-') ? 'sequential' : 'agent-orchestrator',
        timestamp: new Date().toISOString()
      });
      
      // Set initial session data
      setSession({
        id: unifiedSessionId,
        status: data.status || 'initializing',
        progress: 0,
        startTime: new Date(),
        tasks: []
      });

      // Set up real-time updates using the workflow stream endpoint with unified session ID
      setupEventSource(unifiedSessionId, false);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [loading]);

  const cancelAnalysis = useCallback(async () => {
    if (!session?.id) return;

    try {
      // Use the workflow API endpoint for cancellation
      await fetch(`/api/agents/workflow?sessionId=${session.id}`, {
        method: 'DELETE'
      });
      
      // Properly cleanup EventSource and timeouts to prevent memory leaks
      cleanupEventSource();

      setSession(prev => prev ? { ...prev, status: 'cancelled' } : null);
    } catch (err) {
      setError('Failed to cancel analysis');
    }
  }, [session?.id]);

  // Enhanced cleanup function to prevent memory leaks
  const cleanupEventSource = useCallback(() => {
    // Clear reconnection timeout
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    
    // Close EventSource connection
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }
    
    // Reset reconnection state
    reconnectAttempts.current = 0;
    reconnectDelay.current = 1000;
  }, []);

  const getResults = useCallback(async (sessionId?: string) => {
    const targetSessionId = sessionId || session?.id;
    if (!targetSessionId) return null;

    try {
      const response = await fetch(`/api/agents/results?sessionId=${targetSessionId}`);
      if (!response.ok) throw new Error('Failed to get results');
      
      const data = await response.json();
      
      // Transform the results to match ResultsDashboard format
      // This is similar to the transformation in ProgressTracker but as a separate utility
      return transformAPIResultsForDashboard(data);
    } catch (err) {
      setError('Failed to get results');
      return null;
    }
  }, [session?.id]);

  // Utility function to transform API results (similar to ProgressTracker)
  const transformAPIResultsForDashboard = (apiResponse: any) => {
    const { results, summary, sessionId } = apiResponse;
    
    if (!results || !Array.isArray(results)) {
      return null; // No results available
    }
    
    // Process agent results similar to ProgressTracker
    let codeQuality: any = null;
    let securityScan: any = null;
    let testGeneration: any = null;
    
    results.forEach((result: any) => {
      const { agentType, data } = result;
      
      // Match agent types by checking if they contain the expected pattern
      if (agentType?.includes('code-analysis')) {
        // CodeAnalysisAgent results
        codeQuality = {
          score: data?.score || 0,
          issues: (data?.issues || []).map((issue: any) => ({
            id: issue.id || `issue-${Math.random()}`,
            severity: issue.severity || 'medium',
            type: issue.type || 'Code Quality',
            message: issue.message || issue.description || 'Issue detected',
            file: issue.file || issue.path || 'unknown',
            line: issue.line,
            suggestion: issue.suggestion || issue.fix
          }))
        };
      } else if (agentType?.includes('security-scan')) {
        // SecurityScannerAgent results  
        const vulns = data?.vulnerabilities || data?.dependencies || [];
        securityScan = {
          score: data?.score || 0,
          vulnerabilities: vulns.map((vuln: any) => ({
            id: vuln.id || `vuln-${Math.random()}`,
            severity: vuln.severity || 'medium',
            type: vuln.type || 'Security Issue',
            description: vuln.description || vuln.vulnerability || vuln.message || 'Security vulnerability detected',
            file: vuln.file || vuln.path || vuln.package || 'unknown',
            recommendation: vuln.recommendation || vuln.fix || 'Review and address this vulnerability'
          }))
        };
      } else if (agentType?.includes('test-generation')) {
        // TestGeneratorAgent results
        const testsData = data?.testFiles || data?.tests || [];
        testGeneration = {
          coverage: data?.coverageImprovement || data?.coverage || 0,
          tests: testsData.map((test: any) => ({
            id: test.id || `test-${Math.random()}`,
            file: test.file || test.path || test.name || 'unknown',
            testType: test.testType || test.type || 'Unit Test',
            coverage: test.coverage || 0,
            generated: test.generated !== false
          }))
        };
      }
    });
    
    // Calculate summary from actual data
    const codeIssues: any[] = codeQuality?.issues || [];
    const securityVulns: any[] = securityScan?.vulnerabilities || [];
    const allIssues = [...codeIssues, ...securityVulns];
    
    const criticalIssues = allIssues.filter((i: any) => i.severity === 'critical').length;
    const totalIssues = allIssues.length;
    const testsGenerated = testGeneration?.tests?.length || 0;
    const vulnerabilities = securityVulns.length;
    
    // CRITICAL FIX: Prioritize backend's calculated overall score
    // The backend (sequential workflow) has more sophisticated scoring logic
    const overallScore = summary?.overallScore || (() => {
      // Fallback calculation only if backend doesn't provide a score
      const scores = [
        codeQuality?.score,
        securityScan?.score,
        testGeneration ? (testGeneration.coverage || 0) : 0
      ].filter(score => score !== undefined && score !== null && score > 0);
      
      // If we have valid scores, average them; otherwise use a reasonable default
      return scores.length > 0 
        ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
        : 75; // Default good score for completed analysis
    })();
    
    return {
      sessionId,
      summary: {
        overallScore,
        issuesFound: totalIssues,
        criticalIssues,
        testsGenerated,
        vulnerabilities,
        recommendations: Math.max(criticalIssues, Math.floor(totalIssues * 0.6))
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

  const downloadReport = useCallback(async (format: string, repository?: any) => {
    if (!session?.id) return;

    try {
      // Use the new report generation API
      const response = await fetch('/api/reports/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          sessionId: session.id,
          format,
          repository: repository || {
            name: 'Unknown',
            owner: 'Unknown',
            html_url: ''
          }
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate report');
      }

      // Get filename from response headers or generate one
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = `analysis-${session.id}.${format}`;
      
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="(.+)"/);
        if (filenameMatch) {
          filename = filenameMatch[1];
        }
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      console.log(`Report downloaded: ${filename} (${format})`);
    } catch (err) {
      console.error('Download failed:', err);
      setError(err instanceof Error ? err.message : 'Failed to download report');
    }
  }, [session?.id]);

  const setupEventSource = useCallback((sessionId: string, isReconnect = false) => {
    // Clear any existing cleanup
    cleanupEventSource();

    // Don't reconnect if we've exceeded max attempts
    if (isReconnect && reconnectAttempts.current >= maxReconnectAttempts) {
      console.warn('Max reconnection attempts reached, giving up');
      setError('Connection lost. Please refresh the page to continue monitoring.');
      return;
    }

    if (isReconnect) {
      reconnectAttempts.current++;
      console.log(`EventSource reconnection attempt ${reconnectAttempts.current}/${maxReconnectAttempts}`);
    }

    try {
      // Create new EventSource for real-time updates using workflow stream endpoint
      eventSourceRef.current = new EventSource(`/api/agents/workflow/stream?sessionId=${sessionId}`);

      eventSourceRef.current.onopen = () => {
        console.log('EventSource connection opened');
        // Reset reconnection state on successful connection
        reconnectAttempts.current = 0;
        reconnectDelay.current = 1000;
        setError(null); // Clear any previous connection errors
      };

      eventSourceRef.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          // Performance optimization: reduce logging in production
          if (process.env.NODE_ENV === 'development') {
            console.log('Stream message received:', {
              type: data.type,
              sessionId: data.sessionId,
              status: data.status,
              progress: data.progress,
              currentStep: data.currentStep?.name,
              stepProgress: data.stepProgress
            });
          }
          
          switch (data.type) {
            case 'connected':
              console.log('Real-time stream connected:', data.message);
              break;
              
            case 'progress':
              // Performance optimization: batch state updates
              setStreamData({
                status: data.status,
                progress: data.progress,
                currentStep: data.currentStep,
                stepProgress: data.stepProgress,
                debug: data.debug
              });
              
              // Optimized session state update with debouncing for performance
              setSession(prev => {
                if (!prev) return null;
                
                // Only update if values actually changed to prevent unnecessary re-renders
                if (prev.status === data.status && prev.progress === data.progress) {
                  return prev;
                }
                
                return {
                  ...prev,
                  status: data.status,
                  progress: data.progress,
                  // Enhanced task tracking based on step progress
                  tasks: data.stepProgress ? [{
                    id: 'current-step',
                    type: data.currentStep?.name || 'workflow',
                    status: data.status === 'running' ? 'running' : data.status,
                    progress: data.progress,
                    result: data.currentStep ? {
                      stepNumber: data.currentStep.stepNumber,
                      totalSteps: data.currentStep.totalSteps,
                      elapsedTime: data.currentStep.elapsedTime,
                      estimatedRemaining: data.currentStep.estimatedRemaining
                    } : undefined
                  }] : prev.tasks
                };
              });
              break;
              
            case 'completed':
              console.log('Analysis completed, closing stream');
              setSession(prev => prev ? {
                ...prev,
                status: data.status,
                progress: 100,
                endTime: new Date()
              } : null);
              
              // Proper cleanup on completion
              cleanupEventSource();
              break;
              
            case 'heartbeat':
              // Heartbeat received, connection is alive (reduced logging)
              if (process.env.NODE_ENV === 'development') {
                console.debug('Stream heartbeat received');
              }
              break;
              
            case 'error':
              console.warn('Stream error:', data.message);
              // Don't set session to failed for temporary errors, but track them
              if (data.fatal) {
                setError(`Analysis error: ${data.message}`);
                cleanupEventSource();
              }
              break;
          }
        } catch (parseError) {
          console.error('Failed to parse EventSource message:', parseError);
          // Don't break the connection for parse errors
        }
      };

      eventSourceRef.current.onerror = (error) => {
        console.warn('EventSource connection error:', error);
        
        // Check if this is a permanent failure
        if (eventSourceRef.current?.readyState === EventSource.CLOSED) {
          console.log('EventSource permanently closed');
          cleanupEventSource();
          return;
        }
        
        // Attempt to reconnect with exponential backoff
        const shouldReconnect = reconnectAttempts.current < maxReconnectAttempts;
        
        if (shouldReconnect) {
          const delay = reconnectDelay.current;
          console.log(`Scheduling reconnection in ${delay}ms...`);
          
          reconnectTimeoutRef.current = setTimeout(() => {
            setupEventSource(sessionId, true);
          }, delay);
          
          // Exponential backoff with jitter
          reconnectDelay.current = Math.min(delay * 2 + Math.random() * 1000, 30000);
        } else {
          setError('Connection lost after multiple attempts. Please refresh to continue monitoring.');
          cleanupEventSource();
        }
      };
      
    } catch (error) {
      console.error('Failed to create EventSource:', error);
      setError('Failed to establish real-time connection');
    }
  }, [cleanupEventSource]);

  // Enhanced cleanup on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      cleanupEventSource();
    };
  }, [cleanupEventSource]);

  return {
    session,
    loading,
    error,
    streamData,
    startAnalysis,
    cancelAnalysis,
    getResults,
    downloadReport
  };
} 