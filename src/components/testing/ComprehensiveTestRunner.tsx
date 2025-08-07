'use client';

import React, { useState, useEffect } from 'react';
import { AccessibilityManager, useAccessibility, type AccessibilityAuditResult } from '@/utils/accessibility';

interface TestResult {
  id: string;
  name: string;
  type: 'accessibility' | 'performance' | 'usability' | 'functionality';
  status: 'pending' | 'running' | 'passed' | 'failed' | 'warning';
  score: number;
  details: string;
  timestamp: Date;
  duration?: number;
}

interface ComprehensiveTestRunnerProps {
  onTestComplete?: (results: TestResult[]) => void;
  autoRun?: boolean;
  className?: string;
}

export function ComprehensiveTestRunner({
  onTestComplete,
  autoRun = false,
  className = ''
}: ComprehensiveTestRunnerProps) {
  const [tests, setTests] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentTest, setCurrentTest] = useState<string | null>(null);
  const { announce } = useAccessibility();

  const testSuites = [
    {
      id: 'a11y-audit',
      name: 'WCAG 2.1 AA Compliance Audit',
      type: 'accessibility' as const,
      runner: runAccessibilityTests
    },
    {
      id: 'keyboard-nav',
      name: 'Keyboard Navigation Test',
      type: 'accessibility' as const,
      runner: runKeyboardNavigationTests
    },
    {
      id: 'screen-reader',
      name: 'Screen Reader Compatibility',
      type: 'accessibility' as const,
      runner: runScreenReaderTests
    },
    {
      id: 'performance',
      name: 'Performance Metrics',
      type: 'performance' as const,
      runner: runPerformanceTests
    },
    {
      id: 'responsive',
      name: 'Responsive Design Test',
      type: 'usability' as const,
      runner: runResponsiveTests
    },
    {
      id: 'contrast',
      name: 'Color Contrast Validation',
      type: 'accessibility' as const,
      runner: runContrastTests
    }
  ];

  useEffect(() => {
    if (autoRun) {
      runAllTests();
    }
  }, [autoRun]);

  async function runAllTests() {
    setIsRunning(true);
    announce('Starting comprehensive test suite', 'polite');
    
    const results: TestResult[] = [];
    
    for (const suite of testSuites) {
      setCurrentTest(suite.id);
      const startTime = Date.now();
      
      try {
        const result = await suite.runner();
        const duration = Date.now() - startTime;
        
        results.push({
          ...result,
          id: suite.id,
          name: suite.name,
          type: suite.type,
          timestamp: new Date(),
          duration
        });
        
        setTests(prev => [...prev.filter(t => t.id !== suite.id), results[results.length - 1]]);
        
        // Small delay for better UX
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (error) {
        results.push({
          id: suite.id,
          name: suite.name,
          type: suite.type,
          status: 'failed',
          score: 0,
          details: `Test failed: ${error}`,
          timestamp: new Date(),
          duration: Date.now() - startTime
        });
      }
    }
    
    setCurrentTest(null);
    setIsRunning(false);
    onTestComplete?.(results);
    
    const totalScore = Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length);
    announce(`Test suite completed. Overall score: ${totalScore}%`, 'assertive');
  }

  async function runAccessibilityTests(): Promise<Omit<TestResult, 'id' | 'name' | 'type' | 'timestamp'>> {
    const audit = AccessibilityManager.runAccessibilityAudit();
    
    let status: TestResult['status'] = 'passed';
    if (audit.errorCount > 0) status = 'failed';
    else if (audit.warningCount > 0) status = 'warning';
    
    return {
      status,
      score: audit.score,
      details: `Found ${audit.totalIssues} issues (${audit.errorCount} errors, ${audit.warningCount} warnings)`,
      duration: 0
    };
  }

  async function runKeyboardNavigationTests(): Promise<Omit<TestResult, 'id' | 'name' | 'type' | 'timestamp'>> {
    // Simulate keyboard navigation testing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const focusableElements = document.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    let issues = 0;
    focusableElements.forEach(element => {
      const computedStyle = window.getComputedStyle(element);
      if (computedStyle.outline === 'none' && computedStyle.boxShadow === 'none') {
        issues++;
      }
    });
    
    const score = Math.max(0, 100 - (issues * 10));
    
    return {
      status: issues === 0 ? 'passed' : issues > 5 ? 'failed' : 'warning',
      score,
      details: `${focusableElements.length} focusable elements, ${issues} missing focus indicators`,
      duration: 0
    };
  }

  async function runScreenReaderTests(): Promise<Omit<TestResult, 'id' | 'name' | 'type' | 'timestamp'>> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const missingLabels = document.querySelectorAll('input:not([aria-label]):not([aria-labelledby])').length;
    const missingHeadings = document.querySelectorAll('h1').length === 0 ? 1 : 0;
    const missingLandmarks = document.querySelectorAll('[role="main"], main').length === 0 ? 1 : 0;
    
    const totalIssues = missingLabels + missingHeadings + missingLandmarks;
    const score = Math.max(0, 100 - (totalIssues * 15));
    
    return {
      status: totalIssues === 0 ? 'passed' : totalIssues > 3 ? 'failed' : 'warning',
      score,
      details: `${missingLabels} unlabeled inputs, ${missingHeadings} missing main heading, ${missingLandmarks} missing landmarks`,
      duration: 0
    };
  }

  async function runPerformanceTests(): Promise<Omit<TestResult, 'id' | 'name' | 'type' | 'timestamp'>> {
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const performanceEntries = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const loadTime = performanceEntries?.loadEventEnd - performanceEntries?.fetchStart || 0;
    const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0;
    
    let score = 100;
    if (loadTime > 3000) score -= 30;
    else if (loadTime > 2000) score -= 15;
    
    if (fcp > 2000) score -= 20;
    else if (fcp > 1500) score -= 10;
    
    return {
      status: score >= 80 ? 'passed' : score >= 60 ? 'warning' : 'failed',
      score: Math.max(0, score),
      details: `Load time: ${Math.round(loadTime)}ms, FCP: ${Math.round(fcp)}ms`,
      duration: 0
    };
  }

  async function runResponsiveTests(): Promise<Omit<TestResult, 'id' | 'name' | 'type' | 'timestamp'>> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const viewport = window.innerWidth;
    const hasViewportMeta = document.querySelector('meta[name="viewport"]') !== null;
    const hasResponsiveCSS = document.styleSheets.length > 0;
    
    let score = 100;
    if (!hasViewportMeta) score -= 40;
    if (viewport < 768 && !hasResponsiveCSS) score -= 30;
    
    return {
      status: score >= 80 ? 'passed' : 'warning',
      score: Math.max(0, score),
      details: `Viewport: ${viewport}px, Meta tag: ${hasViewportMeta ? 'Yes' : 'No'}`,
      duration: 0
    };
  }

  async function runContrastTests(): Promise<Omit<TestResult, 'id' | 'name' | 'type' | 'timestamp'>> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, button, a');
    let totalElements = 0;
    let failedElements = 0;
    
    textElements.forEach(element => {
      const styles = window.getComputedStyle(element);
      const color = styles.color;
      const backgroundColor = styles.backgroundColor;
      
      if (color && backgroundColor && color !== 'rgba(0, 0, 0, 0)' && backgroundColor !== 'rgba(0, 0, 0, 0)') {
        totalElements++;
        const contrast = AccessibilityManager.validateColorContrast(color, backgroundColor);
        if (!contrast.passes) {
          failedElements++;
        }
      }
    });
    
    const score = totalElements > 0 ? Math.round(((totalElements - failedElements) / totalElements) * 100) : 100;
    
    return {
      status: score >= 90 ? 'passed' : score >= 70 ? 'warning' : 'failed',
      score,
      details: `${failedElements}/${totalElements} elements failed contrast requirements`,
      duration: 0
    };
  }

  const getStatusColor = (status: TestResult['status']) => {
    switch (status) {
      case 'passed': return 'text-green-400 bg-green-900/20 border-green-500/30';
      case 'warning': return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/30';
      case 'failed': return 'text-red-400 bg-red-900/20 border-red-500/30';
      case 'running': return 'text-blue-400 bg-blue-900/20 border-blue-500/30';
      default: return 'text-gray-400 bg-gray-800/20 border-gray-600/30';
    }
  };

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'passed': return '✅';
      case 'warning': return '⚠️';
      case 'failed': return '❌';
      case 'running': return '🔄';
      default: return '⏳';
    }
  };

  const overallScore = tests.length > 0 
    ? Math.round(tests.reduce((sum, test) => sum + test.score, 0) / tests.length)
    : 0;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            Comprehensive Testing Suite
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            WCAG 2.1 AA compliance, performance, and usability testing
          </p>
        </div>
        
        <button
          onClick={runAllTests}
          disabled={isRunning}
          className="bg-[var(--accent-blue)] hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          {isRunning ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Running Tests...</span>
            </>
          ) : (
            <>
              <span>🧪</span>
              <span>Run All Tests</span>
            </>
          )}
        </button>
      </div>

      {/* Overall Score */}
      {tests.length > 0 && (
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6 text-center">
          <div className={`text-4xl font-bold mb-2 ${
            overallScore >= 90 ? 'text-green-400' : 
            overallScore >= 70 ? 'text-yellow-400' : 'text-red-400'
          }`}>
            {overallScore}%
          </div>
          <div className="text-lg text-[var(--text-primary)] mb-2">Overall Score</div>
          <div className="text-sm text-[var(--text-secondary)]">
            {tests.filter(t => t.status === 'passed').length} passed, {' '}
            {tests.filter(t => t.status === 'warning').length} warnings, {' '}
            {tests.filter(t => t.status === 'failed').length} failed
          </div>
        </div>
      )}

      {/* Test Results */}
      <div className="space-y-4">
        {testSuites.map((suite) => {
          const test = tests.find(t => t.id === suite.id);
          const isCurrentlyRunning = currentTest === suite.id;
          const status = isCurrentlyRunning ? 'running' : (test?.status || 'pending');
          
          return (
            <div
              key={suite.id}
              className={`bg-[var(--card-background-color)] rounded-lg border p-4 transition-all ${
                isCurrentlyRunning ? 'border-blue-500 shadow-lg' : 'border-[var(--border-color)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-xl">
                    {isCurrentlyRunning ? (
                      <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      getStatusIcon(status)
                    )}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-[var(--text-primary)]">
                      {suite.name}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {test?.details || `${suite.type} test`}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  {test && (
                    <div className="text-right">
                      <div className={`text-lg font-bold ${getStatusColor(test.status).split(' ')[0]}`}>
                        {test.score}%
                      </div>
                      {test.duration && (
                        <div className="text-xs text-[var(--text-secondary)]">
                          {test.duration}ms
                        </div>
                      )}
                    </div>
                  )}
                  
                  <div className={`px-3 py-1 rounded text-sm font-medium ${getStatusColor(status)}`}>
                    {status.toUpperCase()}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Statistics */}
      {tests.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
            <div className="text-2xl font-bold text-green-400">
              {tests.filter(t => t.status === 'passed').length}
            </div>
            <div className="text-sm text-[var(--text-secondary)]">Passed</div>
          </div>
          <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400">
              {tests.filter(t => t.status === 'warning').length}
            </div>
            <div className="text-sm text-[var(--text-secondary)]">Warnings</div>
          </div>
          <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
            <div className="text-2xl font-bold text-red-400">
              {tests.filter(t => t.status === 'failed').length}
            </div>
            <div className="text-sm text-[var(--text-secondary)]">Failed</div>
          </div>
          <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
            <div className="text-2xl font-bold text-[var(--text-primary)]">
              {tests.filter(t => t.type === 'accessibility').length}
            </div>
            <div className="text-sm text-[var(--text-secondary)]">A11y Tests</div>
          </div>
        </div>
      )}
    </div>
  );
}