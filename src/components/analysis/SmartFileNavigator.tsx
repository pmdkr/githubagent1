'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { useDebounce, useIntersectionObserver } from '@/hooks/usePerformanceOptimizations';
import { VirtualScrollList } from '@/components/ui/VirtualScrollList';

interface FileIssue {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  message: string;
  line?: number;
  suggestion?: string;
  agentType?: string;
}

interface FileData {
  path: string;
  name: string;
  extension: string;
  size?: number;
  issues: FileIssue[];
  issueCount: number;
  criticalCount: number;
  highCount: number;
  score: number; // 0-100 health score
  language?: string;
  isModified?: boolean;
  lastModified?: Date;
}

interface SmartFileNavigatorProps {
  files: FileData[];
  onFileClick: (file: FileData) => void;
  onIssueClick: (file: FileData, issue: FileIssue) => void;
  onQuickFix: (file: FileData, issue: FileIssue) => void;
  selectedFile?: string;
  className?: string;
}

type SortOption = 'score' | 'issues' | 'name' | 'modified';
type FilterOption = 'all' | 'critical' | 'high' | 'has-issues' | 'fixable';

export function SmartFileNavigator({
  files,
  onFileClick,
  onIssueClick,
  onQuickFix,
  selectedFile,
  className = ''
}: SmartFileNavigatorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('score');
  const [filterBy, setFilterBy] = useState<FilterOption>('all');
  const [expandedFiles, setExpandedFiles] = useState<Set<string>>(new Set());
  
  // Performance optimization
  const debouncedSearch = useDebounce(searchQuery, 300);
  const { ref: containerRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1
  });

  // Memoized filtering and sorting for performance
  const processedFiles = useMemo(() => {
    let filtered = files.filter(file => {
      // Text search filter
      if (debouncedSearch) {
        const query = debouncedSearch.toLowerCase();
        const matchesName = file.name.toLowerCase().includes(query);
        const matchesPath = file.path.toLowerCase().includes(query);
        const matchesIssue = file.issues.some(issue => 
          issue.message.toLowerCase().includes(query) ||
          issue.type.toLowerCase().includes(query)
        );
        if (!matchesName && !matchesPath && !matchesIssue) return false;
      }

      // Category filter
      switch (filterBy) {
        case 'critical':
          return file.criticalCount > 0;
        case 'high':
          return file.criticalCount > 0 || file.highCount > 0;
        case 'has-issues':
          return file.issueCount > 0;
        case 'fixable':
          return file.issues.some(issue => issue.suggestion);
        default:
          return true;
      }
    });

    // Sort files
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'score':
          return a.score - b.score; // Lower score (worse health) first
        case 'issues':
          if (a.criticalCount !== b.criticalCount) return b.criticalCount - a.criticalCount;
          if (a.highCount !== b.highCount) return b.highCount - a.highCount;
          return b.issueCount - a.issueCount;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'modified':
          const aTime = a.lastModified?.getTime() || 0;
          const bTime = b.lastModified?.getTime() || 0;
          return bTime - aTime;
        default:
          return 0;
      }
    });

    return filtered;
  }, [files, debouncedSearch, filterBy, sortBy]);

  const toggleFileExpansion = useCallback((filePath: string) => {
    setExpandedFiles(prev => {
      const newSet = new Set(prev);
      if (newSet.has(filePath)) {
        newSet.delete(filePath);
      } else {
        newSet.add(filePath);
      }
      return newSet;
    });
  }, []);

  const getFileHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-400 bg-green-900/20 border-green-500/30';
    if (score >= 60) return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/30';
    if (score >= 40) return 'text-orange-400 bg-orange-900/20 border-orange-500/30';
    return 'text-red-400 bg-red-900/20 border-red-500/30';
  };

  const getSeverityIcon = (severity: string) => {
    const icons = {
      critical: '🔴',
      high: '🟠',
      medium: '🟡',
      low: '🔵'
    };
    return icons[severity as keyof typeof icons] || '⚪';
  };

  const getLanguageIcon = (language?: string) => {
    const icons: Record<string, string> = {
      javascript: '🟨',
      typescript: '🔷',
      python: '🐍',
      java: '☕',
      cpp: '⚙️',
      c: '⚙️',
      csharp: '🔷',
      php: '🐘',
      ruby: '💎',
      go: '🐹',
      rust: '🦀'
    };
    return icons[language?.toLowerCase() || ''] || '📄';
  };

  // Render individual file item
  const renderFile = useCallback((file: FileData, index: number) => {
    const isExpanded = expandedFiles.has(file.path);
    const isSelected = selectedFile === file.path;
    const healthColor = getFileHealthColor(file.score);

    return (
      <div className={`border rounded-lg transition-all duration-200 ${
        isSelected 
          ? 'border-blue-500 bg-blue-900/20' 
          : 'border-[var(--border-color)] bg-[var(--card-background-color)] hover:border-gray-600'
      }`}>
        {/* File Header */}
        <div 
          onClick={() => onFileClick(file)}
          className="p-4 cursor-pointer hover:bg-gray-700/30 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <span className="text-lg">{getLanguageIcon(file.language)}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-[var(--text-primary)] truncate">
                    {file.name}
                  </span>
                  {file.isModified && (
                    <span className="text-xs bg-orange-900/20 text-orange-400 px-2 py-1 rounded">
                      Modified
                    </span>
                  )}
                </div>
                <p className="text-xs text-[var(--text-secondary)] truncate">
                  {file.path}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {/* Health Score */}
              <div className={`px-2 py-1 rounded text-sm font-medium ${healthColor}`}>
                {file.score}
              </div>

              {/* Issue Counts */}
              {file.issueCount > 0 && (
                <div className="flex items-center space-x-1 text-xs">
                  {file.criticalCount > 0 && (
                    <span className="flex items-center space-x-1 text-red-400">
                      <span>🔴</span>
                      <span>{file.criticalCount}</span>
                    </span>
                  )}
                  {file.highCount > 0 && (
                    <span className="flex items-center space-x-1 text-orange-400">
                      <span>🟠</span>
                      <span>{file.highCount}</span>
                    </span>
                  )}
                  <span className="text-[var(--text-secondary)]">
                    {file.issueCount} total
                  </span>
                </div>
              )}

              {/* Expand/Collapse Button */}
              {file.issueCount > 0 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFileExpansion(file.path);
                  }}
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {isExpanded ? '▼' : '▶'}
                </button>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex items-center space-x-4 text-xs text-[var(--text-secondary)]">
            {file.size && (
              <span>📊 {(file.size / 1024).toFixed(1)}KB</span>
            )}
            {file.language && (
              <span>💻 {file.language}</span>
            )}
            {file.lastModified && (
              <span>🕐 {file.lastModified.toLocaleDateString()}</span>
            )}
          </div>
        </div>

        {/* Expanded Issues List */}
        {isExpanded && file.issues.length > 0 && (
          <div className="border-t border-[var(--border-color)] bg-gray-800/30">
            <div className="p-4 space-y-3">
              <h4 className="text-sm font-medium text-[var(--text-primary)] mb-3">
                Issues in this file ({file.issues.length})
              </h4>
              
              {file.issues.map((issue) => (
                <div
                  key={issue.id}
                  onClick={() => onIssueClick(file, issue)}
                  className="flex items-start justify-between p-3 bg-[var(--card-background-color)] rounded border border-[var(--border-color)] hover:border-gray-600 cursor-pointer transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span>{getSeverityIcon(issue.severity)}</span>
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {issue.type}
                      </span>
                      {issue.line && (
                        <span className="text-xs text-[var(--text-secondary)]">
                          Line {issue.line}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mb-2">
                      {issue.message}
                    </p>
                    {issue.suggestion && (
                      <p className="text-xs text-blue-400 bg-blue-900/20 p-2 rounded">
                        💡 {issue.suggestion}
                      </p>
                    )}
                  </div>

                  {issue.suggestion && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickFix(file, issue);
                      }}
                      className="ml-3 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                    >
                      🔧 Fix
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }, [expandedFiles, selectedFile, onFileClick, onIssueClick, onQuickFix, toggleFileExpansion]);

  // Don't render if not intersecting for performance
  if (!isIntersecting) {
    return <div ref={containerRef} className={`min-h-96 ${className}`} />;
  }

  return (
    <div ref={containerRef} className={`space-y-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            Smart File Navigator
          </h3>
          <p className="text-sm text-[var(--text-secondary)]">
            {processedFiles.length} files • Issue-driven exploration with quick actions
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search files, paths, or issues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[var(--background-color)] border border-[var(--border-color)] rounded-lg px-4 py-2 pl-10 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-blue-500"
          />
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)]">
            🔍
          </span>
        </div>

        {/* Filter */}
        <select
          value={filterBy}
          onChange={(e) => setFilterBy(e.target.value as FilterOption)}
          className="bg-[var(--background-color)] border border-[var(--border-color)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]"
        >
          <option value="all">All Files</option>
          <option value="critical">Critical Issues</option>
          <option value="high">High Priority</option>
          <option value="has-issues">Has Issues</option>
          <option value="fixable">Quick Fixable</option>
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="bg-[var(--background-color)] border border-[var(--border-color)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)]"
        >
          <option value="score">Health Score</option>
          <option value="issues">Issue Count</option>
          <option value="name">File Name</option>
          <option value="modified">Last Modified</option>
        </select>
      </div>

      {/* Files List */}
      {processedFiles.length > 0 ? (
        <VirtualScrollList
          items={processedFiles}
          itemHeight={120} // Approximate height per file item
          containerHeight={Math.min(600, processedFiles.length * 120)}
          renderItem={renderFile}
          getItemKey={(file) => file.path}
          className="border border-[var(--border-color)] rounded-lg"
          overscan={2}
        />
      ) : (
        <div className="text-center py-8 bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)]">
          <div className="text-3xl mb-2">🔍</div>
          <h4 className="text-lg font-medium text-[var(--text-primary)] mb-2">
            No files match your criteria
          </h4>
          <p className="text-[var(--text-secondary)]">
            Try adjusting your search or filter settings
          </p>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4">
          <div className="text-2xl font-bold text-[var(--text-primary)]">
            {processedFiles.filter(f => f.issueCount > 0).length}
          </div>
          <div className="text-sm text-[var(--text-secondary)]">Files with Issues</div>
        </div>
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4">
          <div className="text-2xl font-bold text-red-400">
            {processedFiles.reduce((sum, f) => sum + f.criticalCount, 0)}
          </div>
          <div className="text-sm text-[var(--text-secondary)]">Critical Issues</div>
        </div>
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4">
          <div className="text-2xl font-bold text-green-400">
            {processedFiles.filter(f => f.issues.some(i => i.suggestion)).length}
          </div>
          <div className="text-sm text-[var(--text-secondary)]">Quick Fixable</div>
        </div>
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4">
          <div className="text-2xl font-bold text-blue-400">
            {Math.round(processedFiles.reduce((sum, f) => sum + f.score, 0) / processedFiles.length) || 0}
          </div>
          <div className="text-sm text-[var(--text-secondary)]">Avg Health Score</div>
        </div>
      </div>
    </div>
  );
}