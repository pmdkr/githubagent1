'use client';

import React, { useMemo, useState, useCallback } from 'react';
import { VirtualScrollList } from '@/components/ui/VirtualScrollList';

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
}

interface OptimizedResultsListProps {
  issues: Issue[];
  onIssueClick?: (issue: Issue) => void;
  onApplyFix?: (issue: Issue) => void;
  className?: string;
  showFilters?: boolean;
  maxHeight?: number;
}

// Severity color mapping for performance
const severityColors = {
  critical: 'text-red-400 bg-red-900/20 border-red-500/30',
  high: 'text-orange-400 bg-orange-900/20 border-orange-500/30',
  medium: 'text-yellow-400 bg-yellow-900/20 border-yellow-500/30',
  low: 'text-blue-400 bg-blue-900/20 border-blue-500/30'
};

const severityIcons = {
  critical: '🔴',
  high: '🟠',
  medium: '🟡',
  low: '🔵'
};

export function OptimizedResultsList({
  issues,
  onIssueClick,
  onApplyFix,
  className = '',
  showFilters = true,
  maxHeight = 400
}: OptimizedResultsListProps) {
  const [selectedSeverities, setSelectedSeverities] = useState<Set<string>>(new Set(['critical', 'high', 'medium', 'low']));
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'severity' | 'file' | 'type'>('severity');

  // Memoized filtered and sorted issues for performance
  const filteredIssues = useMemo(() => {
    let filtered = issues.filter(issue => {
      // Filter by severity
      if (!selectedSeverities.has(issue.severity)) return false;
      
      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          issue.message.toLowerCase().includes(query) ||
          issue.file.toLowerCase().includes(query) ||
          issue.type.toLowerCase().includes(query)
        );
      }
      
      return true;
    });

    // Sort issues
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'severity':
          const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
          return severityOrder[a.severity] - severityOrder[b.severity];
        case 'file':
          return a.file.localeCompare(b.file);
        case 'type':
          return a.type.localeCompare(b.type);
        default:
          return 0;
      }
    });

    return filtered;
  }, [issues, selectedSeverities, searchQuery, sortBy]);

  // Optimized render function for virtual scrolling
  const renderIssue = useCallback((issue: Issue, index: number) => {
    const severityClass = severityColors[issue.severity];
    const severityIcon = severityIcons[issue.severity];

    return (
      <div 
        className={`border-l-4 ${severityClass} bg-[var(--card-background-color)] border border-[var(--border-color)] rounded-lg p-4 hover:bg-gray-700/50 transition-colors cursor-pointer`}
        onClick={() => onIssueClick?.(issue)}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            {/* Issue header */}
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-lg">{severityIcon}</span>
              <span className={`text-xs px-2 py-1 rounded font-medium ${severityClass}`}>
                {issue.severity.toUpperCase()}
              </span>
              <span className="text-sm text-[var(--text-secondary)] font-mono">
                {issue.type}
              </span>
            </div>

            {/* Issue message */}
            <p className="text-[var(--text-primary)] text-sm mb-2 line-clamp-2">
              {issue.message}
            </p>

            {/* File and line */}
            <div className="flex items-center space-x-4 text-xs text-[var(--text-secondary)]">
              <span className="font-mono">
                📁 {issue.file}{issue.line ? `:${issue.line}` : ''}
              </span>
              {issue.fixEstimate && (
                <span className={`px-2 py-1 rounded ${
                  issue.fixEstimate === 'quick' ? 'bg-green-900/20 text-green-400' :
                  issue.fixEstimate === 'moderate' ? 'bg-yellow-900/20 text-yellow-400' :
                  'bg-red-900/20 text-red-400'
                }`}>
                  {issue.fixEstimate} fix
                </span>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-2 ml-4">
            {issue.suggestion && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onApplyFix?.(issue);
                }}
                className="bg-[var(--accent-blue)] hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
              >
                🔧 Fix
              </button>
            )}
          </div>
        </div>

        {/* Suggestion preview */}
        {issue.suggestion && (
          <div className="mt-3 p-2 bg-gray-800/50 rounded text-xs text-[var(--text-secondary)] border-l-2 border-blue-500/30">
            💡 <span className="font-medium text-blue-400">Suggestion:</span> {issue.suggestion}
          </div>
        )}
      </div>
    );
  }, [onIssueClick, onApplyFix]);

  // Toggle severity filter
  const toggleSeverity = useCallback((severity: string) => {
    setSelectedSeverities(prev => {
      const newSet = new Set(prev);
      if (newSet.has(severity)) {
        newSet.delete(severity);
      } else {
        newSet.add(severity);
      }
      return newSet;
    });
  }, []);

  // Issue item height for virtual scrolling (estimated)
  const ITEM_HEIGHT = 140; // Approximate height including padding and margins

  if (issues.length === 0) {
    return (
      <div className={`text-center py-8 ${className}`}>
        <div className="text-4xl mb-3">✨</div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
          No Issues Found
        </h3>
        <p className="text-[var(--text-secondary)]">
          Great job! Your code looks clean.
        </p>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Filters and Search */}
      {showFilters && (
        <div className="space-y-3">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search issues..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--background-color)] border border-[var(--border-color)] rounded-lg px-4 py-2 pl-10 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-blue-500"
            />
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)]">
              🔍
            </span>
          </div>

          {/* Severity filters and sort */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-[var(--text-secondary)]">Severity:</span>
              {(['critical', 'high', 'medium', 'low'] as const).map(severity => (
                <button
                  key={severity}
                  onClick={() => toggleSeverity(severity)}
                  className={`text-xs px-2 py-1 rounded font-medium transition-colors ${
                    selectedSeverities.has(severity) 
                      ? severityColors[severity] 
                      : 'text-[var(--text-secondary)] bg-gray-700/50 border border-gray-600'
                  }`}
                >
                  {severityIcons[severity]} {severity}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[var(--background-color)] border border-[var(--border-color)] rounded px-3 py-1 text-sm text-[var(--text-primary)]"
            >
              <option value="severity">Sort by Severity</option>
              <option value="file">Sort by File</option>
              <option value="type">Sort by Type</option>
            </select>
          </div>
        </div>
      )}

      {/* Results summary */}
      <div className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
        <span>
          Showing {filteredIssues.length} of {issues.length} issues
        </span>
        {filteredIssues.length > 10 && (
          <span className="text-blue-400">
            Using virtual scrolling for performance
          </span>
        )}
      </div>

      {/* Virtual scrolled results list */}
      {filteredIssues.length > 0 ? (
        <VirtualScrollList
          items={filteredIssues}
          itemHeight={ITEM_HEIGHT}
          containerHeight={Math.min(maxHeight, filteredIssues.length * ITEM_HEIGHT)}
          renderItem={renderIssue}
          getItemKey={(issue) => issue.id}
          className="border border-[var(--border-color)] rounded-lg"
          overscan={3}
        />
      ) : (
        <div className="text-center py-8 bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)]">
          <div className="text-3xl mb-2">🔍</div>
          <p className="text-[var(--text-secondary)]">
            No issues match your current filters
          </p>
        </div>
      )}
    </div>
  );
}