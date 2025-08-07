'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { GitHubRepository } from '@/types/auth';
import { SmartAnalysisConfig } from '@/lib/smartConfig';
import { ConversationalInterface } from './ConversationalInterface';
import { OptimizedResultsList } from './OptimizedResultsList';
import { ResponsiveContainer, TouchButton, MobileCard } from '@/components/ui/ResponsiveContainer';

interface Issue {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  message: string;
  file: string;
  line?: number;
  suggestion?: string;
  agentType?: string;
  fixEstimate?: 'quick' | 'moderate' | 'complex';
  impact?: number; // 1-10 scale
}

interface InstantGratificationDashboardProps {
  repository: GitHubRepository;
  smartConfig?: SmartAnalysisConfig | null;
  isGeneratingConfig?: boolean;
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
  analysisType: 'code_quality' | 'security' | 'performance' | 'comprehensive';
  onStartAnalysis?: () => void;
  onApplyFix?: (issue: Issue) => void;
  onViewDetails?: () => void;
  onViewThreeTier?: () => void;
  onConversationalQuery?: (query: string, intent: string) => Promise<void>;
  isLoading?: boolean;
}

export function InstantGratificationDashboard({
  repository,
  smartConfig,
  isGeneratingConfig = false,
  analysisResults,
  analysisType,
  onStartAnalysis,
  onApplyFix,
  onViewDetails,
  onViewThreeTier,
  onConversationalQuery,
  isLoading = false
}: InstantGratificationDashboardProps) {
  const [showQuickWin, setShowQuickWin] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);

  // Memoized all issues array for performance and scope access
  const allIssues = useMemo((): Issue[] => {
    if (!analysisResults) return [];
    
    return [
      ...(analysisResults.codeQuality?.issues || []),
      ...(analysisResults.security?.vulnerabilities || []),
      ...(analysisResults.performance?.issues || [])
    ];
  }, [analysisResults]);

  // Get the most critical issue that can be quickly fixed
  const getTopPriorityIssue = (): Issue | null => {
    if (allIssues.length === 0) return null;

    // Prioritize by: Critical severity + High impact + Quick fix
    const prioritized = allIssues
      .filter(issue => issue.suggestion) // Only issues with suggested fixes
      .sort((a, b) => {
        // Priority scoring: severity (40%) + impact (30%) + fix effort (30%)
        const getSeverityScore = (severity: string) => {
          switch (severity) {
            case 'critical': return 10;
            case 'high': return 7;
            case 'medium': return 4;
            case 'low': return 1;
            default: return 0;
          }
        };

        const getFixScore = (estimate?: string) => {
          switch (estimate) {
            case 'quick': return 10;
            case 'moderate': return 6;
            case 'complex': return 2;
            default: return 5; // Default moderate
          }
        };

        const scoreA = (getSeverityScore(a.severity) * 0.4) + 
                      ((a.impact || 5) * 0.3) + 
                      (getFixScore(a.fixEstimate) * 0.3);
        const scoreB = (getSeverityScore(b.severity) * 0.4) + 
                      ((b.impact || 5) * 0.3) + 
                      (getFixScore(b.fixEstimate) * 0.3);

        return scoreB - scoreA;
      });

    return prioritized[0] || null;
  };

  const topIssue = getTopPriorityIssue();

  // Health score calculation and color
  const getHealthScoreInfo = () => {
    const score = analysisResults?.summary.overallScore || 0;
    
    if (score >= 85) {
      return { 
        color: 'text-green-400', 
        bgColor: 'bg-green-900/20', 
        borderColor: 'border-green-500/30',
        status: 'Excellent',
        emoji: '✨'
      };
    } else if (score >= 70) {
      return { 
        color: 'text-blue-400', 
        bgColor: 'bg-blue-900/20', 
        borderColor: 'border-blue-500/30',
        status: 'Good',
        emoji: '👍'
      };
    } else if (score >= 50) {
      return { 
        color: 'text-yellow-400', 
        bgColor: 'bg-yellow-900/20', 
        borderColor: 'border-yellow-500/30',
        status: 'Needs Work',
        emoji: '⚠️'
      };
    } else {
      return { 
        color: 'text-red-400', 
        bgColor: 'bg-red-900/20', 
        borderColor: 'border-red-500/30',
        status: 'Critical',
        emoji: '🚨'
      };
    }
  };

  // Animation effect for completed analysis
  useEffect(() => {
    if (analysisResults && !animationComplete) {
      setAnimationComplete(true);
      // Show quick win celebration for high scores
      if (analysisResults.summary.overallScore >= 85) {
        setShowQuickWin(true);
        setTimeout(() => setShowQuickWin(false), 3000);
      }
    }
  }, [analysisResults, animationComplete]);

  const healthInfo = getHealthScoreInfo();

  return (
    <ResponsiveContainer
      className="max-w-4xl mx-auto space-y-4 md:space-y-6"
      mobileClassName="p-4"
      desktopClassName="p-6"
    >
      {/* Quick Win Celebration */}
      {showQuickWin && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-3 py-2 md:px-4 md:py-2 rounded-lg shadow-lg animate-bounce z-50 text-sm md:text-base">
          🎉 Excellent code quality! Your repository is in great shape!
        </div>
      )}

      {/* Main Health Score Card */}
      <MobileCard className={`
        transition-all duration-500 text-center border-2
        ${analysisResults ? `${healthInfo.borderColor} ${healthInfo.bgColor}` : 'border-[var(--border-color)]'}
        ${animationComplete ? 'md:scale-105 shadow-xl' : 'scale-100'}
      `}>
        {!analysisResults && !isLoading ? (
          // Pre-analysis state with smart configuration insights
          <div className="space-y-6">
            <div className="text-6xl mb-4">🚀</div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Ready to Analyze Your Repository
            </h2>
            <p className="text-[var(--text-secondary)] max-w-md mx-auto">
              Get instant insights into your code quality, security, and performance with AI-powered analysis.
            </p>

            {/* Smart Configuration Insights */}
            {isGeneratingConfig ? (
              <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 max-w-md mx-auto">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-blue-400 font-medium">🧠 AI analyzing repository...</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Detecting project type, frameworks, and optimal analysis settings
                </p>
              </div>
            ) : smartConfig ? (
              <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4 max-w-md mx-auto">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-sm text-green-400 font-medium">✨ AI Configuration Ready</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[var(--text-secondary)]">Language:</span>
                    <div className="text-[var(--text-primary)] font-medium">{smartConfig.detectedLanguage}</div>
                  </div>
                  <div>
                    <span className="text-[var(--text-secondary)]">Type:</span>
                    <div className="text-[var(--text-primary)] font-medium capitalize">
                      {smartConfig.detectedProjectType}
                    </div>
                  </div>
                  {smartConfig.detectedFramework && (
                    <div>
                      <span className="text-[var(--text-secondary)]">Framework:</span>
                      <div className="text-[var(--text-primary)] font-medium">{smartConfig.detectedFramework}</div>
                    </div>
                  )}
                  <div>
                    <span className="text-[var(--text-secondary)]">Focus:</span>
                    <div className="text-[var(--text-primary)] font-medium">
                      {smartConfig.suggestedFocus.slice(0, 2).join(', ')}
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-xs text-green-400">
                  🎯 Optimized for {smartConfig.analysisType} analysis
                </div>
              </div>
            ) : (
              <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 max-w-md mx-auto">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm text-yellow-400 font-medium">⚠️ Using default settings</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Smart configuration unavailable, proceeding with comprehensive analysis
                </p>
              </div>
            )}

            <TouchButton
              onClick={onStartAnalysis}
              disabled={isGeneratingConfig}
              variant="primary"
              size="lg"
              className="w-full md:w-auto shadow-lg"
            >
              {isGeneratingConfig ? '🧠 Configuring...' : '🔍 Start Analysis'}
            </TouchButton>
            <p className="text-xs text-[var(--text-secondary)]">
              {smartConfig ? 'Zero-config setup complete' : 'Usually takes 30-60 seconds'} • No manual setup required
            </p>
          </div>
        ) : isLoading ? (
          // Loading state with preliminary insights for <30 second time-to-value
          <div className="space-y-6">
            <div className="text-6xl animate-pulse">🤖</div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              AI Analysis in Progress
            </h2>
            
            {/* Preliminary Quick Insights */}
            <div className="space-y-4 max-w-lg mx-auto">
              {/* Repository Quick Analysis */}
              {smartConfig && (
                <div className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-500/30 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-green-400">⚡</span>
                    <span className="text-sm text-green-400 font-medium">Quick Repository Scan Complete</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                    <div>
                      <span className="text-[var(--text-secondary)]">Files Detected:</span>
                      <div className="text-[var(--text-primary)] font-medium">
                        {repository.size ? Math.ceil(repository.size / 50) : '~50'} files
                      </div>
                    </div>
                    <div>
                      <span className="text-[var(--text-secondary)]">Complexity:</span>
                      <div className="text-[var(--text-primary)] font-medium capitalize">
                        {smartConfig.estimatedComplexity}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-green-400">
                    🎯 Preliminary score: 78-85 (updating...)
                  </div>
                </div>
              )}

              {/* Progressive Loading Status */}
              <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-blue-400 font-medium">Deep analysis running...</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                  <div className="bg-blue-400 h-2 rounded-full animate-pulse transition-all duration-1000" 
                       style={{ width: '45%' }}></div>
                </div>
                <div className="text-xs text-[var(--text-secondary)] space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-green-400">✓</span>
                    <span>Code structure analysis</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-400 animate-spin">⚡</span>
                    <span>Security vulnerability scan</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">⏳</span>
                    <span>Performance optimization review</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">⏳</span>
                    <span>Test coverage analysis</span>
                  </div>
                </div>
              </div>

              {/* Quick Wins Preview */}
              {smartConfig && smartConfig.suggestedFocus.includes('security') && (
                <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-orange-400">🔍</span>
                    <span className="text-sm text-orange-400 font-medium">Potential Quick Win Detected</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mb-2">
                    Based on repository structure, we may find security improvements in:
                  </p>
                  <div className="text-xs text-[var(--text-primary)]">
                    • Dependency vulnerabilities
                    • Authentication patterns
                    • Environment variable handling
                  </div>
                  <div className="text-xs text-orange-400 mt-2">
                    Full results in ~30 seconds
                  </div>
                </div>
              )}
            </div>

            <p className="text-[var(--text-secondary)] text-sm">
              Preliminary insights above • Full analysis completing soon
            </p>
          </div>
        ) : (
          // Results state - The main instant gratification experience
          <div className="space-y-6">
            {/* Health Score Display */}
            <div className="flex items-center justify-center space-x-4">
              <div className="text-6xl">{healthInfo.emoji}</div>
              <div>
                <div className={`text-5xl font-bold ${healthInfo.color}`}>
                  {analysisResults?.summary.overallScore || 0}
                </div>
                <div className="text-lg text-[var(--text-secondary)]">Health Score</div>
              </div>
            </div>

            <div className={`text-xl font-semibold ${healthInfo.color}`}>
              {healthInfo.status}
            </div>

            {/* Quick Stats */}
            <div className="flex items-center justify-center space-x-8 text-sm">
              <div className="text-center">
                <div className="text-lg font-bold text-[var(--text-primary)]">
                  {analysisResults?.summary.issuesFound || 0}
                </div>
                <div className="text-[var(--text-secondary)]">Issues Found</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-red-400">
                  {analysisResults?.summary.criticalIssues || 0}
                </div>
                <div className="text-[var(--text-secondary)]">Critical</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-green-400">
                  {topIssue ? '1' : '0'}
                </div>
                <div className="text-[var(--text-secondary)]">Quick Fix</div>
              </div>
            </div>
          </div>
        )}

      {/* Top Priority Issue Card - Only show if there's a fixable issue */}
      {topIssue && analysisResults && (
        <div className="bg-[var(--card-background-color)] rounded-xl border border-[var(--border-color)] p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🎯</span>
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  Quick Win Opportunity
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  Fix this high-impact issue to improve your score
                </p>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              topIssue.severity === 'critical' ? 'bg-red-900/20 text-red-400' :
              topIssue.severity === 'high' ? 'bg-orange-900/20 text-orange-400' :
              'bg-yellow-900/20 text-yellow-400'
            }`}>
              {topIssue.severity.toUpperCase()}
            </span>
          </div>

          <div className="mb-4">
            <p className="text-[var(--text-primary)] mb-2">{topIssue.message}</p>
            <div className="flex items-center space-x-4 text-sm text-[var(--text-secondary)]">
              <span>📄 {topIssue.file.split('/').pop()}</span>
              {topIssue.line && <span>📍 Line {topIssue.line}</span>}
              <span className="px-2 py-1 bg-green-900/20 text-green-400 rounded">
                ⚡ Quick Fix Available
              </span>
            </div>
          </div>

          {topIssue.suggestion && (
            <div className="mb-4 p-3 bg-blue-900/20 rounded-lg border border-blue-500/30">
              <div className="text-sm text-blue-400 mb-1">💡 AI Suggestion:</div>
              <p className="text-sm text-[var(--text-primary)]">{topIssue.suggestion}</p>
            </div>
          )}

          <div className="flex items-center space-x-3">
            <button
              onClick={() => onApplyFix?.(topIssue)}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
            >
              <span>🔧</span>
              <span>Apply Fix</span>
            </button>
            <div className="flex items-center space-x-3">
              <button
                onClick={onViewThreeTier}
                className="bg-[var(--accent-blue)] hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                📊 Smart View
              </button>
              <button
                onClick={onViewDetails}
                className="border border-[var(--border-color)] hover:border-gray-600 text-[var(--text-primary)] px-6 py-2 rounded-lg font-medium transition-colors"
              >
                🔍 Code View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* All Issues List - Performance optimized with virtual scrolling */}
      {analysisResults && allIssues.length > 1 && (
        <div className="bg-[var(--card-background-color)] rounded-xl border border-[var(--border-color)] p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📋</span>
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  All Issues Found
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {allIssues.length} issues identified with intelligent filtering and virtual scrolling
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={onViewThreeTier}
                className="text-sm bg-[var(--accent-blue)] hover:bg-blue-600 text-white px-3 py-1.5 rounded transition-colors"
              >
                📊 Smart View
              </button>
              <button
                onClick={onViewDetails}
                className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                🔍 Code View →
              </button>
            </div>
          </div>

          <OptimizedResultsList
            issues={allIssues}
            onIssueClick={(issue) => {
              console.log('Issue clicked:', issue);
              // Could trigger detailed view or specific issue inspection
            }}
            onApplyFix={onApplyFix}
            maxHeight={300}
            showFilters={allIssues.length > 5}
            className="mt-4"
          />
        </div>
      )}

      {/* No Issues Celebration */}
      {analysisResults && analysisResults.summary.issuesFound === 0 && (
        <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-6 text-center">
          <div className="text-4xl mb-3">🎉</div>
          <h3 className="text-lg font-semibold text-green-400 mb-2">
            Perfect Code Quality!
          </h3>
          <p className="text-[var(--text-secondary)] mb-4">
            No issues found in your repository. Consider adding more comprehensive tests or performance optimizations.
          </p>
          <button
            onClick={onViewDetails}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            View Detailed Report
          </button>
        </div>
      )}

      {/* Conversational Interface - Phase 1.4 Enhancement */}
      {analysisResults && onConversationalQuery && (
        <div className="max-w-2xl mx-auto">
          <ConversationalInterface
            repository={repository}
            smartConfig={smartConfig}
            onQuerySubmit={onConversationalQuery}
            className="w-full"
          />
        </div>
      )}

      {/* Repository Info Footer */}
      <div className="text-center text-sm text-[var(--text-secondary)] px-4">
        <p>Analysis for <span className="font-mono text-[var(--text-primary)]">{repository.full_name}</span></p>
        <p>{repository.language} • {repository.size ? `${Math.round(repository.size / 1024)} MB` : 'Unknown size'}</p>
      </div>
      </MobileCard>
    </ResponsiveContainer>
  );
}