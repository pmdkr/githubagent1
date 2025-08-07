import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { agentLogger } from '@/lib/logger';

interface CodeAnalysisRequest {
  sessionId: string;
  fileContent: string;
  fileName: string;
  lineRange?: [number, number];
  agentTypes: ('code-quality' | 'security' | 'ux' | 'logs')[];
}

interface CodeAnalysisResult {
  agentType: string;
  findings: Array<{
    line: number;
    column?: number;
    severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
    message: string;
    suggestion?: string;
    confidence: number;
    autoFixAvailable: boolean;
  }>;
  summary: {
    totalIssues: number;
    criticalIssues: number;
    overallScore: number;
  };
  executionTime: number;
}

// POST: Analyze specific code content with specialized agents
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: CodeAnalysisRequest = await request.json();
    const { sessionId, fileContent, fileName, lineRange, agentTypes } = body;

    // Validate request
    if (!sessionId || !fileContent || !fileName || !agentTypes?.length) {
      return NextResponse.json(
        { error: 'Missing required fields: sessionId, fileContent, fileName, agentTypes' },
        { status: 400 }
      );
    }

    agentLogger.info('Starting code-specific analysis', {
      sessionId,
      fileName,
      agentTypes,
      userId: session.user.id,
      contentLength: fileContent.length,
      lineRange
    });

    // Initialize results array
    const results: CodeAnalysisResult[] = [];

    // Analyze with each requested agent type
    for (const agentType of agentTypes) {
      const agentStartTime = Date.now();
      
      try {
        let analysisResult: CodeAnalysisResult;
        
        switch (agentType) {
          case 'code-quality':
            analysisResult = await analyzeWithFullStackReviewer(
              fileContent, 
              fileName, 
              lineRange, 
              sessionId
            );
            break;
            
          case 'security':
            analysisResult = await analyzeWithSecurityReviewer(
              fileContent, 
              fileName, 
              lineRange, 
              sessionId
            );
            break;
            
          case 'ux':
            analysisResult = await analyzeWithUXAnalyst(
              fileContent, 
              fileName, 
              lineRange, 
              sessionId
            );
            break;
            
          case 'logs':
            analysisResult = await analyzeWithLogParser(
              fileContent, 
              fileName, 
              lineRange, 
              sessionId
            );
            break;
            
          default:
            throw new Error(`Unsupported agent type: ${agentType}`);
        }
        
        analysisResult.executionTime = Date.now() - agentStartTime;
        results.push(analysisResult);
        
        agentLogger.debug(`${agentType} analysis completed`, {
          sessionId,
          fileName,
          executionTime: analysisResult.executionTime,
          findingsCount: analysisResult.findings.length
        });
        
      } catch (error) {
        agentLogger.error(`Failed to analyze with ${agentType}`, {
          sessionId,
          fileName,
          agentType,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
        
        // Add error result instead of failing completely
        results.push({
          agentType,
          findings: [],
          summary: {
            totalIssues: 0,
            criticalIssues: 0,
            overallScore: 0
          },
          executionTime: Date.now() - agentStartTime
        });
      }
    }

    // Aggregate results
    const aggregatedSummary = {
      totalAgents: results.length,
      totalFindings: results.reduce((sum, r) => sum + r.findings.length, 0),
      criticalFindings: results.reduce((sum, r) => sum + r.summary.criticalIssues, 0),
      averageScore: results.length > 0 
        ? Math.round(results.reduce((sum, r) => sum + r.summary.overallScore, 0) / results.length)
        : 0,
      totalExecutionTime: Date.now() - startTime
    };

    agentLogger.info('Code-specific analysis completed', {
      sessionId,
      fileName,
      userId: session.user.id,
      agentTypes,
      ...aggregatedSummary
    });

    return NextResponse.json({
      success: true,
      data: {
        sessionId,
        fileName,
        agentResults: results,
        aggregatedSummary,
        metadata: {
          analyzedAt: new Date().toISOString(),
          lineRange,
          requestedAgents: agentTypes
        }
      }
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    agentLogger.error('Code analysis failed', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      responseTime
    });

    return NextResponse.json(
      { 
        error: 'Failed to analyze code',
        message: 'Could not complete code analysis with requested agents',
        details: process.env.NODE_ENV === 'development' 
          ? (error instanceof Error ? error.message : 'Unknown error')
          : undefined
      },
      { status: 500 }
    );
  }
}

// Fullstack Codebase Reviewer Analysis
async function analyzeWithFullStackReviewer(
  content: string, 
  fileName: string, 
  lineRange?: [number, number], 
  sessionId?: string
): Promise<CodeAnalysisResult> {
  const findings: Array<{
    line: number;
    column?: number;
    severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
    message: string;
    suggestion?: string;
    confidence: number;
    autoFixAvailable: boolean;
  }> = [];
  let overallScore = 85;

  // Analyze code patterns and architecture
  const lines = content.split('\n');
  const analyzedLines = lineRange ? 
    lines.slice(lineRange[0] - 1, lineRange[1]) : 
    lines;

  for (let i = 0; i < analyzedLines.length; i++) {
    const line = analyzedLines[i];
    const lineNumber = lineRange ? lineRange[0] + i : i + 1;

    // Check for complex nested structures
    if (line.match(/^\s*if.*if.*if/)) {
      findings.push({
        line: lineNumber,
        severity: 'medium' as const,
        message: 'Deep nesting detected - consider refactoring for better readability',
        suggestion: 'Extract nested logic into separate functions or use early returns',
        confidence: 0.8,
        autoFixAvailable: false
      });
      overallScore -= 2;
    }

    // Check for long lines
    if (line.length > 120) {
      findings.push({
        line: lineNumber,
        severity: 'low' as const,
        message: 'Line exceeds recommended length (120 characters)',
        suggestion: 'Break long lines into multiple lines for better readability',
        confidence: 0.9,
        autoFixAvailable: true
      });
      overallScore -= 1;
    }

    // Check for TODO comments
    if (line.includes('TODO') || line.includes('FIXME')) {
      findings.push({
        line: lineNumber,
        severity: 'info' as const,
        message: 'TODO/FIXME comment found',
        suggestion: 'Consider addressing this technical debt',
        confidence: 1.0,
        autoFixAvailable: false
      });
    }

    // Check for console.log statements
    if (line.includes('console.log') && !line.includes('//')) {
      findings.push({
        line: lineNumber,
        severity: 'low' as const,
        message: 'Console log statement found in production code',
        suggestion: 'Replace with proper logging framework or remove',
        confidence: 0.95,
        autoFixAvailable: true
      });
      overallScore -= 1;
    }
  }

  return {
    agentType: 'fullstack-codebase-reviewer',
    findings,
    summary: {
      totalIssues: findings.length,
      criticalIssues: findings.filter(f => f.severity === 'critical' || f.severity === 'high').length,
      overallScore: Math.max(0, overallScore)
    },
    executionTime: 0 // Set by caller
  };
}

// Security-focused Comprehensive Code Reviewer
async function analyzeWithSecurityReviewer(
  content: string, 
  fileName: string, 
  lineRange?: [number, number], 
  sessionId?: string
): Promise<CodeAnalysisResult> {
  const findings: Array<{
    line: number;
    column?: number;
    severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
    message: string;
    suggestion?: string;
    confidence: number;
    autoFixAvailable: boolean;
  }> = [];
  let overallScore = 90;

  const lines = content.split('\n');
  const analyzedLines = lineRange ? 
    lines.slice(lineRange[0] - 1, lineRange[1]) : 
    lines;

  for (let i = 0; i < analyzedLines.length; i++) {
    const line = analyzedLines[i];
    const lineNumber = lineRange ? lineRange[0] + i : i + 1;

    // Check for potential XSS vulnerabilities
    if (line.includes('innerHTML') && !line.includes('sanitize')) {
      findings.push({
        line: lineNumber,
        severity: 'high' as const,
        message: 'Potential XSS vulnerability: innerHTML without sanitization',
        suggestion: 'Use textContent or sanitize HTML content before insertion',
        confidence: 0.85,
        autoFixAvailable: false
      });
      overallScore -= 10;
    }

    // Check for hardcoded secrets
    if (line.match(/(password|secret|key|token)\s*[:=]\s*["'][^"']+["']/i)) {
      findings.push({
        line: lineNumber,
        severity: 'critical' as const,
        message: 'Potential hardcoded secret detected',
        suggestion: 'Move sensitive data to environment variables',
        confidence: 0.7,
        autoFixAvailable: false
      });
      overallScore -= 20;
    }

    // Check for eval usage
    if (line.includes('eval(')) {
      findings.push({
        line: lineNumber,
        severity: 'critical' as const,
        message: 'Use of eval() is a security risk',
        suggestion: 'Avoid eval() - use safer alternatives like JSON.parse()',
        confidence: 0.95,
        autoFixAvailable: false
      });
      overallScore -= 15;
    }

    // Check for unsafe DOM manipulation
    if (line.match(/document\.(write|writeln)/)) {
      findings.push({
        line: lineNumber,
        severity: 'medium' as const,
        message: 'Unsafe DOM manipulation method',
        suggestion: 'Use modern DOM APIs like createElement() and appendChild()',
        confidence: 0.8,
        autoFixAvailable: false
      });
      overallScore -= 5;
    }
  }

  return {
    agentType: 'comprehensive-code-reviewer',
    findings,
    summary: {
      totalIssues: findings.length,
      criticalIssues: findings.filter(f => f.severity === 'critical' || f.severity === 'high').length,
      overallScore: Math.max(0, overallScore)
    },
    executionTime: 0
  };
}

// UX Research Analyst
async function analyzeWithUXAnalyst(
  content: string, 
  fileName: string, 
  lineRange?: [number, number], 
  sessionId?: string
): Promise<CodeAnalysisResult> {
  const findings: Array<{
    line: number;
    column?: number;
    severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
    message: string;
    suggestion?: string;
    confidence: number;
    autoFixAvailable: boolean;
  }> = [];
  let overallScore = 80;

  const lines = content.split('\n');
  const analyzedLines = lineRange ? 
    lines.slice(lineRange[0] - 1, lineRange[1]) : 
    lines;

  for (let i = 0; i < analyzedLines.length; i++) {
    const line = analyzedLines[i];
    const lineNumber = lineRange ? lineRange[0] + i : i + 1;

    // Check for accessibility attributes
    if (line.includes('<button') && !line.includes('aria-label') && !line.includes('aria-describedby')) {
      findings.push({
        line: lineNumber,
        severity: 'medium' as const,
        message: 'Button missing accessibility attributes',
        suggestion: 'Add aria-label or aria-describedby for screen readers',
        confidence: 0.75,
        autoFixAvailable: true
      });
      overallScore -= 5;
    }

    // Check for image alt text
    if (line.includes('<img') && !line.includes('alt=')) {
      findings.push({
        line: lineNumber,
        severity: 'medium' as const,
        message: 'Image missing alt text',
        suggestion: 'Add descriptive alt text for accessibility',
        confidence: 0.9,
        autoFixAvailable: true
      });
      overallScore -= 5;
    }

    // Check for loading states
    if (line.includes('fetch(') && !content.includes('loading')) {
      findings.push({
        line: lineNumber,
        severity: 'info' as const,
        message: 'Consider adding loading states for better UX',
        suggestion: 'Implement loading indicators during async operations',
        confidence: 0.6,
        autoFixAvailable: false
      });
    }

    // Check for error handling
    if (line.includes('.catch(') || line.includes('try {')) {
      findings.push({
        line: lineNumber,
        severity: 'info' as const,
        message: 'Good error handling pattern detected',
        suggestion: 'Ensure user-friendly error messages are displayed',
        confidence: 0.7,
        autoFixAvailable: false
      });
    }
  }

  return {
    agentType: 'ux-research-analyst',
    findings,
    summary: {
      totalIssues: findings.length,
      criticalIssues: findings.filter(f => f.severity === 'critical' || f.severity === 'high').length,
      overallScore: Math.max(0, overallScore)
    },
    executionTime: 0
  };
}

// Log Parser & Performance Analyst
async function analyzeWithLogParser(
  content: string, 
  fileName: string, 
  lineRange?: [number, number], 
  sessionId?: string
): Promise<CodeAnalysisResult> {
  const findings: Array<{
    line: number;
    column?: number;
    severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
    message: string;
    suggestion?: string;
    confidence: number;
    autoFixAvailable: boolean;
  }> = [];
  let overallScore = 85;

  const lines = content.split('\n');
  const analyzedLines = lineRange ? 
    lines.slice(lineRange[0] - 1, lineRange[1]) : 
    lines;

  for (let i = 0; i < analyzedLines.length; i++) {
    const line = analyzedLines[i];
    const lineNumber = lineRange ? lineRange[0] + i : i + 1;

    // Check for performance issues
    if (line.includes('for (') && line.includes('for (')) {
      findings.push({
        line: lineNumber,
        severity: 'medium' as const,
        message: 'Nested loops detected - potential performance impact',
        suggestion: 'Consider optimizing with more efficient algorithms',
        confidence: 0.7,
        autoFixAvailable: false
      });
      overallScore -= 5;
    }

    // Check for memory leaks
    if (line.includes('setInterval') && !content.includes('clearInterval')) {
      findings.push({
        line: lineNumber,
        severity: 'high' as const,
        message: 'setInterval without clearInterval - potential memory leak',
        suggestion: 'Ensure intervals are cleared to prevent memory leaks',
        confidence: 0.8,
        autoFixAvailable: false
      });
      overallScore -= 10;
    }

    // Check for large data operations
    if (line.includes('.map(') && line.includes('.filter(') && line.includes('.reduce(')) {
      findings.push({
        line: lineNumber,
        severity: 'info' as const,
        message: 'Multiple array operations - consider chaining efficiency',
        suggestion: 'Consider combining operations or using for...of for better performance',
        confidence: 0.6,
        autoFixAvailable: false
      });
    }

    // Check for proper logging
    if (line.includes('console.error') || line.includes('logger.error')) {
      findings.push({
        line: lineNumber,
        severity: 'info' as const,
        message: 'Error logging detected - good practice',
        suggestion: 'Ensure structured logging with context information',
        confidence: 0.8,
        autoFixAvailable: false
      });
    }
  }

  return {
    agentType: 'log-parser-agent',
    findings,
    summary: {
      totalIssues: findings.length,
      criticalIssues: findings.filter(f => f.severity === 'critical' || f.severity === 'high').length,
      overallScore: Math.max(0, overallScore)
    },
    executionTime: 0
  };
}