import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'default' | 'circle' | 'rectangular';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'wave' | 'none';
}

export function Skeleton({ 
  className = '', 
  variant = 'default',
  width,
  height,
  animation = 'pulse'
}: SkeletonProps) {
  const baseClasses = 'bg-gray-600 rounded';
  
  const variantClasses = {
    default: 'rounded',
    circle: 'rounded-full',
    rectangular: 'rounded-none'
  };
  
  const animationClasses = {
    pulse: 'animate-pulse',
    wave: 'animate-pulse', // Could be enhanced with custom wave animation
    none: ''
  };

  const style: React.CSSProperties = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${animationClasses[animation]} ${className}`}
      style={style}
    />
  );
}

// Specialized skeleton components for common patterns
export function TextSkeleton({ lines = 1, className = '' }: { lines?: number; className?: string }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton 
          key={i}
          className={`h-3 ${i === lines - 1 ? 'w-3/4' : 'w-full'}`}
        />
      ))}
    </div>
  );
}

export function CardSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`bg-[#181c20] rounded-lg p-4 border border-[var(--border-color)] ${className}`}>
      <div className="animate-pulse space-y-3">
        <Skeleton className="h-4 w-32" />
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
    </div>
  );
}

export function RepositoryCardSkeleton({ className = '' }: { className?: string }) {
  return (
    <CardSkeleton className={className} />
  );
}

export function IssueItemSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`border border-[var(--border-color)] rounded-lg p-4 bg-[#181c20] ${className}`}>
      <div className="animate-pulse">
        <div className="flex items-start gap-3">
          <Skeleton variant="circle" className="w-4 h-4 mt-1" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TableRowSkeleton({ columns = 4, className = '' }: { columns?: number; className?: string }) {
  return (
    <tr className={className}>
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="table-body-cell">
          <div className="animate-pulse">
            <Skeleton className={`h-4 ${i === 0 ? 'w-3/4' : i === columns - 1 ? 'w-16' : 'w-20'}`} />
          </div>
        </td>
      ))}
    </tr>
  );
}

// Loading state patterns for specific components
export function RepositoryOverviewSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-6 w-48" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function IssueListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <IssueItemSkeleton key={i} />
      ))}
    </div>
  );
}

export function FileChangesSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-6 w-32" />
      <div className="overflow-x-auto">
        <div className="overflow-hidden rounded-lg border border-[var(--border-color)] bg-[#181c20] min-w-[600px]">
          <table className="w-full divide-y divide-[var(--border-color)]">
            <thead className="bg-[var(--bg-secondary)]">
              <tr>
                <th className="px-4 py-3.5 text-left">
                  <Skeleton className="h-4 w-12" />
                </th>
                <th className="px-4 py-3.5 text-left">
                  <Skeleton className="h-4 w-12" />
                </th>
                <th className="px-4 py-3.5 text-left">
                  <Skeleton className="h-4 w-16" />
                </th>
                <th className="px-4 py-3.5 text-left">
                  <Skeleton className="h-4 w-16" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] bg-[#111418]">
              {Array.from({ length: 3 }).map((_, i) => (
                <TableRowSkeleton key={i} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 