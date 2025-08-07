/**
 * Mock analysis results for testing ResultsDashboard component
 * This provides sample data when agent system doesn't have real results yet
 */

export interface AnalysisResults {
  sessionId: string;
  summary: {
    overallScore: number;
    issuesFound: number;
    criticalIssues: number;
    testsGenerated: number;
    vulnerabilities: number;
    recommendations: number;
  };
  codeQuality?: {
    score: number;
    issues: Array<{
      id: string;
      severity: 'critical' | 'high' | 'medium' | 'low';
      type: string;
      message: string;
      file: string;
      line?: number;
      suggestion?: string;
    }>;
  };
  securityScan?: {
    score: number;
    vulnerabilities: Array<{
      id: string;
      severity: 'critical' | 'high' | 'medium' | 'low';
      type: string;
      description: string;
      file: string;
      recommendation: string;
    }>;
  };
  testGeneration?: {
    coverage: number;
    tests: Array<{
      id: string;
      file: string;
      testType: string;
      coverage: number;
      generated: boolean;
    }>;
  };
  reports?: Array<{
    format: 'html' | 'pdf' | 'json';
    url: string;
  }>;
}

export function generateMockAnalysisResults(sessionId: string): AnalysisResults {
  return {
    sessionId,
    summary: {
      overallScore: 78,
      issuesFound: 12,
      criticalIssues: 2,
      testsGenerated: 15,
      vulnerabilities: 3,
      recommendations: 8
    },
    codeQuality: {
      score: 82,
      issues: [
        {
          id: 'cq-001',
          severity: 'critical',
          type: 'Code Complexity',
          message: 'Function has too many parameters (8 found, maximum 5 allowed)',
          file: 'src/utils/helpers.ts',
          line: 45,
          suggestion: 'Consider using an options object to group related parameters'
        },
        {
          id: 'cq-002',
          severity: 'high',
          type: 'Performance',
          message: 'Inefficient array operation in loop',
          file: 'src/components/DataTable.tsx',
          line: 123,
          suggestion: 'Use Array.filter() instead of multiple Array.push() calls'
        },
        {
          id: 'cq-003',
          severity: 'medium',
          type: 'Code Style',
          message: 'Inconsistent naming convention',
          file: 'src/lib/api.ts',
          line: 78,
          suggestion: 'Use camelCase for variable names'
        },
        {
          id: 'cq-004',
          severity: 'low',
          type: 'Documentation',
          message: 'Missing JSDoc comment for public function',
          file: 'src/hooks/useAuth.ts',
          line: 12,
          suggestion: 'Add JSDoc comment describing function purpose and parameters'
        }
      ]
    },
    securityScan: {
      score: 75,
      vulnerabilities: [
        {
          id: 'sec-001',
          severity: 'critical',
          type: 'Injection',
          description: 'Potential SQL injection vulnerability in database query',
          file: 'src/lib/database.ts',
          recommendation: 'Use parameterized queries or prepared statements'
        },
        {
          id: 'sec-002',
          severity: 'high',
          type: 'Authentication',
          description: 'Weak password validation allows simple passwords',
          file: 'src/components/auth/PasswordInput.tsx',
          recommendation: 'Implement stronger password requirements (minimum 12 characters, mixed case, numbers, symbols)'
        },
        {
          id: 'sec-003',
          severity: 'medium',
          type: 'Data Exposure',
          description: 'Sensitive data logged in console output',
          file: 'src/lib/logger.ts',
          recommendation: 'Remove or sanitize sensitive information before logging'
        }
      ]
    },
    testGeneration: {
      coverage: 68,
      tests: [
        {
          id: 'test-001',
          file: 'src/utils/helpers.test.ts',
          testType: 'Unit Test',
          coverage: 85,
          generated: true
        },
        {
          id: 'test-002',
          file: 'src/components/Button.test.tsx',
          testType: 'Component Test',
          coverage: 92,
          generated: true
        },
        {
          id: 'test-003',
          file: 'src/hooks/useAuth.test.ts',
          testType: 'Hook Test',
          coverage: 78,
          generated: true
        },
        {
          id: 'test-004',
          file: 'src/lib/api.test.ts',
          testType: 'Integration Test',
          coverage: 45,
          generated: false
        }
      ]
    },
    reports: [
      {
        format: 'json',
        url: `/api/agents/results?sessionId=${sessionId}&format=json`
      },
      {
        format: 'pdf',
        url: `/api/agents/results?sessionId=${sessionId}&format=pdf`
      },
      {
        format: 'html',
        url: `/api/agents/results?sessionId=${sessionId}&format=html`
      }
    ]
  };
}

/**
 * Generate mock results based on repository characteristics
 */
export function generateContextualMockResults(
  sessionId: string, 
  repoData?: { 
    language?: string;
    size?: number;
    hasTests?: boolean;
  }
): AnalysisResults {
  const baseResults = generateMockAnalysisResults(sessionId);
  
  // Adjust results based on repository context
  if (repoData?.language === 'TypeScript') {
    baseResults.codeQuality!.issues.push({
      id: 'ts-001',
      severity: 'medium',
      type: 'Type Safety',
      message: 'Using "any" type reduces type safety',
      file: 'src/types/index.ts',
      line: 15,
      suggestion: 'Define specific types instead of using "any"'
    });
  }
  
  if (repoData?.size && repoData.size > 10000) {
    baseResults.summary.issuesFound += 5;
    baseResults.codeQuality!.issues.push({
      id: 'scale-001',
      severity: 'high',
      type: 'Architecture',
      message: 'Large codebase may benefit from modularization',
      file: 'src/main.ts',
      line: 1,
      suggestion: 'Consider breaking into smaller, focused modules'
    });
  }
  
  if (!repoData?.hasTests) {
    baseResults.testGeneration!.coverage = 25;
    baseResults.summary.testsGenerated = 3;
  }
  
  return baseResults;
}