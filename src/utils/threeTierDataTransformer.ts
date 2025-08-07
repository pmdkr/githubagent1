// Define TierData interface for the transformer
export interface TierData {
  id: string;
  title: string;
  summary: string;
  icon: string;
  severity?: 'critical' | 'high' | 'medium' | 'low';
  count?: number;
  details?: {
    description: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      severity?: string;
      file?: string;
      line?: number;
      suggestion?: string;
      metadata?: Record<string, any>;
    }>;
  };
  deepDive?: {
    analysis: string;
    technicalDetails: string;
    recommendations: string[];
    relatedIssues: string[];
    codeExamples?: Array<{
      file: string;
      code: string;
      language: string;
      explanation: string;
    }>;
  };
}

interface AnalysisResults {
  summary: {
    overallScore: number;
    issuesFound: number;
    criticalIssues: number;
    testsGenerated?: number;
    vulnerabilities?: number;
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
  security?: {
    score: number;
    vulnerabilities: Array<{
      id: string;
      severity: 'critical' | 'high' | 'medium' | 'low';
      type: string;
      description: string;
      file: string;
      recommendation?: string;
    }>;
  };
  performance?: {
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
}

export function transformToThreeTierArchitecture(results: AnalysisResults): TierData[] {
  const tiers: TierData[] = [];

  // Code Quality Tier
  if (results.codeQuality && results.codeQuality.issues.length > 0) {
    const codeIssues = results.codeQuality.issues;
    const criticalCount = codeIssues.filter(i => i.severity === 'critical').length;
    const highestSeverity = criticalCount > 0 ? 'critical' : 
                           codeIssues.some(i => i.severity === 'high') ? 'high' :
                           codeIssues.some(i => i.severity === 'medium') ? 'medium' : 'low';

    tiers.push({
      id: 'code-quality',
      title: 'Code Quality Issues',
      summary: `${codeIssues.length} quality issues detected affecting maintainability and readability`,
      icon: '🔧',
      severity: highestSeverity as any,
      count: codeIssues.length,
      details: {
        description: `Found ${codeIssues.length} code quality issues across your repository. These range from style violations to potential bugs that could impact maintainability.`,
        items: codeIssues.map(issue => ({
          id: issue.id,
          title: `${issue.type}: ${issue.message}`,
          description: issue.message,
          severity: issue.severity,
          file: issue.file,
          line: issue.line,
          suggestion: issue.suggestion,
          metadata: {
            type: issue.type,
            fixable: !!issue.suggestion
          }
        }))
      },
      deepDive: {
        analysis: 'Code quality issues can significantly impact long-term maintainability and team productivity. These issues often compound over time, making the codebase harder to understand and modify.',
        technicalDetails: `Analysis reveals ${criticalCount} critical issues requiring immediate attention. The most common issues involve ${getMostCommonIssueType(codeIssues)} patterns that can lead to bugs and maintenance overhead.`,
        recommendations: [
          'Address critical and high-severity issues first to reduce technical debt',
          'Implement automated code quality checks in your CI/CD pipeline',
          'Establish coding standards and style guides for the team',
          'Consider refactoring frequently modified files with multiple issues',
          'Set up linting tools to catch issues early in development'
        ],
        relatedIssues: codeIssues.filter(i => i.severity === 'critical').map(i => i.id),
        codeExamples: generateCodeExamples(codeIssues.slice(0, 2))
      }
    });
  }

  // Security Tier
  if (results.security && results.security.vulnerabilities.length > 0) {
    const securityIssues = results.security.vulnerabilities;
    const criticalVulns = securityIssues.filter(v => v.severity === 'critical').length;
    const highestSeverity = criticalVulns > 0 ? 'critical' : 
                           securityIssues.some(v => v.severity === 'high') ? 'high' :
                           securityIssues.some(v => v.severity === 'medium') ? 'medium' : 'low';

    tiers.push({
      id: 'security',
      title: 'Security Vulnerabilities',
      summary: `${securityIssues.length} security issues identified requiring immediate attention`,
      icon: '🔒',
      severity: highestSeverity as any,
      count: securityIssues.length,
      details: {
        description: `Identified ${securityIssues.length} potential security vulnerabilities that could expose your application to attacks. ${criticalVulns} are critical and require immediate action.`,
        items: securityIssues.map(vuln => ({
          id: vuln.id,
          title: `${vuln.type}: Security Risk`,
          description: vuln.description,
          severity: vuln.severity,
          file: vuln.file,
          suggestion: vuln.recommendation,
          metadata: {
            type: vuln.type,
            securityCategory: getSecurityCategory(vuln.type)
          }
        }))
      },
      deepDive: {
        analysis: 'Security vulnerabilities represent direct threats to your application and users. Each vulnerability provides a potential attack vector that malicious actors could exploit.',
        technicalDetails: `Security scan reveals ${criticalVulns} critical vulnerabilities requiring immediate patching. Common vulnerability types include ${getMostCommonVulnType(securityIssues)} which are frequently targeted by attackers.`,
        recommendations: [
          'Patch critical vulnerabilities immediately to prevent exploitation',
          'Update dependencies to latest secure versions',
          'Implement security headers and proper input validation',
          'Set up automated vulnerability scanning in CI/CD',
          'Conduct regular security audits and penetration testing',
          'Train development team on secure coding practices'
        ],
        relatedIssues: securityIssues.filter(v => v.severity === 'critical').map(v => v.id),
        codeExamples: generateSecurityExamples(securityIssues.slice(0, 2))
      }
    });
  }

  // Performance Tier
  if (results.performance && results.performance.issues.length > 0) {
    const perfIssues = results.performance.issues;
    const criticalPerf = perfIssues.filter(i => i.severity === 'critical').length;
    const highestSeverity = criticalPerf > 0 ? 'critical' : 
                           perfIssues.some(i => i.severity === 'high') ? 'high' :
                           perfIssues.some(i => i.severity === 'medium') ? 'medium' : 'low';

    tiers.push({
      id: 'performance',
      title: 'Performance Issues',
      summary: `${perfIssues.length} performance bottlenecks affecting user experience`,
      icon: '⚡',
      severity: highestSeverity as any,
      count: perfIssues.length,
      details: {
        description: `Detected ${perfIssues.length} performance issues that could impact user experience and application scalability. These issues may cause slow load times and poor responsiveness.`,
        items: perfIssues.map(issue => ({
          id: issue.id,
          title: `${issue.type}: Performance Impact`,
          description: issue.message,
          severity: issue.severity,
          file: issue.file,
          line: issue.line,
          suggestion: issue.suggestion,
          metadata: {
            type: issue.type,
            performanceCategory: getPerformanceCategory(issue.type)
          }
        }))
      },
      deepDive: {
        analysis: 'Performance issues directly impact user experience and can lead to increased bounce rates, reduced conversion, and poor user satisfaction. These issues often compound under load.',
        technicalDetails: `Performance analysis identifies ${criticalPerf} critical bottlenecks. The primary concerns involve ${getMostCommonPerfType(perfIssues)} patterns that significantly impact application responsiveness.`,
        recommendations: [
          'Optimize critical rendering path for faster initial page loads',
          'Implement code splitting and lazy loading for better resource utilization',
          'Add performance monitoring and alerting to track improvements',
          'Optimize database queries and implement proper caching strategies',
          'Minimize bundle sizes and optimize asset delivery',
          'Consider implementing performance budgets in your build process'
        ],
        relatedIssues: perfIssues.filter(i => i.severity === 'critical').map(i => i.id),
        codeExamples: generatePerformanceExamples(perfIssues.slice(0, 2))
      }
    });
  }

  // Test Coverage Tier
  if (results.testGeneration && results.testGeneration.tests.length > 0) {
    const testData = results.testGeneration;
    const coverageLevel = testData.coverage > 80 ? 'low' : testData.coverage > 60 ? 'medium' : 'high';

    tiers.push({
      id: 'testing',
      title: 'Test Coverage Analysis',
      summary: `${testData.coverage}% test coverage with ${testData.tests.length} test opportunities identified`,
      icon: '🧪',
      severity: coverageLevel as any,
      count: testData.tests.length,
      details: {
        description: `Current test coverage is ${testData.coverage}%. Identified ${testData.tests.length} areas where additional tests could improve code reliability and catch regressions.`,
        items: testData.tests.map(test => ({
          id: test.id,
          title: `${test.testType} for ${test.file}`,
          description: `Test coverage opportunity in ${test.file} (${test.coverage}% covered)`,
          severity: test.coverage < 50 ? 'high' : test.coverage < 80 ? 'medium' : 'low',
          file: test.file,
          metadata: {
            testType: test.testType,
            currentCoverage: test.coverage,
            generated: test.generated
          }
        }))
      },
      deepDive: {
        analysis: 'Comprehensive test coverage is essential for maintaining code quality and preventing regressions. Missing tests represent areas where bugs could go undetected.',
        technicalDetails: `Test analysis reveals ${testData.coverage}% overall coverage with significant gaps in ${getTestGapAreas(testData.tests)}. Generated tests can provide immediate improvement in coverage and reliability.`,
        recommendations: [
          'Implement unit tests for critical business logic functions',
          'Add integration tests for key user workflows',
          'Set up automated test execution in CI/CD pipeline',
          'Establish minimum coverage thresholds for new code',
          'Consider test-driven development practices for new features',
          'Regularly review and update existing tests'
        ],
        relatedIssues: testData.tests.filter(t => t.coverage < 50).map(t => t.id),
        codeExamples: generateTestExamples(testData.tests.slice(0, 2))
      }
    });
  }

  return tiers;
}

// Helper functions
function getMostCommonIssueType(issues: any[]): string {
  const types = issues.map(i => i.type);
  const counts = types.reduce((acc, type) => {
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(counts).sort(([,a], [,b]) => b - a)[0]?.[0] || 'general';
}

function getMostCommonVulnType(vulns: any[]): string {
  const types = vulns.map(v => v.type);
  const counts = types.reduce((acc, type) => {
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(counts).sort(([,a], [,b]) => b - a)[0]?.[0] || 'general';
}

function getMostCommonPerfType(issues: any[]): string {
  const types = issues.map(i => i.type);
  const counts = types.reduce((acc, type) => {
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(counts).sort(([,a], [,b]) => b - a)[0]?.[0] || 'general';
}

function getTestGapAreas(tests: any[]): string {
  const lowCoverageFiles = tests.filter(t => t.coverage < 50).map(t => t.file);
  return lowCoverageFiles.slice(0, 3).join(', ') || 'critical components';
}

function getSecurityCategory(type: string): string {
  const categories = {
    'xss': 'Input Validation',
    'sql': 'Data Access',
    'auth': 'Authentication',
    'crypto': 'Cryptography',
    'dependency': 'Supply Chain'
  };
  
  const key = Object.keys(categories).find(k => type.toLowerCase().includes(k));
  return key ? categories[key as keyof typeof categories] : 'General Security';
}

function getPerformanceCategory(type: string): string {
  const categories = {
    'bundle': 'Asset Optimization',
    'render': 'Rendering Performance',
    'memory': 'Memory Management',
    'network': 'Network Optimization',
    'database': 'Data Access'
  };
  
  const key = Object.keys(categories).find(k => type.toLowerCase().includes(k));
  return key ? categories[key as keyof typeof categories] : 'General Performance';
}

function generateCodeExamples(issues: any[]) {
  return issues.map(issue => ({
    file: issue.file,
    code: generateExampleCode(issue),
    language: getLanguageFromFile(issue.file),
    explanation: `Example showing the ${issue.type} issue and how to fix it`
  }));
}

function generateSecurityExamples(vulns: any[]) {
  return vulns.map(vuln => ({
    file: vuln.file,
    code: generateSecurityExampleCode(vuln),
    language: getLanguageFromFile(vuln.file),
    explanation: `Security vulnerability example and recommended fix`
  }));
}

function generatePerformanceExamples(issues: any[]) {
  return issues.map(issue => ({
    file: issue.file,
    code: generatePerformanceExampleCode(issue),
    language: getLanguageFromFile(issue.file),
    explanation: `Performance issue example and optimization strategy`
  }));
}

function generateTestExamples(tests: any[]) {
  return tests.map(test => ({
    file: test.file,
    code: generateTestExampleCode(test),
    language: getLanguageFromFile(test.file),
    explanation: `Example test case for ${test.testType}`
  }));
}

function generateExampleCode(issue: any): string {
  return `// Issue: ${issue.message}
// File: ${issue.file}${issue.line ? `:${issue.line}` : ''}

// Example problematic code:
function problematicFunction() {
  // This demonstrates the ${issue.type} issue
  return "example";
}

// Suggested improvement:
function improvedFunction() {
  // Fixed version addressing the issue
  return "improved example";
}`;
}

function generateSecurityExampleCode(vuln: any): string {
  return `// Security Vulnerability: ${vuln.type}
// File: ${vuln.file}

// Vulnerable code example:
app.get('/user', (req, res) => {
  const userId = req.query.id; // Potential vulnerability
  res.send('User: ' + userId);
});

// Secure version:
app.get('/user', (req, res) => {
  const userId = validator.escape(req.query.id);
  res.send('User: ' + userId);
});`;
}

function generatePerformanceExampleCode(issue: any): string {
  return `// Performance Issue: ${issue.type}
// File: ${issue.file}

// Inefficient code:
function slowFunction(items) {
  return items.map(item => {
    return heavyOperation(item); // Blocking operation
  });
}

// Optimized version:
async function optimizedFunction(items) {
  return Promise.all(
    items.map(item => heavyOperationAsync(item))
  );
}`;
}

function generateTestExampleCode(test: any): string {
  return `// Test: ${test.testType}
// File: ${test.file}

describe('${test.file}', () => {
  test('should handle ${test.testType}', () => {
    // Arrange
    const input = 'test data';
    
    // Act
    const result = functionUnderTest(input);
    
    // Assert
    expect(result).toBe('expected output');
  });
});`;
}

function getLanguageFromFile(file: string): string {
  const ext = file.split('.').pop()?.toLowerCase();
  const langMap: Record<string, string> = {
    'js': 'javascript',
    'jsx': 'javascript',
    'ts': 'typescript',
    'tsx': 'typescript',
    'py': 'python',
    'java': 'java',
    'cpp': 'cpp',
    'c': 'c',
    'cs': 'csharp',
    'php': 'php',
    'rb': 'ruby',
    'go': 'go'
  };
  
  return langMap[ext || ''] || 'text';
}