'use client';

import React from 'react';

interface ConfidenceIndicatorProps {
  confidence: number; // 0-100 percentage
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ConfidenceIndicator({
  confidence,
  showLabel = true,
  size = 'md',
  className = ''
}: ConfidenceIndicatorProps) {
  const getConfidenceColor = (conf: number) => {
    if (conf >= 90) return 'text-green-400 bg-green-400';
    if (conf >= 70) return 'text-blue-400 bg-blue-400';
    if (conf >= 50) return 'text-yellow-400 bg-yellow-400';
    return 'text-orange-400 bg-orange-400';
  };

  const getConfidenceLabel = (conf: number) => {
    if (conf >= 90) return 'Very High';
    if (conf >= 70) return 'High';
    if (conf >= 50) return 'Medium';
    return 'Low';
  };

  const getConfidenceIcon = (conf: number) => {
    if (conf >= 90) return '🎯';
    if (conf >= 70) return '✅';
    if (conf >= 50) return '⚡';
    return '⚠️';
  };

  const sizeClasses = {
    sm: 'h-1.5 text-xs',
    md: 'h-2 text-sm',
    lg: 'h-3 text-base'
  };

  const colorClass = getConfidenceColor(confidence);

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="flex items-center space-x-2">
        <span className={sizeClasses[size]}>{getConfidenceIcon(confidence)}</span>
        {showLabel && (
          <span className={`font-medium ${colorClass.split(' ')[0]} ${sizeClasses[size]}`}>
            {getConfidenceLabel(confidence)}
          </span>
        )}
      </div>
      
      <div className={`flex-1 bg-gray-700 rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <div
          className={`${colorClass.split(' ')[1]} transition-all duration-500 rounded-full ${sizeClasses[size]}`}
          style={{ width: `${confidence}%` }}
        />
      </div>
      
      <span className={`font-mono ${colorClass.split(' ')[0]} ${sizeClasses[size]}`}>
        {confidence}%
      </span>
    </div>
  );
}