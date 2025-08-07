/**
 * Unified Metrics Aggregation Utility
 * 
 * This module provides a single source of truth for calculating and aggregating
 * workflow metrics across all API endpoints to prevent inconsistencies.
 */

export interface WorkflowMetrics {
  overallScore: number;
  issuesFound: number;
  criticalIssues: number;
  testsGenerated: number;
  vulnerabilities: number;
  recommendations: number;
  totalTokens: number;
  totalCost: number;
  executionTime: number;
  confidence: number;
}

export interface StepMetrics {
  tokensUsed: number;
  apiCalls: number;
  cacheHits: number;
  processingTime: number;
  confidence: number;
}

export interface AgentMetrics {
  totalTokens: number;
  totalCost: number;
  responseTime: number;
  apiErrors: number;
  successRate: number;
}

// Token usage estimates based on actual step analysis
const STEP_TOKEN_ESTIMATES = {
  'Repository Structure & Context Analysis': 1200,
  'Code Quality Analysis': 8500, // The long-running step
  'Security Vulnerability Scan': 2800,
  'Intelligent Test Generation': 3200,
  'Test Validation': 800,
  'Syntax Validation': 600,
  'Dockerfile Generation': 1500,
  'Comprehensive Report Generation': 2400
} as const;

// API call estimates based on step complexity
const STEP_API_CALL_ESTIMATES = {
  'Repository Structure & Context Analysis': 2,
  'Code Quality Analysis': 12, // Multiple analysis passes
  'Security Vulnerability Scan': 6,
  'Intelligent Test Generation': 8,
  'Test Validation': 3,
  'Syntax Validation': 2,
  'Dockerfile Generation': 4,
  'Comprehensive Report Generation': 5
} as const;

// Cache hit estimates based on step type
const STEP_CACHE_ESTIMATES = {
  'Repository Structure & Context Analysis': 3,
  'Code Quality Analysis': 2, // Less cacheable due to deep analysis
  'Security Vulnerability Scan': 4,
  'Intelligent Test Generation': 1,
  'Test Validation': 5,
  'Syntax Validation': 6,
  'Dockerfile Generation': 3,
  'Comprehensive Report Generation': 2
} as const;

// Confidence base values by step type
const STEP_CONFIDENCE_BASE = {
  'Repository Structure & Context Analysis': 0.95,
  'Code Quality Analysis': 0.88, // Complex analysis, slightly lower confidence
  'Security Vulnerability Scan': 0.92,
  'Intelligent Test Generation': 0.85,
  'Test Validation': 0.98,
  'Syntax Validation': 0.99,
  'Dockerfile Generation': 0.90,
  'Comprehensive Report Generation': 0.93
} as const;

// Expected execution times for confidence calculation
const STEP_EXPECTED_TIME = {
  'Repository Structure & Context Analysis': 4000,
  'Code Quality Analysis': 168000,
  'Security Vulnerability Scan': 500,
  'Intelligent Test Generation': 200,
  'Test Validation': 100,
  'Syntax Validation': 100,
  'Dockerfile Generation': 100,
  'Comprehensive Report Generation': 100
} as const;

/**
 * Extract real token usage from step data with consistent logic
 */
export function extractTokenUsage(step: any, workflowSession: any): number {
  const stepResult = workflowSession.results?.get(step.id);
  
  // Try to extract real token usage from various sources
  if (stepResult?.tokenUsage) return stepResult.tokenUsage;
  if (stepResult?.aiProviderUsage?.totalTokens) return stepResult.aiProviderUsage.totalTokens;
  if (stepResult?.agentTask?.tokensUsed) return stepResult.agentTask.tokensUsed;
  if (stepResult?.metrics?.tokensUsed) return stepResult.metrics.tokensUsed;
  
  // Use consistent estimates based on step type and status
  const baseEstimate = STEP_TOKEN_ESTIMATES[step.name as keyof typeof STEP_TOKEN_ESTIMATES] || 1000;
  
  if (step.status === 'completed') {
    return baseEstimate;
  } else if (step.status === 'running' && step.startTime) {
    const elapsed = Date.now() - step.startTime.getTime();
    const estimatedDuration = STEP_EXPECTED_TIME[step.name as keyof typeof STEP_EXPECTED_TIME] || 5000;
    const progress = Math.min(0.9, elapsed / estimatedDuration); // Cap at 90% until completion
    return Math.round(baseEstimate * progress);
  }
  
  return 0;
}

