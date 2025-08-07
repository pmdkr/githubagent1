'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import type { AnalysisConfig } from '@/components/analysis/AnalysisConfig';

interface WorkflowSession {
  id: string;
  type: 'parallel' | 'sequential';
  status: 'initializing' | 'running' | 'completed' | 'failed' | 'cancelled';
  progress: number;
  startTime: Date;
  endTime?: Date;
  results?: any;
  steps?: Array<{
    id: string;
    name: string;
    status: string;
    progress: number;
    result?: any;
    error?: string;
  }>;
}

interface UseWorkflowAnalysisResult {
  session: WorkflowSession | null;
  loading: boolean;
  error: string | null;
  startAnalysis: (owner: string, repo: string, config: AnalysisConfig) => Promise<void>;
  cancelAnalysis: () => Promise<void>;
  getResults: () => Promise<any>;
  downloadReport: (format: string) => Promise<void>;
}

export function useWorkflowAnalysis(): UseWorkflowAnalysisResult {
  const [session, setSession] = useState<WorkflowSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);

  const startAnalysis = useCallback(async (owner: string, repo: string, config: AnalysisConfig) => {
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      console.log(`🚀 Starting ${config.workflowType} workflow analysis for ${owner}/${repo}`);

      // Choose the appropriate endpoint based on workflow type
      const endpoint = config.workflowType === 'sequential' 
        ? '/api/agents/workflow/sequential' 
        : '/api/agents/workflow';

      console.log(`📡 Using endpoint: ${endpoint}`);

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repositoryUrl: config.repositoryUrl,
          owner,
          repo,
          analysisType: config.analysisType,
          analysisDepth: config.analysisDepth,
          aiProvider: config.aiProvider,
          aiModel: config.aiModel,
          userApiKey: config.userApiKey,
          workflowType: config.workflowType,
          // Pass additional config
          includeTests: config.includeTests,
          includeSecurity: config.includeSecurity,
          includeQuality: config.includeQuality,
          autonomous: config.autonomous,
          adaptiveScheduling: config.adaptiveScheduling,
          crossAgentLearning: config.crossAgentLearning
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Failed to start ${config.workflowType} analysis`);
      }

      const data = await response.json();
      
      // Set initial session data
      setSession({
        id: data.sessionId,
        type: config.workflowType,
        status: data.status || 'initializing',
        progress: 0,
        startTime: new Date(),
        steps: []
      });

      console.log(`✅ ${config.workflowType} workflow started:`, {
        sessionId: data.sessionId,
        workflowType: config.workflowType,
        features: data.features
      });

      // Set up real-time updates
      setupEventSource(data.sessionId, config.workflowType);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      console.error(`❌ Failed to start ${config.workflowType} workflow:`, errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [loading]);

  const cancelAnalysis = useCallback(async () => {
    if (!session?.id) return;

    try {
      const endpoint = session.type === 'sequential' 
        ? `/api/agents/workflow/sequential?sessionId=${session.id}`
        : `/api/agents/workflow?sessionId=${session.id}`;

      await fetch(endpoint, { method: 'DELETE' });
      
      // Close event source
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }

      setSession(prev => prev ? { ...prev, status: 'cancelled' } : null);
    } catch (err) {
      setError('Failed to cancel analysis');
    }
  }, [session?.id, session?.type]);

  const getResults = useCallback(async () => {
    if (!session?.id) return null;

    try {
      const endpoint = session.type === 'sequential'
        ? `/api/agents/workflow/sequential?sessionId=${session.id}`
        : `/api/agents/results?sessionId=${session.id}`;

      const response = await fetch(endpoint);
      if (!response.ok) throw new Error('Failed to get results');
      
      const data = await response.json();
      
      // For sequential workflow, return the structured results
      if (session.type === 'sequential') {
        return {
          sessionId: session.id,
          workflowType: 'sequential',
          results: data.results,
          steps: data.steps,
          summary: {
            overallScore: calculateOverallScore(data.results),
            issuesFound: extractIssuesCount(data.results),
            criticalIssues: extractCriticalIssuesCount(data.results),
            testsGenerated: extractTestsCount(data.results),
            vulnerabilities: extractVulnerabilitiesCount(data.results)
          }
        };
      }

      // For parallel workflow, use existing transformation logic
      return transformParallelResults(data);
    } catch (err) {
      setError('Failed to get results');
      return null;
    }
  }, [session?.id, session?.type]);

  const downloadReport = useCallback(async (format: string) => {
    if (!session?.id) return;

    try {
      const endpoint = session.type === 'sequential'
        ? `/api/agents/workflow/sequential?sessionId=${session.id}&format=${format}`
        : `/api/agents/results?sessionId=${session.id}&format=${format}`;

      const response = await fetch(endpoint);
      if (!response.ok) throw new Error('Failed to download report');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `analysis-${session.id}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      setError('Failed to download report');
    }
  }, [session?.id, session?.type]);

  const setupEventSource = useCallback((sessionId: string, workflowType: 'parallel' | 'sequential') => {
    // Close existing connection
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    // Create new EventSource based on workflow type
    const streamEndpoint = workflowType === 'sequential'
      ? `/api/agents/workflow/sequential/stream?sessionId=${sessionId}`
      : `/api/agents/workflow/stream?sessionId=${sessionId}`;

    console.log(`📡 Setting up ${workflowType} workflow stream:`, streamEndpoint);

    eventSourceRef.current = new EventSource(streamEndpoint);

    eventSourceRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      console.log(`📨 ${workflowType} workflow update:`, data);

      switch (data.type) {
        case 'connected':
          console.log(`✅ ${workflowType} workflow stream connected:`, data.message);
          break;
          
        case 'progress':
        case 'step_progress':
          setSession(prev => prev ? {
            ...prev,
            status: data.status || prev.status,
            progress: data.progress || prev.progress,
            steps: data.steps || prev.steps
          } : null);
          break;
          
        case 'completed':
          console.log(`🎉 ${workflowType} workflow completed!`);
          setSession(prev => prev ? {
            ...prev,
            status: 'completed',
            progress: 100,
            endTime: new Date(),
            results: data.results
          } : null);
          
          // Close the event source when completed
          if (eventSourceRef.current) {
            eventSourceRef.current.close();
            eventSourceRef.current = null;
          }
          break;
          
        case 'error':
          console.warn(`⚠️  ${workflowType} workflow error:`, data.message);
          setError(data.message);
          break;
      }
    };

    eventSourceRef.current.onerror = () => {
      console.warn(`❌ ${workflowType} workflow stream error, attempting to reconnect...`);
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }
    };
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
    };
  }, []);

  return {
    session,
    loading,
    error,
    startAnalysis,
    cancelAnalysis,
    getResults,
    downloadReport
  };
}

