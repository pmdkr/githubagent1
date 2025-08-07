'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { useIntersectionObserver } from '@/hooks/usePerformanceOptimizations';
import type { TierData } from '@/utils/threeTierDataTransformer';

interface ThreeTierArchitectureProps {
  data: TierData[];
  className?: string;
  onItemAction?: (tier: number, itemId: string, action: string) => void;
  defaultExpanded?: string; // ID of initially expanded tier
}

type ViewLevel = 'overview' | 'details' | 'deep-dive';

export function ThreeTierArchitecture({
  data,
  className = '',
  onItemAction,
  defaultExpanded
}: ThreeTierArchitectureProps) {
  const [activeTier, setActiveTier] = useState<string | null>(defaultExpanded || null);
  const [viewLevel, setViewLevel] = useState<ViewLevel>('overview');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  // Intersection observer for performance optimization
  const { ref: containerRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '50px'
  });

  // Memoized tier sorting for performance
  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => {
      const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
      const aSeverity = a.severity ? severityOrder[a.severity] : 4;
      const bSeverity = b.severity ? severityOrder[b.severity] : 4;
      
      if (aSeverity !== bSeverity) return aSeverity - bSeverity;
      return (b.count || 0) - (a.count || 0);
    });
  }, [data]);

  const handleTierClick = useCallback((tierId: string) => {
    if (activeTier === tierId) {
      // Collapse if clicking the same tier
      setActiveTier(null);
      setViewLevel('overview');
    } else {
      setActiveTier(tierId);
      setViewLevel('details');
    }
    setSelectedItem(null);
  }, [activeTier]);

  const handleItemClick = useCallback((itemId: string) => {
    setSelectedItem(itemId);
    setViewLevel('deep-dive');
  }, []);

  const handleLevelNavigation = useCallback((level: ViewLevel) => {
    setViewLevel(level);
    if (level === 'overview') {
      setActiveTier(null);
      setSelectedItem(null);
    } else if (level === 'details') {
      setSelectedItem(null);
    }
  }, []);

  const getCurrentTierData = useCallback(() => {
    return sortedData.find(tier => tier.id === activeTier);
  }, [sortedData, activeTier]);

  const getCurrentItemData = useCallback(() => {
    const tierData = getCurrentTierData();
    return tierData?.details?.items.find(item => item.id === selectedItem);
  }, [getCurrentTierData, selectedItem]);

  // Severity color mapping
  const getSeverityColors = (severity?: string) => {
    const colors = {
      critical: 'text-red-400 bg-red-900/20 border-red-500/30',
      high: 'text-orange-400 bg-orange-900/20 border-orange-500/30',
      medium: 'text-yellow-400 bg-yellow-900/20 border-yellow-500/30',
      low: 'text-blue-400 bg-blue-900/20 border-blue-500/30'
    };
    return severity ? colors[severity as keyof typeof colors] || 'text-gray-400 bg-gray-800/20 border-gray-600/30' : 'text-gray-400 bg-gray-800/20 border-gray-600/30';
  };

  // Breadcrumb navigation
  const renderBreadcrumb = () => (
    <div className="flex items-center space-x-2 text-sm text-[var(--text-secondary)] mb-6">
      <button
        onClick={() => handleLevelNavigation('overview')}
        className={`hover:text-[var(--text-primary)] transition-colors ${viewLevel === 'overview' ? 'text-blue-400 font-medium' : ''}`}
      >
        📊 Overview
      </button>
      {viewLevel !== 'overview' && (
        <>
          <span>→</span>
          <button
            onClick={() => handleLevelNavigation('details')}
            className={`hover:text-[var(--text-primary)] transition-colors ${viewLevel === 'details' ? 'text-blue-400 font-medium' : ''}`}
          >
            🔍 {getCurrentTierData()?.title}
          </button>
        </>
      )}
      {viewLevel === 'deep-dive' && (
        <>
          <span>→</span>
          <span className="text-blue-400 font-medium">
            🎯 {getCurrentItemData()?.title}
          </span>
        </>
      )}
    </div>
  );

  // Tier 1: Overview Level
  const renderOverview = () => (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          Analysis Overview
        </h2>
        <p className="text-[var(--text-secondary)]">
          Explore findings organized by importance and impact
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sortedData.map((tier) => (
          <div
            key={tier.id}
            onClick={() => handleTierClick(tier.id)}
            className={`
              cursor-pointer transition-all duration-200 rounded-xl border p-6 hover:shadow-lg
              ${getSeverityColors(tier.severity)}
              hover:scale-105 transform
            `}
          >
            <div className="flex items-start justify-between mb-4">
              <span className="text-3xl">{tier.icon}</span>
              {tier.count !== undefined && (
                <span className="text-2xl font-bold">
                  {tier.count}
                </span>
              )}
            </div>
            
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
              {tier.title}
            </h3>
            
            <p className="text-sm text-[var(--text-secondary)] mb-4">
              {tier.summary}
            </p>
            
            {tier.severity && (
              <div className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getSeverityColors(tier.severity)}`}>
                {tier.severity.toUpperCase()}
              </div>
            )}
            
            <div className="mt-4 text-xs text-[var(--text-secondary)]">
              Click to explore details →
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Tier 2: Details Level
  const renderDetails = () => {
    const tierData = getCurrentTierData();
    if (!tierData || !tierData.details) return null;

    return (
      <div className="space-y-6">
        {/* Tier Header */}
        <div className={`rounded-xl border p-6 ${getSeverityColors(tierData.severity)}`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-4">
              <span className="text-4xl">{tierData.icon}</span>
              <div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                  {tierData.title}
                </h2>
                <p className="text-[var(--text-secondary)]">
                  {tierData.details.description}
                </p>
              </div>
            </div>
            {tierData.count !== undefined && (
              <span className="text-3xl font-bold text-[var(--text-primary)]">
                {tierData.count}
              </span>
            )}
          </div>
        </div>

        {/* Items List */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
            Detailed Findings
          </h3>
          
          {tierData.details.items.map((item) => (
            <div
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`
                cursor-pointer transition-all duration-200 rounded-lg border p-4 hover:shadow-md
                bg-[var(--card-background-color)] border-[var(--border-color)]
                hover:border-blue-500/50 hover:bg-gray-700/30
              `}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-[var(--text-primary)]">
                  {item.title}
                </h4>
                {item.severity && (
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColors(item.severity)}`}>
                    {item.severity.toUpperCase()}
                  </span>
                )}
              </div>
              
              <p className="text-sm text-[var(--text-secondary)] mb-2">
                {item.description}
              </p>
              
              {item.file && (
                <div className="flex items-center space-x-2 text-xs text-[var(--text-secondary)]">
                  <span>📄 {item.file}</span>
                  {item.line && <span>📍 Line {item.line}</span>}
                </div>
              )}
              
              <div className="mt-2 text-xs text-blue-400">
                Click for deep analysis →
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Tier 3: Deep Dive Level
  const renderDeepDive = () => {
    const tierData = getCurrentTierData();
    const itemData = getCurrentItemData();
    
    if (!tierData || !itemData || !tierData.deepDive) return null;

    return (
      <div className="space-y-6">
        {/* Item Header */}
        <div className={`rounded-xl border p-6 ${getSeverityColors(itemData.severity)}`}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                {itemData.title}
              </h2>
              <p className="text-[var(--text-secondary)]">
                {itemData.description}
              </p>
            </div>
            {itemData.severity && (
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColors(itemData.severity)}`}>
                {itemData.severity.toUpperCase()}
              </span>
            )}
          </div>
          
          {itemData.file && (
            <div className="flex items-center space-x-4 text-sm text-[var(--text-secondary)]">
              <span>📄 {itemData.file}</span>
              {itemData.line && <span>📍 Line {itemData.line}</span>}
            </div>
          )}
        </div>

        {/* Deep Analysis Sections */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Analysis */}
          <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center">
              <span className="mr-2">🔬</span>
              Technical Analysis
            </h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              {tierData.deepDive.analysis}
            </p>
          </div>

          {/* Technical Details */}
          <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center">
              <span className="mr-2">⚙️</span>
              Technical Details
            </h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              {tierData.deepDive.technicalDetails}
            </p>
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center">
            <span className="mr-2">💡</span>
            Recommendations
          </h3>
          <ul className="space-y-2">
            {tierData.deepDive.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm text-[var(--text-secondary)]">
                <span className="text-blue-400 mt-1">•</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Code Examples */}
        {tierData.deepDive.codeExamples && tierData.deepDive.codeExamples.length > 0 && (
          <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center">
              <span className="mr-2">💻</span>
              Code Examples
            </h3>
            <div className="space-y-4">
              {tierData.deepDive.codeExamples.map((example, index) => (
                <div key={index} className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-mono text-blue-400">{example.file}</span>
                    <span className="text-xs text-[var(--text-secondary)]">{example.language}</span>
                  </div>
                  <pre className="text-sm text-[var(--text-primary)] overflow-x-auto mb-2">
                    <code>{example.code}</code>
                  </pre>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {example.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center space-x-4">
          {itemData.suggestion && (
            <button
              onClick={() => onItemAction?.(3, itemData.id, 'apply-fix')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              🔧 Apply Suggested Fix
            </button>
          )}
          <button
            onClick={() => onItemAction?.(3, itemData.id, 'ignore')}
            className="border border-[var(--border-color)] hover:border-gray-600 text-[var(--text-primary)] px-6 py-2 rounded-lg font-medium transition-colors"
          >
            ⏭️ Mark as Resolved
          </button>
        </div>
      </div>
    );
  };

  // Only render if intersecting for performance
  if (!isIntersecting) {
    return <div ref={containerRef} className={`min-h-96 ${className}`} />;
  }

  return (
    <div ref={containerRef} className={`space-y-6 ${className}`}>
      {renderBreadcrumb()}
      
      {viewLevel === 'overview' && renderOverview()}
      {viewLevel === 'details' && renderDetails()}
      {viewLevel === 'deep-dive' && renderDeepDive()}
    </div>
  );
}