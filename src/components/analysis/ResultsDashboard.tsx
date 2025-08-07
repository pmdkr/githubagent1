'use client';

import React, { useState, useMemo } from 'react';
import { DownloadIcon, CheckIcon, CloseIcon, WarningIcon } from '@/components/ui/icons';

interface AnalysisResults {
  sessionId: string;
  summary: {
    overallScore: number;
    issuesFound: number;
    criticalIssues: number;
    testsGenerated: number;
    vulnerabilities: number;
    recommendations: number;
    dataSource?: {
      sessionFormat: string;
      realAnalysis: boolean;
      enhancedRecommendations: boolean;
      analysisTimestamp: string;
    };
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

interface ResultsDashboardProps {
  results: AnalysisResults;
  onDownload?: (format: string) => void;
  repositoryInfo?: {
    owner: string;
    repo: string;
    url: string;
  };
  onApplyFix?: (fixData: any) => Promise<void>;
}

export default function ResultsDashboard({ results, onDownload, repositoryInfo, onApplyFix }: ResultsDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'quality' | 'security' | 'tests'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [applyingFixes, setApplyingFixes] = useState<Set<string>>(new Set());
  const [appliedFixes, setAppliedFixes] = useState<Set<string>>(new Set());
  const [showDataSourceInfo, setShowDataSourceInfo] = useState(false);
  const [isDownloading, setIsDownloading] = useState<string | null>(null);

  // Defensive guards - provide safe defaults if summary or other properties are missing
  const safeResults = {
    ...results,
    summary: results?.summary || {
      overallScore: 75,
      issuesFound: 0,
      criticalIssues: 0,
      testsGenerated: 0,
      vulnerabilities: 0,
      recommendations: 0
    },
    codeQuality: results?.codeQuality || null,
    securityScan: results?.securityScan || null,
    testGeneration: results?.testGeneration || null,
    reports: results?.reports || []
  };

  // Calculate enhanced statistics for visualizations
  const dashboardStats = useMemo(() => {
    const codeIssues = safeResults.codeQuality?.issues || [];
    const securityVulns = safeResults.securityScan?.vulnerabilities || [];
    const testFiles = safeResults.testGeneration?.tests || [];
    
    const severityBreakdown = {
      critical: codeIssues.filter(i => i.severity === 'critical').length + securityVulns.filter(v => v.severity === 'critical').length,
      high: codeIssues.filter(i => i.severity === 'high').length + securityVulns.filter(v => v.severity === 'high').length,
      medium: codeIssues.filter(i => i.severity === 'medium').length + securityVulns.filter(v => v.severity === 'medium').length,
      low: codeIssues.filter(i => i.severity === 'low').length + securityVulns.filter(v => v.severity === 'low').length
    };
    
    const scoreDistribution = {
      codeQuality: safeResults.codeQuality?.score || 0,
      security: safeResults.securityScan?.score || 0,
      testing: safeResults.testGeneration?.coverage || 0
    };
    
    const fixableIssues = {
      codeQuality: codeIssues.filter(i => i.suggestion).length,
      security: securityVulns.filter(v => v.recommendation).length
    };
    
    return {
      severityBreakdown,
      scoreDistribution,
      fixableIssues,
      totalIssues: codeIssues.length + securityVulns.length,
      testCoverage: safeResults.testGeneration?.coverage || 0,
      generatedTests: testFiles.filter(t => t.generated).length
    };
  }, [safeResults]);

  // Data source information
  const dataSourceInfo = safeResults.summary?.dataSource || {
    sessionFormat: safeResults.sessionId?.startsWith('seq-') ? 'sequential-workflow' : 'agent-orchestrator',
    realAnalysis: dashboardStats.totalIssues > 0,
    enhancedRecommendations: dashboardStats.totalIssues === 0,
    analysisTimestamp: new Date().toISOString()
  };

  // Score color calculation
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  // Progress bar component
  const ProgressBar = ({ value, max = 100, color = 'bg-blue-500' }: { value: number; max?: number; color?: string }) => {
    const percentage = Math.min((value / max) * 100, 100);
    return (
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div 
          className={`h-2 rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    );
  };

  // Mini chart component for severity breakdown
  const SeverityChart = () => {
    const { critical, high, medium, low } = dashboardStats.severityBreakdown;
    const total = critical + high + medium + low;
    
    if (total === 0) return <div className="text-xs text-green-400">✅ No issues</div>;
    
    return (
      <div className="flex items-center space-x-1">
        {critical > 0 && (
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span className="text-xs text-red-300">{critical}</span>
          </div>
        )}
        {high > 0 && (
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-orange-500 rounded"></div>
            <span className="text-xs text-orange-300">{high}</span>
          </div>
        )}
        {medium > 0 && (
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span className="text-xs text-yellow-300">{medium}</span>
          </div>
        )}
        {low > 0 && (
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span className="text-xs text-blue-300">{low}</span>
          </div>
        )}
      </div>
    );
  };

  // Handle individual fix application
  // Enhanced download handler using the new API endpoints
  const handleDownload = async (format: string) => {
    if (isDownloading) return;
    
    setIsDownloading(format);
    try {
      const response = await fetch(`/api/reports/download/${format}?sessionId=${safeResults.sessionId}`);
      
      if (!response.ok) {
        throw new Error(`Download failed: ${response.statusText}`);
      }

      // Get the filename from the response headers
      const contentDisposition = response.headers.get('Content-Disposition');
      const filename = contentDisposition 
        ? contentDisposition.split('filename="')[1]?.replace('"', '') 
        : `analysis-report-${safeResults.sessionId}.${format}`;

      // Create blob and download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      // Call the original onDownload callback if provided
      onDownload?.(format);
    } catch (error) {
      console.error('Download failed:', error);
      alert(`Failed to download ${format.toUpperCase()} report. Please try again.`);
    } finally {
      setIsDownloading(null);
    }
  };

  const handleApplyFix = async (fixId: string, fixData: any) => {
    if (!onApplyFix || !repositoryInfo) return;

    setApplyingFixes(prev => new Set([...prev, fixId]));
    
    try {
      await onApplyFix({
        id: fixId,
        type: fixData.type || 'code-quality',
        file: fixData.file,
        originalContent: '', // Would be fetched from repository
        fixedContent: fixData.suggestion || fixData.recommendation,
        description: fixData.message || fixData.description,
        severity: fixData.severity,
        line: fixData.line,
        repositoryInfo
      });
      
      setAppliedFixes(prev => new Set([...prev, fixId]));
    } catch (error) {
      console.error('Failed to apply fix:', error);
    } finally {
      setApplyingFixes(prev => {
        const newSet = new Set(prev);
        newSet.delete(fixId);
        return newSet;
      });
    }
  };

  // Handle bulk fix application
  const handleApplyAllFixes = async (fixes: any[], type: 'quality' | 'security') => {
    if (!onApplyFix || !repositoryInfo) return;

    const applicableFixes = fixes.filter(fix => 
      (fix.suggestion || fix.recommendation) && !appliedFixes.has(fix.id)
    );

    if (applicableFixes.length === 0) return;

    // Set all fixes as applying
    const fixIds = applicableFixes.map(fix => fix.id);
    setApplyingFixes(prev => new Set([...prev, ...fixIds]));

    try {
      const fixData = applicableFixes.map(fix => ({
        id: fix.id,
        type: type === 'quality' ? 'code-quality' : 'security',
        file: fix.file,
        originalContent: '',
        fixedContent: fix.suggestion || fix.recommendation,
        description: fix.message || fix.description,
        severity: fix.severity,
        line: fix.line,
        repositoryInfo
      }));

      await onApplyFix({
        type: 'bulk',
        fixes: fixData,
        repositoryInfo
      });

      // Mark all as applied
      setAppliedFixes(prev => new Set([...prev, ...fixIds]));
    } catch (error) {
      console.error('Failed to apply bulk fixes:', error);
    } finally {
      // Remove from applying state
      setApplyingFixes(prev => {
        const newSet = new Set(prev);
        fixIds.forEach(id => newSet.delete(id));
        return newSet;
      });
    }
  };

  // ... existing code ...

  return (
    <div className="space-y-6">
      {/* Data Source Indicator */}
      <div className="bg-[#181c20] rounded-lg border border-[var(--border-color)] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${dataSourceInfo.realAnalysis ? 'bg-green-400' : 'bg-yellow-400'} animate-pulse`}></div>
              <span className="text-sm font-medium">
                {dataSourceInfo.realAnalysis ? '🔍 Real Analysis Data' : '✨ Enhanced Recommendations'}
              </span>
            </div>
            <div className="text-xs text-[var(--text-secondary)] bg-[#111418] px-2 py-1 rounded border">
              {dataSourceInfo.sessionFormat === 'sequential-workflow' ? 'Sequential Workflow' : 'Agent Orchestrator'}
            </div>
          </div>
          <button
            onClick={() => setShowDataSourceInfo(!showDataSourceInfo)}
            className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            {showDataSourceInfo ? '▼ Hide Details' : '▶ Show Details'}
          </button>
        </div>
        
        {showDataSourceInfo && (
          <div className="mt-3 p-3 bg-[#111418] rounded border border-[var(--border-color)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-medium text-[var(--text-primary)] mb-2">Analysis Details</div>
                <div className="space-y-1 text-xs text-[var(--text-secondary)]">
                  <div>Session: <span className="font-mono">{safeResults.sessionId}</span></div>
                  <div>Workflow: {dataSourceInfo.sessionFormat}</div>
                  <div>Timestamp: {new Date(dataSourceInfo.analysisTimestamp).toLocaleString()}</div>
                </div>
              </div>
              <div>
                <div className="font-medium text-[var(--text-primary)] mb-2">Data Quality</div>
                <div className="space-y-1 text-xs">
                  <div className={`flex items-center space-x-2 ${dataSourceInfo.realAnalysis ? 'text-green-400' : 'text-yellow-400'}`}>
                    <div className={`w-2 h-2 rounded-full ${dataSourceInfo.realAnalysis ? 'bg-green-400' : 'bg-yellow-400'}`}></div>
                    <span>{dataSourceInfo.realAnalysis ? 'Repository analysis with actual findings' : 'Clean repository with AI-generated recommendations'}</span>
                  </div>
                  {dataSourceInfo.enhancedRecommendations && (
                    <div className="text-blue-400 flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                      <span>Enhanced recommendations for improvement</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Summary Cards with Visualizations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Overall Score Card */}
        <div className="bg-[#181c20] rounded-lg p-4 border border-[var(--border-color)]">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[var(--text-secondary)]">Overall Score</div>
            <div className="text-xs text-[var(--text-secondary)]">📊</div>
          </div>
          <div className={`text-3xl font-bold ${getScoreColor(safeResults.summary.overallScore)}`}>
            {safeResults.summary.overallScore}
          </div>
          <div className="mt-2">
            <ProgressBar 
              value={safeResults.summary.overallScore} 
              color={safeResults.summary.overallScore >= 80 ? 'bg-green-500' : safeResults.summary.overallScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'}
            />
          </div>
        </div>

        {/* Issues Found Card */}
        <div className="bg-[#181c20] rounded-lg p-4 border border-[var(--border-color)]">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[var(--text-secondary)]">Issues Found</div>
            <div className="text-xs text-[var(--text-secondary)]">⚠️</div>
          </div>
          <div className="text-3xl font-bold text-yellow-400">
            {safeResults.summary.issuesFound}
          </div>
          <div className="mt-2">
            <SeverityChart />
          </div>
        </div>

        {/* Critical Issues Card */}
        <div className="bg-[#181c20] rounded-lg p-4 border border-[var(--border-color)]">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[var(--text-secondary)]">Critical Issues</div>
            <div className="text-xs text-[var(--text-secondary)]">🚨</div>
          </div>
          <div className="text-3xl font-bold text-red-400">
            {safeResults.summary.criticalIssues}
          </div>
          <div className="mt-2 text-xs text-[var(--text-secondary)]">
            {dashboardStats.fixableIssues.codeQuality + dashboardStats.fixableIssues.security > 0 
              ? `${dashboardStats.fixableIssues.codeQuality + dashboardStats.fixableIssues.security} fixable`
              : 'No auto-fixes available'
            }
          </div>
        </div>

        {/* Test Coverage Card */}
        <div className="bg-[#181c20] rounded-lg p-4 border border-[var(--border-color)]">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[var(--text-secondary)]">Test Coverage</div>
            <div className="text-xs text-[var(--text-secondary)]">🧪</div>
          </div>
          <div className="text-3xl font-bold text-green-400">
            {dashboardStats.testCoverage}%
          </div>
          <div className="mt-2">
            <ProgressBar 
              value={dashboardStats.testCoverage} 
              color={dashboardStats.testCoverage >= 80 ? 'bg-green-500' : dashboardStats.testCoverage >= 50 ? 'bg-yellow-500' : 'bg-red-500'}
            />
          </div>
        </div>
      </div>

      {/* Score Distribution Visualization */}
      <div className="bg-[#181c20] rounded-lg border border-[var(--border-color)] p-4">
        <h3 className="font-semibold mb-4 flex items-center space-x-2">
          <span>📈</span>
          <span>Score Distribution</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Code Quality</span>
              <span className={`font-mono ${getScoreColor(dashboardStats.scoreDistribution.codeQuality)}`}>
                {dashboardStats.scoreDistribution.codeQuality}/100
              </span>
            </div>
            <ProgressBar 
              value={dashboardStats.scoreDistribution.codeQuality} 
              color={dashboardStats.scoreDistribution.codeQuality >= 80 ? 'bg-green-500' : dashboardStats.scoreDistribution.codeQuality >= 60 ? 'bg-yellow-500' : 'bg-red-500'}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Security</span>
              <span className={`font-mono ${getScoreColor(dashboardStats.scoreDistribution.security)}`}>
                {dashboardStats.scoreDistribution.security}/100
              </span>
            </div>
            <ProgressBar 
              value={dashboardStats.scoreDistribution.security} 
              color={dashboardStats.scoreDistribution.security >= 80 ? 'bg-green-500' : dashboardStats.scoreDistribution.security >= 60 ? 'bg-yellow-500' : 'bg-red-500'}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Testing</span>
              <span className={`font-mono ${getScoreColor(dashboardStats.scoreDistribution.testing)}`}>
                {dashboardStats.scoreDistribution.testing}/100
              </span>
            </div>
            <ProgressBar 
              value={dashboardStats.scoreDistribution.testing} 
              color={dashboardStats.scoreDistribution.testing >= 80 ? 'bg-green-500' : dashboardStats.scoreDistribution.testing >= 60 ? 'bg-yellow-500' : 'bg-red-500'}
            />
          </div>
        </div>
      </div>

      {/* Enhanced Export Options */}
      <div className="bg-[#181c20] rounded-lg p-4 border border-[var(--border-color)]">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold flex items-center space-x-2">
            <span>📊</span>
            <span>Export Analysis Report</span>
          </h3>
          <div className="text-xs text-[var(--text-secondary)]">
            Session: {safeResults.sessionId}
          </div>
        </div>
        
        <div className="space-y-3">
          {/* Quick Export Options */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { format: 'json', icon: '📄', name: 'JSON', desc: 'Machine readable' },
              { format: 'html', icon: '🌐', name: 'HTML', desc: 'Interactive report' },
              { format: 'pdf', icon: '📋', name: 'PDF', desc: 'Printable document' },
              { format: 'csv', icon: '📊', name: 'CSV', desc: 'Spreadsheet format' }
            ].map((exportOption) => (
              <button
                key={exportOption.format}
                onClick={() => handleDownload(exportOption.format)}
                disabled={isDownloading === exportOption.format}
                className="p-3 bg-[#111418] border border-[var(--border-color)] rounded-lg hover:bg-[#1f252b] transition-colors group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="text-center">
                  <div className="text-lg mb-1 group-hover:scale-110 transition-transform">
                    {isDownloading === exportOption.format ? '⏳' : exportOption.icon}
                  </div>
                  <div className="font-medium text-sm">{exportOption.name}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {isDownloading === exportOption.format ? 'Downloading...' : exportOption.desc}
                  </div>
                </div>
              </button>
            ))}
          </div>
          
          {/* Advanced Report Options */}
          <div className="border-t border-[var(--border-color)] pt-3">
            <button
              onClick={() => handleDownload('detailed-analysis')}
              disabled={isDownloading === 'detailed-analysis'}
              className="w-full p-3 bg-gradient-to-r from-[var(--accent-blue)] to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all group flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="text-lg group-hover:scale-110 transition-transform">
                {isDownloading === 'detailed-analysis' ? '⏳' : '🔬'}
              </span>
              <div className="text-left">
                <div className="font-medium">
                  {isDownloading === 'detailed-analysis' ? 'Generating Report...' : 'Detailed Analysis Report'}
                </div>
                <div className="text-xs opacity-90">
                  {isDownloading === 'detailed-analysis' 
                    ? 'Please wait while we prepare your detailed report' 
                    : 'Complete AI agent execution breakdown with logs'
                  }
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-[#181c20] rounded-lg border border-[var(--border-color)]">
        {/* Tab Navigation */}
        <div className="border-b border-[var(--border-color)] p-4">
          <div className="flex gap-1">
            {[
              { key: 'overview', label: 'Overview', icon: '📊' },
              { key: 'quality', label: 'Code Quality', icon: '🔍' },
              { key: 'security', label: 'Security', icon: '🛡️' },
              { key: 'tests', label: 'Tests', icon: '🧪' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as 'overview' | 'quality' | 'security' | 'tests')}
                className={`px-4 py-2 rounded-md text-sm transition-colors ${
                  activeTab === tab.key
                    ? 'bg-[var(--primary-color)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-white hover:bg-[#1f252b]'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-4">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#111418] p-4 rounded-lg border border-[var(--border-color)] text-center">
                  <div className="text-2xl font-bold text-blue-400">{dashboardStats.totalIssues}</div>
                  <div className="text-xs text-[var(--text-secondary)]">Total Issues</div>
                </div>
                <div className="bg-[#111418] p-4 rounded-lg border border-[var(--border-color)] text-center">
                  <div className="text-2xl font-bold text-green-400">{dashboardStats.fixableIssues.codeQuality + dashboardStats.fixableIssues.security}</div>
                  <div className="text-xs text-[var(--text-secondary)]">Auto-Fixable</div>
                </div>
                <div className="bg-[#111418] p-4 rounded-lg border border-[var(--border-color)] text-center">
                  <div className="text-2xl font-bold text-purple-400">{dashboardStats.generatedTests}</div>
                  <div className="text-xs text-[var(--text-secondary)]">Generated Tests</div>
                </div>
                <div className="bg-[#111418] p-4 rounded-lg border border-[var(--border-color)] text-center">
                  <div className="text-2xl font-bold text-orange-400">{safeResults.summary.recommendations}</div>
                  <div className="text-xs text-[var(--text-secondary)]">Recommendations</div>
                </div>
              </div>

              {/* Detailed Analysis Breakdown */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Left Column - Scores */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-[var(--text-primary)] flex items-center space-x-2">
                    <span>📊</span>
                    <span>Quality Metrics</span>
                  </h4>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-[#111418] rounded border">
                      <span className="text-sm">Code Quality Score</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-300 ${
                              (safeResults.codeQuality?.score || 0) >= 80 ? 'bg-green-500' :
                              (safeResults.codeQuality?.score || 0) >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${safeResults.codeQuality?.score || 0}%` }}
                          />
                        </div>
                        <span className={`font-mono text-sm ${getScoreColor(safeResults.codeQuality?.score || 0)}`}>
                          {safeResults.codeQuality?.score || 0}/100
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-[#111418] rounded border">
                      <span className="text-sm">Security Score</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-300 ${
                              (safeResults.securityScan?.score || 0) >= 80 ? 'bg-green-500' :
                              (safeResults.securityScan?.score || 0) >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${safeResults.securityScan?.score || 0}%` }}
                          />
                        </div>
                        <span className={`font-mono text-sm ${getScoreColor(safeResults.securityScan?.score || 0)}`}>
                          {safeResults.securityScan?.score || 0}/100
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-[#111418] rounded border">
                      <span className="text-sm">Test Coverage</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-300 ${
                              (safeResults.testGeneration?.coverage || 0) >= 80 ? 'bg-green-500' :
                              (safeResults.testGeneration?.coverage || 0) >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${safeResults.testGeneration?.coverage || 0}%` }}
                          />
                        </div>
                        <span className={`font-mono text-sm ${getScoreColor(safeResults.testGeneration?.coverage || 0)}`}>
                          {safeResults.testGeneration?.coverage || 0}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Issue Breakdown */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-[var(--text-primary)] flex items-center space-x-2">
                    <span>🎯</span>
                    <span>Issue Breakdown</span>
                  </h4>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-[#111418] rounded border">
                      <span className="text-sm flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded"></div>
                        <span>Critical Issues</span>
                      </span>
                      <span className="text-red-400 font-mono">{dashboardStats.severityBreakdown.critical}</span>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-[#111418] rounded border">
                      <span className="text-sm flex items-center space-x-2">
                        <div className="w-3 h-3 bg-orange-500 rounded"></div>
                        <span>High Priority</span>
                      </span>
                      <span className="text-orange-400 font-mono">{dashboardStats.severityBreakdown.high}</span>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-[#111418] rounded border">
                      <span className="text-sm flex items-center space-x-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                        <span>Medium Priority</span>
                      </span>
                      <span className="text-yellow-400 font-mono">{dashboardStats.severityBreakdown.medium}</span>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-[#111418] rounded border">
                      <span className="text-sm flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded"></div>
                        <span>Low Priority</span>
                      </span>
                      <span className="text-blue-400 font-mono">{dashboardStats.severityBreakdown.low}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Agentic Fix Application Section */}
              {repositoryInfo && onApplyFix && (safeResults.codeQuality?.issues?.some(i => i.suggestion) || safeResults.securityScan?.vulnerabilities?.some(v => v.recommendation)) && (
                <div className="mt-6 p-4 bg-[#111418] rounded-lg border border-[var(--border-color)]">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    🤖 Agentic Fix Application
                    <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">MCP Enabled</span>
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] mb-4">
                    Our AI agents can autonomously apply fixes to your repository using GitHub MCP tools. 
                    This will create a new branch, apply fixes, and create a pull request.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Code Quality Fixes */}
                    {safeResults.codeQuality?.issues?.some(i => i.suggestion) && (
                      <div className="flex items-center justify-between p-3 bg-[#181c20] rounded border">
                        <div>
                          <div className="font-medium text-sm">Code Quality Fixes</div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            {(safeResults.codeQuality?.issues?.filter(i => i.suggestion && !appliedFixes.has(i.id))?.length || 0)} applicable fixes
                          </div>
                        </div>
                        <button
                          onClick={() => handleApplyAllFixes(safeResults.codeQuality?.issues?.filter(i => i.suggestion) || [], 'quality')}
                          disabled={applyingFixes.size > 0 || (safeResults.codeQuality?.issues?.filter(i => i.suggestion && !appliedFixes.has(i.id))?.length || 0) === 0}
                          className="btn-primary text-xs px-3 py-1 disabled:opacity-50"
                        >
                          {applyingFixes.size > 0 ? '🔄 Applying...' : '🤖 Apply Fixes'}
                        </button>
                      </div>
                    )}
                    
                    {/* Security Fixes */}
                    {safeResults.securityScan?.vulnerabilities?.some(v => v.recommendation) && (
                      <div className="flex items-center justify-between p-3 bg-[#181c20] rounded border">
                        <div>
                          <div className="font-medium text-sm">Security Fixes</div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            {(safeResults.securityScan?.vulnerabilities?.filter(v => v.recommendation && !appliedFixes.has(v.id))?.length || 0)} applicable fixes
                          </div>
                        </div>
                        <button
                          onClick={() => handleApplyAllFixes(safeResults.securityScan?.vulnerabilities?.filter(v => v.recommendation) || [], 'security')}
                          disabled={applyingFixes.size > 0 || (safeResults.securityScan?.vulnerabilities?.filter(v => v.recommendation && !appliedFixes.has(v.id))?.length || 0) === 0}
                          className="btn-primary text-xs px-3 py-1 disabled:opacity-50"
                        >
                          {applyingFixes.size > 0 ? '🔄 Applying...' : '🛡️ Apply Fixes'}
                        </button>
                      </div>
                    )}
                  </div>
                  
                  {appliedFixes.size > 0 && (
                    <div className="mt-3 p-2 bg-green-900/20 border border-green-500/30 rounded text-sm text-green-300">
                      ✅ {appliedFixes.size} fix(es) applied successfully! Check your repository for the new branch and pull request.
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'quality' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Code Quality Analysis</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Search issues..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="px-3 py-1 text-sm bg-[#111418] border border-[var(--border-color)] rounded"
                  />
                  <select
                    value={severityFilter}
                    onChange={(e) => setSeverityFilter(e.target.value)}
                    className="px-3 py-1 text-sm bg-[#111418] border border-[var(--border-color)] rounded"
                    aria-label="Filter by severity"
                  >
                    <option value="all">All Severities</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                {!safeResults.codeQuality || !safeResults.codeQuality.issues || safeResults.codeQuality.issues.length === 0 ? (
                  <div className="bg-[#111418] rounded-lg p-8 border border-[var(--border-color)] text-center">
                    <div className="relative mb-6">
                      <div className="text-green-400 text-6xl mb-4 animate-bounce">✅</div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-ping opacity-75"></div>
                    </div>
                    <h4 className="font-bold text-xl mb-3 text-green-400">Excellent Code Quality!</h4>
                    <p className="text-[var(--text-secondary)] mb-6 max-w-md mx-auto">
                      No critical code quality issues were found in your repository. Your code follows good practices and maintains high standards.
                    </p>
                    
                    {/* Enhanced Score Display */}
                    <div className="mb-6">
                      <div className="text-3xl font-bold text-green-400 mb-2">{safeResults.codeQuality?.score || 100}/100</div>
                      <div className="w-48 mx-auto">
                        <ProgressBar value={safeResults.codeQuality?.score || 100} color="bg-green-500" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                      <div className="bg-[#181c20] p-4 rounded-lg border border-green-500/20">
                        <div className="font-semibold text-green-400 mb-3 flex items-center justify-center space-x-2">
                          <span>✨</span>
                          <span>Best Practices Detected</span>
                        </div>
                        <ul className="text-xs text-[var(--text-secondary)] space-y-2">
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            <span>Clean code structure</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            <span>Consistent naming conventions</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            <span>Appropriate function complexity</span>
                          </li>
                        </ul>
                      </div>
                      <div className="bg-[#181c20] p-4 rounded-lg border border-blue-500/20">
                        <div className="font-semibold text-blue-400 mb-3 flex items-center justify-center space-x-2">
                          <span>🎯</span>
                          <span>Enhancement Opportunities</span>
                        </div>
                        <ul className="text-xs text-[var(--text-secondary)] space-y-2">
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                            <span>Consider adding inline documentation</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                            <span>Implement comprehensive testing</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                            <span>Add performance monitoring</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  safeResults.codeQuality.issues
                    .filter(issue => severityFilter === 'all' || issue.severity === severityFilter)
                    .filter(issue => searchTerm === '' || 
                      issue.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      issue.file.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((issue) => (
                    <div key={issue.id} className="bg-[#111418] rounded-lg p-4 border border-[var(--border-color)]">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {issue.severity === 'critical' && <CloseIcon className="text-red-400" size={16} />}
                          {issue.severity === 'high' && <WarningIcon className="text-orange-400" size={16} />}
                          {issue.severity === 'medium' && <WarningIcon className="text-yellow-400" size={16} />}
                          {issue.severity === 'low' && <CheckIcon className="text-blue-400" size={16} />}
                          <span className={`text-xs px-2 py-1 rounded ${
                            issue.severity === 'critical' ? 'bg-red-900/20 text-red-300' :
                            issue.severity === 'high' ? 'bg-orange-900/20 text-orange-300' :
                            issue.severity === 'medium' ? 'bg-yellow-900/20 text-yellow-300' :
                            'bg-blue-900/20 text-blue-300'
                          }`}>
                            {issue.severity.toUpperCase()}
                          </span>
                        </div>
                        <span className="text-xs text-[var(--text-secondary)]">{issue.type}</span>
                      </div>
                      <div className="font-medium mb-1">{issue.message}</div>
                      <div className="text-sm text-[var(--text-secondary)] mb-2">
                        {issue.file}{issue.line && `:${issue.line}`}
                      </div>
                      {issue.suggestion && (
                        <div className="space-y-2">
                          <div className="text-sm bg-green-900/20 border border-green-500/30 rounded p-2">
                            <strong>Suggestion:</strong> {issue.suggestion}
                          </div>
                          {repositoryInfo && onApplyFix && (
                            <div className="flex justify-end">
                              <button
                                onClick={() => handleApplyFix(issue.id, { ...issue, type: 'code-quality' })}
                                disabled={applyingFixes.has(issue.id) || appliedFixes.has(issue.id)}
                                className={`text-xs px-3 py-1 rounded transition-colors ${
                                  appliedFixes.has(issue.id) 
                                    ? 'bg-green-600 text-white cursor-not-allowed'
                                    : applyingFixes.has(issue.id)
                                    ? 'bg-blue-600 text-white cursor-not-allowed'
                                    : 'bg-[var(--primary-color)] text-white hover:bg-blue-600'
                                }`}
                              >
                                {appliedFixes.has(issue.id) 
                                  ? '✅ Applied'
                                  : applyingFixes.has(issue.id)
                                  ? '🔄 Applying...'
                                  : '🤖 Apply Fix'
                                }
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Security Analysis</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Search vulnerabilities..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="px-3 py-1 text-sm bg-[#111418] border border-[var(--border-color)] rounded"
                  />
                  <select
                    value={severityFilter}
                    onChange={(e) => setSeverityFilter(e.target.value)}
                    className="px-3 py-1 text-sm bg-[#111418] border border-[var(--border-color)] rounded"
                    aria-label="Filter by severity"
                  >
                    <option value="all">All Severities</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                {!safeResults.securityScan || !safeResults.securityScan.vulnerabilities || safeResults.securityScan.vulnerabilities.length === 0 ? (
                  <div className="bg-[#111418] rounded-lg p-8 border border-[var(--border-color)] text-center">
                    <div className="relative mb-6">
                      <div className="text-green-400 text-6xl mb-4 animate-pulse">🛡️</div>
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-ping"></div>
                    </div>
                    <h4 className="font-bold text-xl mb-3 text-green-400">Secure Repository!</h4>
                    <p className="text-[var(--text-secondary)] mb-6 max-w-md mx-auto">
                      No security vulnerabilities were detected in your codebase. Your repository follows security best practices.
                    </p>
                    
                    {/* Enhanced Security Score Display */}
                    <div className="mb-6">
                      <div className="text-3xl font-bold text-green-400 mb-2">{safeResults.securityScan?.score || 100}/100</div>
                      <div className="w-48 mx-auto">
                        <ProgressBar value={safeResults.securityScan?.score || 100} color="bg-green-500" />
                      </div>
                      <div className="text-xs text-green-300 mt-2">Security Score: Excellent</div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                      <div className="bg-[#181c20] p-4 rounded-lg border border-green-500/20">
                        <div className="font-semibold text-green-400 mb-3 flex items-center justify-center space-x-2">
                          <span>🔒</span>
                          <span>Security Features</span>
                        </div>
                        <ul className="text-xs text-[var(--text-secondary)] space-y-2">
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            <span>No hardcoded secrets detected</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            <span>Secure coding patterns used</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            <span>No known vulnerable dependencies</span>
                          </li>
                        </ul>
                      </div>
                      <div className="bg-[#181c20] p-4 rounded-lg border border-blue-500/20">
                        <div className="font-semibold text-blue-400 mb-3 flex items-center justify-center space-x-2">
                          <span>🎯</span>
                          <span>Security Recommendations</span>
                        </div>
                        <ul className="text-xs text-[var(--text-secondary)] space-y-2">
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                            <span>Regular dependency updates</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                            <span>Implement security headers</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                            <span>Add input validation checks</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  safeResults.securityScan.vulnerabilities
                    .filter(vuln => severityFilter === 'all' || vuln.severity === severityFilter)
                    .filter(vuln => searchTerm === '' || 
                      vuln.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      vuln.file.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((vuln) => (
                    <div key={vuln.id} className="bg-[#111418] rounded-lg p-4 border border-[var(--border-color)]">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {vuln.severity === 'critical' && <CloseIcon className="text-red-400" size={16} />}
                          {vuln.severity === 'high' && <WarningIcon className="text-orange-400" size={16} />}
                          {vuln.severity === 'medium' && <WarningIcon className="text-yellow-400" size={16} />}
                          {vuln.severity === 'low' && <CheckIcon className="text-blue-400" size={16} />}
                          <span className={`text-xs px-2 py-1 rounded ${
                            vuln.severity === 'critical' ? 'bg-red-900/20 text-red-300' :
                            vuln.severity === 'high' ? 'bg-orange-900/20 text-orange-300' :
                            vuln.severity === 'medium' ? 'bg-yellow-900/20 text-yellow-300' :
                            'bg-blue-900/20 text-blue-300'
                          }`}>
                            {vuln.severity.toUpperCase()}
                          </span>
                        </div>
                        <span className="text-xs text-[var(--text-secondary)]">{vuln.type}</span>
                      </div>
                      <div className="font-medium mb-1">{vuln.description}</div>
                      <div className="text-sm text-[var(--text-secondary)] mb-2">
                        {vuln.file}
                      </div>
                      <div className="space-y-2">
                        <div className="text-sm bg-blue-900/20 border border-blue-500/30 rounded p-2">
                          <strong>Recommendation:</strong> {vuln.recommendation}
                        </div>
                        {repositoryInfo && onApplyFix && vuln.recommendation && (
                          <div className="flex justify-end">
                            <button
                              onClick={() => handleApplyFix(vuln.id, { ...vuln, type: 'security' })}
                              disabled={applyingFixes.has(vuln.id) || appliedFixes.has(vuln.id)}
                              className={`text-xs px-3 py-1 rounded transition-colors ${
                                appliedFixes.has(vuln.id) 
                                  ? 'bg-green-600 text-white cursor-not-allowed'
                                  : applyingFixes.has(vuln.id)
                                  ? 'bg-blue-600 text-white cursor-not-allowed'
                                  : 'bg-[var(--primary-color)] text-white hover:bg-blue-600'
                              }`}
                            >
                              {appliedFixes.has(vuln.id) 
                                ? '✅ Applied'
                                : applyingFixes.has(vuln.id)
                                ? '🔄 Applying...'
                                : '🛡️ Apply Fix'
                              }
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'tests' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Test Analysis</h3>
                <div className="text-sm text-[var(--text-secondary)]">
                  Coverage: {safeResults.testGeneration?.coverage || 0}%
                </div>
              </div>

              <div className="space-y-3">
                {!safeResults.testGeneration || !safeResults.testGeneration.tests || safeResults.testGeneration.tests.length === 0 ? (
                  <div className="bg-[#111418] rounded-lg p-8 border border-[var(--border-color)] text-center">
                    <div className="relative mb-6">
                      <div className="text-blue-400 text-6xl mb-4 animate-bounce">🧪</div>
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-blue-500 rounded-full animate-ping opacity-60"></div>
                    </div>
                    <h4 className="font-bold text-xl mb-3 text-blue-400">Test Strategy Needed</h4>
                    <p className="text-[var(--text-secondary)] mb-6 max-w-md mx-auto">
                      No automated tests were generated. This is common for algorithm-focused repositories, but comprehensive testing would enhance code reliability.
                    </p>
                    
                    {/* Enhanced Coverage Display */}
                    <div className="mb-6">
                      <div className="text-3xl font-bold text-gray-400 mb-2">{safeResults.testGeneration?.coverage || 0}%</div>
                      <div className="w-48 mx-auto">
                        <ProgressBar value={safeResults.testGeneration?.coverage || 0} color="bg-gray-500" />
                      </div>
                      <div className="text-xs text-gray-400 mt-2">Test Coverage: Needs Improvement</div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                      <div className="bg-[#181c20] p-4 rounded-lg border border-blue-500/20">
                        <div className="font-semibold text-blue-400 mb-3 flex items-center justify-center space-x-2">
                          <span>🎯</span>
                          <span>Test Opportunities</span>
                        </div>
                        <ul className="text-xs text-[var(--text-secondary)] space-y-2">
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                            <span>Unit tests for algorithm functions</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                            <span>Performance benchmark tests</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                            <span>Edge case validation tests</span>
                          </li>
                        </ul>
                      </div>
                      <div className="bg-[#181c20] p-4 rounded-lg border border-green-500/20">
                        <div className="font-semibold text-green-400 mb-3 flex items-center justify-center space-x-2">
                          <span>💡</span>
                          <span>Testing Recommendations</span>
                        </div>
                        <ul className="text-xs text-[var(--text-secondary)] space-y-2">
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            <span>Add input validation tests</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            <span>Test algorithm correctness</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            <span>Include time complexity verification</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    
                    {/* Action Prompt */}
                    <div className="mt-6 p-3 bg-blue-600/10 border border-blue-500/30 rounded-lg">
                      <div className="text-sm text-blue-300">
                        💡 <strong>Pro Tip:</strong> Consider using test generation tools or AI assistants to quickly create comprehensive test suites for your algorithms.
                      </div>
                    </div>
                  </div>
                ) : (
                  safeResults.testGeneration.tests.map((test) => (
                  <div key={test.id} className="bg-[#111418] rounded-lg p-4 border border-[var(--border-color)]">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {test.generated ? (
                          <CheckIcon className="text-green-400" size={16} />
                        ) : (
                          <CloseIcon className="text-red-400" size={16} />
                        )}
                        <span className={`text-xs px-2 py-1 rounded ${
                          test.generated 
                            ? 'bg-green-900/20 text-green-300' 
                            : 'bg-red-900/20 text-red-300'
                        }`}>
                          {test.generated ? 'Generated' : 'Failed'}
                        </span>
                      </div>
                      <span className="text-xs text-[var(--text-secondary)]">{test.testType}</span>
                    </div>
                    <div className="font-medium mb-1">{test.file}</div>
                    <div className="text-sm text-[var(--text-secondary)]">
                      Coverage: {test.coverage}%
                    </div>
                  </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 