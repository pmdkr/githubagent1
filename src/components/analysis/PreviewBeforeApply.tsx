'use client';

import React, { useState, useCallback } from 'react';
import { ConfidenceIndicator } from './ConfidenceIndicator';

interface CodeChange {
  file: string;
  startLine: number;
  endLine: number;
  oldCode: string;
  newCode: string;
  explanation: string;
}

interface AISuggestion {
  id: string;
  title: string;
  description: string;
  confidence: number;
  impact: 'low' | 'medium' | 'high';
  category: 'bug-fix' | 'optimization' | 'security' | 'style' | 'refactor';
  estimatedTime: string;
  changes: CodeChange[];
  risks: string[];
  benefits: string[];
  relatedIssues?: string[];
}

interface PreviewBeforeApplyProps {
  suggestion: AISuggestion;
  isOpen: boolean;
  onClose: () => void;
  onApply: (suggestion: AISuggestion) => Promise<void>;
  onModify?: (suggestion: AISuggestion, modifications: Partial<AISuggestion>) => void;
  className?: string;
}

export function PreviewBeforeApply({
  suggestion,
  isOpen,
  onClose,
  onApply,
  onModify,
  className = ''
}: PreviewBeforeApplyProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'changes' | 'impact'>('overview');
  const [isApplying, setIsApplying] = useState(false);
  const [selectedChanges, setSelectedChanges] = useState<Set<number>>(
    new Set(suggestion.changes.map((_, index) => index))
  );

  const handleApply = useCallback(async () => {
    setIsApplying(true);
    try {
      // Filter suggestion to only include selected changes
      const filteredSuggestion = {
        ...suggestion,
        changes: suggestion.changes.filter((_, index) => selectedChanges.has(index))
      };
      
      await onApply(filteredSuggestion);
      onClose();
    } catch (error) {
      console.error('Failed to apply suggestion:', error);
    } finally {
      setIsApplying(false);
    }
  }, [suggestion, selectedChanges, onApply, onClose]);

  const toggleChange = useCallback((index: number) => {
    setSelectedChanges(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  }, []);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-400 bg-red-900/20 border-red-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/30';
      case 'low': return 'text-green-400 bg-green-900/20 border-green-500/30';
      default: return 'text-gray-400 bg-gray-800/20 border-gray-600/30';
    }
  };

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

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm ${className}`}>
      <div className="bg-[var(--card-background-color)] rounded-xl border border-[var(--border-color)] max-w-4xl max-h-[90vh] w-full overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-[var(--border-color)]">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-2xl">{getCategoryIcon(suggestion.category)}</span>
                <div>
                  <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                    {suggestion.title}
                  </h2>
                  <p className="text-[var(--text-secondary)] text-sm">
                    {suggestion.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                {/* Confidence Indicator */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-[var(--text-secondary)]">Confidence:</span>
                  <ConfidenceIndicator 
                    confidence={suggestion.confidence} 
                    size="sm"
                    className="w-32"
                  />
                </div>

                {/* Impact Badge */}
                <div className={`px-2 py-1 rounded text-xs font-medium ${getImpactColor(suggestion.impact)}`}>
                  {suggestion.impact.toUpperCase()} IMPACT
                </div>

                {/* Estimated Time */}
                <div className="flex items-center space-x-1 text-sm text-[var(--text-secondary)]">
                  <span>🕐</span>
                  <span>{suggestion.estimatedTime}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors text-xl"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[var(--border-color)]">
          {[
            { id: 'overview', label: '📋 Overview', count: '' },
            { id: 'changes', label: '💻 Code Changes', count: `(${suggestion.changes.length})` },
            { id: 'impact', label: '📊 Impact Analysis', count: '' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-400 bg-blue-900/10'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label} {tab.count}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Benefits */}
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-3 flex items-center">
                  <span className="mr-2">✅</span>
                  Benefits
                </h3>
                <ul className="space-y-2">
                  {suggestion.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-[var(--text-secondary)]">
                      <span className="text-green-400 mt-1">•</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Risks */}
              {suggestion.risks.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-3 flex items-center">
                    <span className="mr-2">⚠️</span>
                    Potential Risks
                  </h3>
                  <ul className="space-y-2">
                    {suggestion.risks.map((risk, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-[var(--text-secondary)]">
                        <span className="text-orange-400 mt-1">•</span>
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Related Issues */}
              {suggestion.relatedIssues && suggestion.relatedIssues.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-3 flex items-center">
                    <span className="mr-2">🔗</span>
                    Related Issues
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {suggestion.relatedIssues.map((issueId, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs font-mono"
                      >
                        #{issueId}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'changes' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  Code Changes ({selectedChanges.size}/{suggestion.changes.length} selected)
                </h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedChanges(new Set(suggestion.changes.map((_, i) => i)))}
                    className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Select All
                  </button>
                  <button
                    onClick={() => setSelectedChanges(new Set())}
                    className="text-sm text-gray-400 hover:text-gray-300 transition-colors"
                  >
                    Select None
                  </button>
                </div>
              </div>

              {suggestion.changes.map((change, index) => (
                <div
                  key={index}
                  className={`border rounded-lg transition-all ${
                    selectedChanges.has(index)
                      ? 'border-blue-500 bg-blue-900/10'
                      : 'border-[var(--border-color)]'
                  }`}
                >
                  <div className="p-4 border-b border-[var(--border-color)]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={selectedChanges.has(index)}
                          onChange={() => toggleChange(index)}
                          className="rounded"
                        />
                        <div>
                          <h4 className="font-medium text-[var(--text-primary)]">
                            {change.file}
                          </h4>
                          <p className="text-sm text-[var(--text-secondary)]">
                            Lines {change.startLine}-{change.endLine}
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mt-2">
                      {change.explanation}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 p-4">
                    {/* Before */}
                    <div>
                      <h5 className="text-sm font-medium text-red-400 mb-2">Before:</h5>
                      <pre className="bg-red-900/20 border border-red-500/30 rounded p-3 text-sm font-mono overflow-x-auto">
                        <code className="text-red-300">{change.oldCode}</code>
                      </pre>
                    </div>

                    {/* After */}
                    <div>
                      <h5 className="text-sm font-medium text-green-400 mb-2">After:</h5>
                      <pre className="bg-green-900/20 border border-green-500/30 rounded p-3 text-sm font-mono overflow-x-auto">
                        <code className="text-green-300">{change.newCode}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'impact' && (
            <div className="space-y-6">
              {/* Impact Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[var(--background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
                  <div className="text-2xl font-bold text-[var(--text-primary)]">
                    {suggestion.changes.length}
                  </div>
                  <div className="text-sm text-[var(--text-secondary)]">Files Modified</div>
                </div>
                <div className="bg-[var(--background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
                  <div className={`text-2xl font-bold ${getImpactColor(suggestion.impact).split(' ')[0]}`}>
                    {suggestion.impact.toUpperCase()}
                  </div>
                  <div className="text-sm text-[var(--text-secondary)]">Risk Level</div>
                </div>
                <div className="bg-[var(--background-color)] rounded-lg border border-[var(--border-color)] p-4 text-center">
                  <div className="text-2xl font-bold text-blue-400">
                    {suggestion.confidence}%
                  </div>
                  <div className="text-sm text-[var(--text-secondary)]">AI Confidence</div>
                </div>
              </div>

              {/* Detailed Impact Analysis */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  Impact Analysis
                </h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-[var(--background-color)] rounded border border-[var(--border-color)]">
                    <span className="text-[var(--text-secondary)]">Code Maintainability</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-700 rounded-full h-2">
                        <div className="bg-green-400 h-2 rounded-full" style={{ width: '80%' }}></div>
                      </div>
                      <span className="text-sm text-green-400">+80%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-[var(--background-color)] rounded border border-[var(--border-color)]">
                    <span className="text-[var(--text-secondary)]">Performance Impact</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-700 rounded-full h-2">
                        <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '30%' }}></div>
                      </div>
                      <span className="text-sm text-yellow-400">+30%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-[var(--background-color)] rounded border border-[var(--border-color)]">
                    <span className="text-[var(--text-secondary)]">Security Improvement</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-700 rounded-full h-2">
                        <div className="bg-blue-400 h-2 rounded-full" style={{ width: '90%' }}></div>
                      </div>
                      <span className="text-sm text-blue-400">+90%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[var(--border-color)] bg-[var(--background-color)]">
          <div className="flex items-center justify-between">
            <div className="text-sm text-[var(--text-secondary)]">
              {selectedChanges.size > 0 
                ? `Ready to apply ${selectedChanges.size} change${selectedChanges.size !== 1 ? 's' : ''}`
                : 'No changes selected'
              }
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-[var(--border-color)] hover:border-gray-600 text-[var(--text-primary)] rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              
              <button
                onClick={handleApply}
                disabled={selectedChanges.size === 0 || isApplying}
                className="px-6 py-2 bg-[var(--accent-blue)] hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors flex items-center space-x-2"
              >
                {isApplying ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Applying...</span>
                  </>
                ) : (
                  <>
                    <span>🔧</span>
                    <span>Apply Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}