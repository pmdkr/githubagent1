'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { ConfidenceIndicator } from './ConfidenceIndicator';
import { PreviewBeforeApply } from './PreviewBeforeApply';

interface AISuggestion {
  id: string;
  title: string;
  description: string;
  confidence: number;
  impact: 'low' | 'medium' | 'high';
  category: 'bug-fix' | 'optimization' | 'security' | 'style' | 'refactor';
  estimatedTime: string;
  changes: Array<{
    file: string;
    startLine: number;
    endLine: number;
    oldCode: string;
    newCode: string;
    explanation: string;
  }>;
  risks: string[];
  benefits: string[];
  relatedIssues?: string[];
  priority: number; // 1-10 scale
  isReversible: boolean;
  requiresReview: boolean;
}

interface EnhancedAISuggestionsProps {
  suggestions: AISuggestion[];
  onApplySuggestion: (suggestion: AISuggestion) => Promise<void>;
  onDismissSuggestion: (suggestionId: string) => void;
  onRequestMoreInfo: (suggestionId: string) => void;
  className?: string;
  maxDisplayed?: number;
}

export function EnhancedAISuggestions({
  suggestions,
  onApplySuggestion,
  onDismissSuggestion,
  onRequestMoreInfo,
  className = '',
  maxDisplayed = 10
}: EnhancedAISuggestionsProps) {
  const [previewSuggestion, setPreviewSuggestion] = useState<AISuggestion | null>(null);
  const [filterBy, setFilterBy] = useState<'all' | 'high-confidence' | 'quick-fixes' | 'security'>('all');
  const [sortBy, setSortBy] = useState<'priority' | 'confidence' | 'impact'>('priority');

  // Memoized filtering and sorting
  const processedSuggestions = useMemo(() => {
    let filtered = suggestions.filter(suggestion => {
      switch (filterBy) {
        case 'high-confidence':
          return suggestion.confidence >= 80;
        case 'quick-fixes':
          return suggestion.estimatedTime.includes('min') && !suggestion.estimatedTime.includes('hour');
        case 'security':
          return suggestion.category === 'security';
        default:
          return true;
      }
    });

    // Sort suggestions
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'confidence':
          return b.confidence - a.confidence;
        case 'impact':
          const impactOrder = { high: 3, medium: 2, low: 1 };
          return impactOrder[b.impact] - impactOrder[a.impact];
        case 'priority':
        default:
          return b.priority - a.priority;
      }
    });

    return filtered.slice(0, maxDisplayed);
  }, [suggestions, filterBy, sortBy, maxDisplayed]);

  const handlePreview = useCallback((suggestion: AISuggestion) => {
    setPreviewSuggestion(suggestion);
  }, []);

  const handleClosePreview = useCallback(() => {
    setPreviewSuggestion(null);
  }, []);

  const handleApply = useCallback(async (suggestion: AISuggestion) => {
    try {
      await onApplySuggestion(suggestion);
      setPreviewSuggestion(null);
    } catch (error) {
      console.error('Failed to apply suggestion:', error);
    }
  }, [onApplySuggestion]);

  const getCategoryIcon = (category: string) => {
    const icons = {
      'bug-fix': '🐛',
      'optimization': '⚡',
      'security': '🔒',
      'style': '🎨',
      'refactor': '🔧'
    };
    return icons[category as keyof typeof icons] || '📝';
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-400 bg-red-900/20 border-red-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/30';
      case 'low': return 'text-green-400 bg-green-900/20 border-green-500/30';
      default: return 'text-gray-400 bg-gray-800/20 border-gray-600/30';
    }
  };

  const getPriorityIndicator = (priority: number) => {
    if (priority >= 8) return { icon: '🔥', label: 'Critical', color: 'text-red-400' };
    if (priority >= 6) return { icon: '⚡', label: 'High', color: 'text-orange-400' };
    if (priority >= 4) return { icon: '📋', label: 'Medium', color: 'text-yellow-400' };
    return { icon: '📝', label: 'Low', color: 'text-blue-400' };
  };

  if (suggestions.length === 0) {
    return (
      <div className={`bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-8 text-center ${className}`}>
        <div className="text-4xl mb-4">✨</div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
          No AI Suggestions Available
        </h3>
        <p className="text-[var(--text-secondary)]">
          Run an analysis to get intelligent suggestions for improving your code
        </p>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-[var(--text-primary)]">
            AI Suggestions
          </h3>
          <p className="text-sm text-[var(--text-secondary)]">
            {processedSuggestions.length} of {suggestions.length} suggestions shown
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center space-x-2">
          <label className="text-sm text-[var(--text-secondary)]">Filter:</label>
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value as any)}
            className="bg-[var(--background-color)] border border-[var(--border-color)] rounded px-3 py-1 text-sm text-[var(--text-primary)]"
          >
            <option value="all">All Suggestions</option>
            <option value="high-confidence">High Confidence (80%+)</option>
            <option value="quick-fixes">Quick Fixes</option>
            <option value="security">Security Related</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <label className="text-sm text-[var(--text-secondary)]">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[var(--background-color)] border border-[var(--border-color)] rounded px-3 py-1 text-sm text-[var(--text-primary)]"
          >
            <option value="priority">Priority</option>
            <option value="confidence">Confidence</option>
            <option value="impact">Impact</option>
          </select>
        </div>
      </div>

      {/* Suggestions List */}
      <div className="space-y-4">
        {processedSuggestions.map((suggestion) => {
          const priorityInfo = getPriorityIndicator(suggestion.priority);
          
          return (
            <div
              key={suggestion.id}
              className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6 hover:border-gray-600 transition-colors"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3 flex-1">
                  <span className="text-2xl">{getCategoryIcon(suggestion.category)}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-lg font-semibold text-[var(--text-primary)]">
                        {suggestion.title}
                      </h4>
                      
                      {/* Priority Indicator */}
                      <div className={`flex items-center space-x-1 ${priorityInfo.color}`}>
                        <span>{priorityInfo.icon}</span>
                        <span className="text-xs font-medium">{priorityInfo.label}</span>
                      </div>

                      {/* Badges */}
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getImpactColor(suggestion.impact)}`}>
                          {suggestion.impact.toUpperCase()}
                        </span>
                        
                        {suggestion.isReversible && (
                          <span className="px-2 py-1 bg-green-900/20 text-green-400 rounded text-xs font-medium">
                            REVERSIBLE
                          </span>
                        )}
                        
                        {suggestion.requiresReview && (
                          <span className="px-2 py-1 bg-orange-900/20 text-orange-400 rounded text-xs font-medium">
                            REVIEW NEEDED
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-[var(--text-secondary)] mb-3">
                      {suggestion.description}
                    </p>

                    {/* Confidence Indicator */}
                    <div className="mb-3">
                      <ConfidenceIndicator 
                        confidence={suggestion.confidence}
                        size="sm"
                        className="w-64"
                      />
                    </div>

                    {/* Quick Stats */}
                    <div className="flex items-center space-x-6 text-sm text-[var(--text-secondary)]">
                      <span className="flex items-center space-x-1">
                        <span>🕐</span>
                        <span>{suggestion.estimatedTime}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <span>📄</span>
                        <span>{suggestion.changes.length} file{suggestion.changes.length !== 1 ? 's' : ''}</span>
                      </span>
                      {suggestion.benefits.length > 0 && (
                        <span className="flex items-center space-x-1">
                          <span>✅</span>
                          <span>{suggestion.benefits.length} benefit{suggestion.benefits.length !== 1 ? 's' : ''}</span>
                        </span>
                      )}
                      {suggestion.risks.length > 0 && (
                        <span className="flex items-center space-x-1">
                          <span>⚠️</span>
                          <span>{suggestion.risks.length} risk{suggestion.risks.length !== 1 ? 's' : ''}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handlePreview(suggestion)}
                    className="bg-[var(--accent-blue)] hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
                  >
                    <span>👁️</span>
                    <span>Preview & Apply</span>
                  </button>
                  
                  <button
                    onClick={() => onRequestMoreInfo(suggestion.id)}
                    className="border border-[var(--border-color)] hover:border-gray-600 text-[var(--text-primary)] px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    More Info
                  </button>
                </div>

                <button
                  onClick={() => onDismissSuggestion(suggestion.id)}
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors text-sm"
                >
                  ✕ Dismiss
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
          <div className="text-2xl font-bold text-[var(--text-primary)]">
            {suggestions.filter(s => s.confidence >= 90).length}
          </div>
          <div className="text-sm text-[var(--text-secondary)]">High Confidence</div>
        </div>
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
          <div className="text-2xl font-bold text-orange-400">
            {suggestions.filter(s => s.priority >= 8).length}
          </div>
          <div className="text-sm text-[var(--text-secondary)]">Critical Priority</div>
        </div>
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
          <div className="text-2xl font-bold text-green-400">
            {suggestions.filter(s => s.isReversible).length}
          </div>
          <div className="text-sm text-[var(--text-secondary)]">Reversible</div>
        </div>
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
          <div className="text-2xl font-bold text-blue-400">
            {Math.round(suggestions.reduce((sum, s) => sum + s.confidence, 0) / suggestions.length) || 0}%
          </div>
          <div className="text-sm text-[var(--text-secondary)]">Avg Confidence</div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewSuggestion && (
        <PreviewBeforeApply
          suggestion={previewSuggestion}
          isOpen={true}
          onClose={handleClosePreview}
          onApply={handleApply}
        />
      )}
    </div>
  );
}