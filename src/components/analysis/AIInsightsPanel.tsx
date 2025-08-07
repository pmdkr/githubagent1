'use client';

import React, { useState, useEffect } from 'react';

interface Issue {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  message: string;
  file: string;
  line?: number;
  suggestion?: string;
  agentType?: string;
}

interface AIInsightsPanelProps {
  analysisType: 'code_quality' | 'security' | 'performance' | 'comprehensive';
  analysisResults?: {
    sessionId: string;
    status: string;
    progress: number;
    summary: {
      overallScore: number;
      issuesFound: number;
      criticalIssues: number;
    };
    codeQuality?: {
      issues: Issue[];
      score: number;
    };
    security?: {
      vulnerabilities: Issue[];
      score: number;
    };
    performance?: {
      issues: Issue[];
      score: number;
    };
  };
  selectedFile?: string | null;
  fileIssues?: Issue[];
  activeIssue?: Issue | null;
  onIssueSelect?: (issue: Issue) => void;
  onApplyFix?: (issue: Issue) => void;
  onExplainIssue?: (issue: Issue) => void;
  onFileSelect?: (filePath: string) => void;
}

export function AIInsightsPanel({
  analysisType,
  analysisResults,
  selectedFile,
  fileIssues = [],
  activeIssue,
  onIssueSelect,
  onApplyFix,
  onExplainIssue,
  onFileSelect
}: AIInsightsPanelProps) {
  const [insightMode, setInsightMode] = useState<'file' | 'overview' | 'suggestions'>('file');
  const [isThinking, setIsThinking] = useState(false);

  // Get analysis info for display
  const getAnalysisInfo = () => {
    switch (analysisType) {
      case 'code_quality':
        return { 
          icon: '📊', 
          name: 'Code Quality Analysis', 
          color: 'text-blue-400',
          description: 'Analyzing code structure, patterns, and best practices'
        };
      case 'security':
        return { 
          icon: '🛡️', 
          name: 'Security Analysis', 
          color: 'text-green-400',
          description: 'Scanning for vulnerabilities and security issues'
        };
      case 'performance':
        return { 
          icon: '⚡', 
          name: 'Performance Analysis', 
          color: 'text-yellow-400',
          description: 'Identifying bottlenecks and optimization opportunities'
        };
      case 'comprehensive':
        return { 
          icon: '🔍', 
          name: 'Comprehensive Analysis', 
          color: 'text-purple-400',
          description: 'Complete code analysis across all dimensions'
        };
      default:
        return { 
          icon: '🤖', 
          name: 'AI Analysis', 
          color: 'text-blue-400',
          description: 'AI-powered code analysis'
        };
    }
  };

  // Get all relevant issues based on analysis type
  const getAllRelevantIssues = (): Issue[] => {
    if (!analysisResults) return [];
    
    switch (analysisType) {
      case 'code_quality':
        return analysisResults.codeQuality?.issues || [];
      case 'security':
        return analysisResults.security?.vulnerabilities || [];
      case 'performance':
        return analysisResults.performance?.issues || [];
      case 'comprehensive':
        return [
          ...(analysisResults.codeQuality?.issues || []),
          ...(analysisResults.security?.vulnerabilities || []),
          ...(analysisResults.performance?.issues || [])
        ];
      default:
        return [];
    }
  };

  const allIssues = getAllRelevantIssues();
  const analysisInfo = getAnalysisInfo();

  // Simulate AI thinking for enhanced interactions
  const handleApplyFix = async (issue: Issue) => {
    setIsThinking(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate processing
      onApplyFix?.(issue);
    } finally {
      setIsThinking(false);
    }
  };

  const handleExplainIssue = async (issue: Issue) => {
    setIsThinking(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate AI explanation
      onExplainIssue?.(issue);
    } finally {
      setIsThinking(false);
    }
  };

  // Smart recommendations based on analysis
  const getSmartRecommendations = () => {
    if (!analysisResults) return [];
    
    const recommendations = [];
    const { summary } = analysisResults;
    
    if (summary.criticalIssues > 0) {
      recommendations.push({
        type: 'critical',
        icon: '🚨',
        title: 'Address Critical Issues First',
        description: `Found ${summary.criticalIssues} critical issues that need immediate attention`,
        action: 'priority'
      });
    }
    
    if (summary.overallScore < 70) {
      recommendations.push({
        type: 'improvement',
        icon: '📈',
        title: 'Code Quality Improvement Needed',
        description: `Current score: ${summary.overallScore}/100. Focus on refactoring and best practices`,
        action: 'refactor'
      });
    }
    
    if (analysisType === 'comprehensive' && summary.issuesFound === 0) {
      recommendations.push({
        type: 'success',
        icon: '✨',
        title: 'Excellent Code Quality!',
        description: 'No issues found. Consider adding more tests or performance optimizations',
        action: 'enhance'
      });
    }
    
    return recommendations;
  };

  const recommendations = getSmartRecommendations();

  return (
    <div className="w-2/5 flex flex-col bg-[#0d1117] border-l border-[var(--border-color)]">
      {/* AI Agent Header */}
      <div className="p-4 border-b border-[var(--border-color)]">
        <div className="flex items-center space-x-3 mb-3">
          <span className="text-2xl">🤖</span>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              AI {analysisInfo.name.split(' ')[0]} Agent
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {analysisInfo.description}
            </p>
          </div>
          {isThinking && (
            <div className="flex items-center space-x-1">
              <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
              <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-75"></div>
              <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-150"></div>
            </div>
          )}
        </div>
        
        {analysisResults ? (
          <div className="flex items-center space-x-4 text-sm">
            <span className="text-[var(--text-secondary)]">
              Found {allIssues.length} issues
            </span>
            <span className={`px-2 py-1 rounded ${ 
              analysisResults.summary.overallScore >= 80 ? 'bg-green-900/20 text-green-400' :
              analysisResults.summary.overallScore >= 60 ? 'bg-yellow-900/20 text-yellow-400' :
              'bg-red-900/20 text-red-400'
            }`}>
              Score: {analysisResults.summary.overallScore}/100
            </span>
          </div>
        ) : (
          <p className="text-[var(--text-secondary)] text-sm">
            Start analysis to see AI insights
          </p>
        )}
      </div>

      {/* Mode Switcher */}
      <div className="flex border-b border-[var(--border-color)]">
        {[
          { key: 'file', label: 'File Issues', icon: '📄' },
          { key: 'overview', label: 'Overview', icon: '📊' },
          { key: 'suggestions', label: 'AI Suggestions', icon: '💡' }
        ].map((mode) => (
          <button
            key={mode.key}
            onClick={() => setInsightMode(mode.key as any)}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-2 text-sm font-medium transition-colors ${
              insightMode === mode.key
                ? 'bg-[var(--accent-blue)]/20 text-[var(--accent-blue)] border-b-2 border-[var(--accent-blue)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-gray-800/30'
            }`}
          >
            <span>{mode.icon}</span>
            <span>{mode.label}</span>
          </button>
        ))}
      </div>

      {/* Insights Content */}
      <div className="flex-1 overflow-auto">
        {insightMode === 'file' && selectedFile ? (
          <div className="p-4">
            {fileIssues.length > 0 ? (
              <div className="space-y-4">
                <h4 className="font-medium text-[var(--text-primary)] mb-3 flex items-center space-x-2">
                  <span>🎯</span>
                  <span>Issues in {selectedFile.split('/').pop()}</span>
                </h4>
                
                {fileIssues.map((issue, index) => (
                  <div 
                    key={issue.id || index}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      activeIssue?.id === issue.id 
                        ? 'border-[var(--accent-blue)] bg-blue-900/20'
                        : 'border-[var(--border-color)] hover:border-gray-600'
                    }`}
                    onClick={() => onIssueSelect?.(issue)}
                  >
                    <div className="flex items-start space-x-2 mb-2">
                      <span className={`text-xs px-2 py-1 rounded ${ 
                        issue.severity === 'critical' ? 'bg-red-900/20 text-red-400' :
                        issue.severity === 'high' ? 'bg-orange-900/20 text-orange-400' :
                        issue.severity === 'medium' ? 'bg-yellow-900/20 text-yellow-400' :
                        'bg-blue-900/20 text-blue-400'
                      }`}>
                        {issue.severity.toUpperCase()}
                      </span>
                      {issue.line && (
                        <span className="text-xs text-[var(--text-secondary)]">
                          Line {issue.line}
                        </span>
                      )}
                      {issue.agentType && (
                        <span className="text-xs bg-purple-900/20 text-purple-400 px-2 py-1 rounded">
                          {issue.agentType}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm text-[var(--text-primary)] mb-2">
                      {issue.message}
                    </p>
                    
                    {issue.suggestion && (
                      <div className="mt-2">
                        <div className="text-xs text-green-400 mb-1">💡 Suggested Fix:</div>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {issue.suggestion}
                        </p>
                      </div>
                    )}
                    
                    <div className="flex space-x-2 mt-3">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApplyFix(issue);
                        }}
                        disabled={isThinking}
                        className="text-xs bg-[var(--accent-blue)] hover:bg-blue-600 disabled:opacity-50 text-white px-2 py-1 rounded transition-colors"
                      >
                        🔧 Apply Fix
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleExplainIssue(issue);
                        }}
                        disabled={isThinking}
                        className="text-xs border border-[var(--border-color)] hover:border-gray-600 disabled:opacity-50 text-[var(--text-primary)] px-2 py-1 rounded transition-colors"
                      >
                        📖 Explain
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">✅</div>
                <h4 className="font-medium text-green-400 mb-2">Clean File!</h4>
                <p className="text-[var(--text-secondary)] text-sm">
                  No issues found in this file.
                </p>
              </div>
            )}
          </div>
        ) : insightMode === 'overview' && analysisResults ? (
          <div className="p-4 space-y-4">
            <h4 className="font-medium text-[var(--text-primary)] mb-3 flex items-center space-x-2">
              <span>📊</span>
              <span>Analysis Overview</span>
            </h4>
            
            {/* Overall Score */}
            <div className="bg-gray-800/30 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[var(--text-secondary)]">Overall Score</span>
                <span className={`text-lg font-bold ${
                  analysisResults.summary.overallScore >= 80 ? 'text-green-400' :
                  analysisResults.summary.overallScore >= 60 ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {analysisResults.summary.overallScore}/100
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    analysisResults.summary.overallScore >= 80 ? 'bg-green-400' :
                    analysisResults.summary.overallScore >= 60 ? 'bg-yellow-400' :
                    'bg-red-400'
                  }`}
                  style={{ width: `${analysisResults.summary.overallScore}%` }}
                />
              </div>
            </div>

            {/* Issue Breakdown */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-800/30 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-[var(--text-primary)]">
                  {analysisResults.summary.issuesFound}
                </div>
                <div className="text-xs text-[var(--text-secondary)]">Total Issues</div>
              </div>
              <div className="bg-gray-800/30 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-red-400">
                  {analysisResults.summary.criticalIssues}
                </div>
                <div className="text-xs text-[var(--text-secondary)]">Critical</div>
              </div>
            </div>

            {/* Issue Distribution */}
            {allIssues.length > 0 && (
              <div className="space-y-2">
                <h5 className="text-sm font-medium text-[var(--text-primary)]">Issue Distribution</h5>
                {Object.entries(
                  allIssues.reduce((acc, issue) => {
                    acc[issue.severity] = (acc[issue.severity] || 0) + 1;
                    return acc;
                  }, {} as Record<string, number>)
                ).map(([severity, count]) => (
                  <div key={severity} className="flex items-center justify-between text-sm">
                    <span className={`capitalize ${
                      severity === 'critical' ? 'text-red-400' :
                      severity === 'high' ? 'text-orange-400' :
                      severity === 'medium' ? 'text-yellow-400' :
                      'text-blue-400'
                    }`}>
                      {severity}
                    </span>
                    <span className="text-[var(--text-primary)]">{count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : insightMode === 'suggestions' ? (
          <div className="p-4 space-y-4">
            <h4 className="font-medium text-[var(--text-primary)] mb-3 flex items-center space-x-2">
              <span>💡</span>
              <span>AI Suggestions</span>
            </h4>
            
            {recommendations.length > 0 ? (
              <div className="space-y-3">
                {recommendations.map((rec, index) => (
                  <div key={index} className="bg-gray-800/30 rounded-lg p-3">
                    <div className="flex items-start space-x-3">
                      <span className="text-lg">{rec.icon}</span>
                      <div className="flex-1">
                        <h5 className="font-medium text-[var(--text-primary)] mb-1">
                          {rec.title}
                        </h5>
                        <p className="text-sm text-[var(--text-secondary)]">
                          {rec.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">🤖</div>
                <h4 className="font-medium text-[var(--text-primary)] mb-2">No Suggestions Yet</h4>
                <p className="text-[var(--text-secondary)] text-sm">
                  Run an analysis to get AI-powered suggestions.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 text-center py-8">
            <div className="text-4xl mb-4">📂</div>
            <h4 className="font-medium text-[var(--text-primary)] mb-2">Select a File</h4>
            <p className="text-[var(--text-secondary)] text-sm">
              Choose a file from the explorer to view AI insights and issues.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}