/**
 * Extract real API call count with consistent logic
 */
export function extractApiCalls(step: any, workflowSession: any): number {
  const stepResult = workflowSession.results?.get(step.id);
  
  if (stepResult?.apiCalls) return stepResult.apiCalls;
  if (stepResult?.metrics?.apiCalls) return stepResult.metrics.apiCalls;
  
  const estimate = STEP_API_CALL_ESTIMATES[step.name as keyof typeof STEP_API_CALL_ESTIMATES] || 1;
  return step.status === 'completed' ? estimate : Math.floor(estimate * 0.5);
}

/**
 * Extract real cache hits with consistent logic
 */
export function extractCacheHits(step: any, workflowSession: any): number {
  const stepResult = workflowSession.results?.get(step.id);
  
  if (stepResult?.cacheHits) return stepResult.cacheHits;
  if (stepResult?.metrics?.cacheHits) return stepResult.metrics.cacheHits;
  
  const estimate = STEP_CACHE_ESTIMATES[step.name as keyof typeof STEP_CACHE_ESTIMATES] || 0;
  return step.status === 'completed' ? estimate : Math.floor(estimate * 0.3);
}

/**
 * Calculate confidence with consistent logic
 */
export function calculateConfidence(step: any, workflowSession: any): number {
  const stepResult = workflowSession.results?.get(step.id);
  
  if (stepResult?.confidence) return stepResult.confidence;
  if (stepResult?.metrics?.confidence) return stepResult.metrics.confidence;
  
  if (step.status === 'completed') {
    const executionTime = step.endTime && step.startTime 
      ? step.endTime.getTime() - step.startTime.getTime() 
      : 0;
    
    const baseConfidence = STEP_CONFIDENCE_BASE[step.name as keyof typeof STEP_CONFIDENCE_BASE] || 0.85;
    const expected = STEP_EXPECTED_TIME[step.name as keyof typeof STEP_EXPECTED_TIME] || 5000;
    const timeRatio = executionTime / expected;
    
    // Adjust confidence based on execution time
    let timeConfidenceAdjustment = 0;
    if (timeRatio >= 0.5 && timeRatio <= 2.0) {
      timeConfidenceAdjustment = 0.02; // Boost for reasonable timing
    } else if (timeRatio < 0.3 || timeRatio > 3.0) {
      timeConfidenceAdjustment = -0.05; // Reduce for unusual timing
    }
    
    return Math.min(0.99, Math.max(0.6, baseConfidence + timeConfidenceAdjustment));
  } else if (step.status === 'running') {
    return 0.5;
  } else if (step.status === 'failed') {
    return 0.1;
  }
  
  return 0.75;
}

/**
 * Calculate step metrics with consistent logic
 */
export function calculateStepMetrics(step: any, workflowSession: any): StepMetrics {
  return {
    tokensUsed: extractTokenUsage(step, workflowSession),
    apiCalls: extractApiCalls(step, workflowSession),
    cacheHits: extractCacheHits(step, workflowSession),
    processingTime: step.endTime && step.startTime 
      ? step.endTime.getTime() - step.startTime.getTime() 
      : 0,
    confidence: calculateConfidence(step, workflowSession)
  };
}

/**
 * Aggregate workflow metrics from sequential workflow session
 */