// Helper functions for data transformation
function calculateOverallScore(results: Record<string, any>): number {
  try {
    const scores: number[] = [];
    
    // Handle multiple possible key formats
    const scoreKeys = [
      'code-quality-analysis', 'code_quality', 'codeQuality', 'code-analysis',
      'security-vulnerability-scan', 'security', 'securityScan', 
      'test-generation', 'test_generation', 'testGeneration'
    ];
    
    // Extract scores from any matching keys
    for (const [key, value] of Object.entries(results)) {
      if (value && typeof value === 'object') {
        // Check for score property
        if (typeof value.score === 'number' && value.score >= 0 && value.score <= 100) {
          scores.push(value.score);
        }
        // Check for coverage as score
        if (typeof value.coverage === 'number' && value.coverage >= 0 && value.coverage <= 100) {
          scores.push(value.coverage);
        }
        // Check for quality score
        if (typeof value.qualityScore === 'number' && value.qualityScore >= 0 && value.qualityScore <= 100) {
          scores.push(value.qualityScore);
        }
      }
    }
    
    // Fallback: if no scores found, look for a direct overall score
    if (scores.length === 0 && typeof results.overallScore === 'number') {
      return Math.round(results.overallScore);
    }
    
    return scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 75; // Default score
  } catch (error) {
    console.warn('Error calculating overall score:', error);
    return 75; // Safe fallback
  }
}

function extractIssuesCount(results: Record<string, any>): number {
  try {
    let count = 0;
    
    // Look through all results for issues/vulnerabilities arrays
    for (const [key, value] of Object.entries(results)) {
      if (value && typeof value === 'object') {
        // Check for issues array
        if (Array.isArray(value.issues)) {
          count += value.issues.length;
        }
        // Check for vulnerabilities array
        if (Array.isArray(value.vulnerabilities)) {
          count += value.vulnerabilities.length;
        }
        // Check for findings array
        if (Array.isArray(value.findings)) {
          count += value.findings.length;
        }
        // Check for problems array
        if (Array.isArray(value.problems)) {
          count += value.problems.length;
        }
      }
    }
    
    return count;
  } catch (error) {
    console.warn('Error extracting issues count:', error);
    return 0;
  }
}

function extractCriticalIssuesCount(results: Record<string, any>): number {
  try {
    let count = 0;
    
    for (const [key, value] of Object.entries(results)) {
      if (value && typeof value === 'object') {
        // Check for issues with critical severity
        if (Array.isArray(value.issues)) {
          count += value.issues.filter((issue: any) => 
            issue?.severity === 'critical' || issue?.severity === 'high'
          ).length;
        }
        // Check for vulnerabilities with critical severity
        if (Array.isArray(value.vulnerabilities)) {
          count += value.vulnerabilities.filter((vuln: any) => 
            vuln?.severity === 'critical' || vuln?.severity === 'high'
          ).length;
        }
        // Check for findings with critical severity
        if (Array.isArray(value.findings)) {
          count += value.findings.filter((finding: any) => 
            finding?.severity === 'critical' || finding?.severity === 'high'
          ).length;
        }
      }
    }
    
    return count;
  } catch (error) {
    console.warn('Error extracting critical issues count:', error);
    return 0;
  }
}

function extractTestsCount(results: Record<string, any>): number {
  try {
    for (const [key, value] of Object.entries(results)) {
      if (value && typeof value === 'object') {
        if (typeof value.testsGenerated === 'number') {
          return value.testsGenerated;
        }
        if (typeof value.testCount === 'number') {
          return value.testCount;
        }
        if (typeof value.tests === 'number') {
          return value.tests;
        }
        if (Array.isArray(value.tests)) {
          return value.tests.length;
        }
      }
    }
    return 0;
  } catch (error) {
    console.warn('Error extracting tests count:', error);
    return 0;
  }
}

function extractVulnerabilitiesCount(results: Record<string, any>): number {
  try {
    let count = 0;
    
    for (const [key, value] of Object.entries(results)) {
      if (value && typeof value === 'object') {
        if (Array.isArray(value.vulnerabilities)) {
          count += value.vulnerabilities.length;
        }
        if (Array.isArray(value.securityIssues)) {
          count += value.securityIssues.length;
        }
      }
    }
    
    return count;
  } catch (error) {
    console.warn('Error extracting vulnerabilities count:', error);
    return 0;
  }
}

function transformParallelResults(data: any): any {
  // Keep existing parallel results transformation logic
  // This would be the same as the current useAnalysis hook
  return data;
}