export function aggregateWorkflowMetrics(workflowSession: any): WorkflowMetrics {
  if (!workflowSession) {
    return {
      overallScore: 75,
      issuesFound: 0,
      criticalIssues: 0,
      testsGenerated: 0,
      vulnerabilities: 0,
      recommendations: 0,
      totalTokens: 0,
      totalCost: 0,
      executionTime: 0,
      confidence: 0
    };
  }

  let totalTokens = 0;
  let totalApiCalls = 0;
  let totalCacheHits = 0;
  let totalExecutionTime = 0;
  let totalConfidence = 0;
  let completedSteps = 0;

  // Calculate step-level metrics
  if (workflowSession.steps) {
    for (const step of workflowSession.steps) {
      const stepMetrics = calculateStepMetrics(step, workflowSession);
      totalTokens += stepMetrics.tokensUsed;
      totalApiCalls += stepMetrics.apiCalls;
      totalCacheHits += stepMetrics.cacheHits;
      totalExecutionTime += stepMetrics.processingTime;
      
      if (step.status === 'completed') {
        totalConfidence += stepMetrics.confidence;
        completedSteps++;
      }
    }
  }

  // Extract analysis results from workflow results
  let issuesFound = 0;
  let criticalIssues = 0;
  let testsGenerated = 0;
  let vulnerabilities = 0;
  let recommendations = 1; // Default recommendation

  if (workflowSession.results) {
    for (const [key, value] of workflowSession.results.entries()) {
      const result = value as any;
      
      // Code quality issues
      if (key.includes('code-quality') || key.includes('aggregated-analysis')) {
        const codeQuality = result.codeQuality || result;
        if (codeQuality.issues && Array.isArray(codeQuality.issues)) {
          issuesFound += codeQuality.issues.length;
          criticalIssues += codeQuality.issues.filter((i: any) => i.severity === 'critical').length;
        }
      }

      // Security vulnerabilities
      if (key.includes('security') || result.vulnerabilities) {
        const security = result.security || result;
        const vulnCount = security.vulnerabilities?.length || result.vulnerabilities || 0;
        vulnerabilities += vulnCount;
        issuesFound += vulnCount;
        if (vulnCount > 2) criticalIssues += Math.floor(vulnCount / 3);
      }

      // Test generation
      if (key.includes('test') || result.testsGenerated) {
        const testCount = result.testsGenerated || result.tests?.length || 0;
        testsGenerated += testCount;
      }
    }
  }

  // Calculate overall score based on various factors
  const baseScore = 85;
  let scoreAdjustment = 0;
  
  // Penalize for issues
  scoreAdjustment -= Math.min(20, issuesFound * 2);
  scoreAdjustment -= Math.min(15, criticalIssues * 5);
  scoreAdjustment -= Math.min(10, vulnerabilities * 3);
  
  // Reward for tests
  if (testsGenerated > 5) scoreAdjustment += 5;
  if (testsGenerated > 10) scoreAdjustment += 5;
  
  // Reward for high confidence
  const avgConfidence = completedSteps > 0 ? totalConfidence / completedSteps : 0.75;
  if (avgConfidence > 0.9) scoreAdjustment += 5;
  
  const overallScore = Math.max(0, Math.min(100, baseScore + scoreAdjustment));

  // Calculate cost based on provider
  const provider = workflowSession.config?.aiProvider || 'openai';
  const totalCost = calculateEstimatedCost(totalTokens, provider);

  return {
    overallScore,
    issuesFound,
    criticalIssues,
    testsGenerated,
    vulnerabilities,
    recommendations,
    totalTokens,
    totalCost,
    executionTime: totalExecutionTime,
    confidence: avgConfidence
  };
}

/**
 * Calculate estimated cost based on tokens and provider
 */
export function calculateEstimatedCost(totalTokens: number, provider: string): number {
  const rates = {
    openai: { input: 0.0004, output: 0.0016 }, // GPT-4.1-mini rates per 1K tokens
    claude: { input: 0.0008, output: 0.004 },
    gemini: { input: 0.0001, output: 0.0004 },
    groq: { input: 0.00019, output: 0.00062 }
  };
  
  const rate = rates[provider as keyof typeof rates] || rates.openai;
  // Assume 70% input, 30% output tokens
  const inputTokens = totalTokens * 0.7;
  const outputTokens = totalTokens * 0.3;
  
  return (inputTokens * rate.input + outputTokens * rate.output) / 1000;
}

/**
 * Calculate agent-level metrics
 */
export function calculateAgentMetrics(steps: any[], provider: string): AgentMetrics {
  let totalTokens = 0;
  let totalResponseTime = 0;
  let totalApiCalls = 0;
  let successfulCalls = 0;
  let failedCalls = 0;

  for (const step of steps) {
    if (step.metrics) {
      totalTokens += step.metrics.tokensUsed || 0;
      totalResponseTime += step.metrics.processingTime || 0;
      totalApiCalls += step.metrics.apiCalls || 0;
      
      if (step.status === 'completed') {
        successfulCalls += step.metrics.apiCalls || 0;
      } else if (step.status === 'failed') {
        failedCalls += step.metrics.apiCalls || 0;
      }
    }
  }

  const successRate = totalApiCalls > 0 ? successfulCalls / totalApiCalls : 1.0;
  const avgResponseTime = steps.length > 0 ? totalResponseTime / steps.length : 0;

  return {
    totalTokens,
    totalCost: calculateEstimatedCost(totalTokens, provider),
    responseTime: avgResponseTime,
    apiErrors: failedCalls,
    successRate
  };
}