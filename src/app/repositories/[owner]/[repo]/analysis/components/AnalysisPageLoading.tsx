'use client';

export function AnalysisPageLoading() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Repository Header Skeleton */}
      <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 bg-[var(--border-color)] rounded"></div>
              <div className="space-y-2">
                <div className="h-6 w-64 bg-[var(--border-color)] rounded"></div>
                <div className="h-4 w-48 bg-[var(--border-color)] rounded"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center space-x-2">
                  <div className="h-4 w-16 bg-[var(--border-color)] rounded"></div>
                  <div className="h-4 w-20 bg-[var(--border-color)] rounded"></div>
                </div>
              ))}
            </div>

            <div className="h-4 w-96 bg-[var(--border-color)] rounded"></div>
          </div>

          <div className="flex items-center space-x-2 ml-4">
            <div className="h-6 w-16 bg-[var(--border-color)] rounded"></div>
            <div className="h-6 w-16 bg-[var(--border-color)] rounded"></div>
          </div>
        </div>
      </div>

      {/* Phase Navigation Skeleton */}
      <div className="flex items-center justify-center">
        <div className="flex items-center space-x-8">
          {[1, 2, 3].map((_, index) => (
            <div key={index} className="flex items-center">
              <div className="flex items-center space-x-2 px-4 py-2 rounded-lg border border-[var(--border-color)]">
                <div className="w-5 h-5 bg-[var(--border-color)] rounded"></div>
                <div className="h-4 w-20 bg-[var(--border-color)] rounded"></div>
              </div>
              {index < 2 && (
                <div className="w-8 h-px bg-[var(--border-color)] mx-4" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="space-y-6">
        <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
          <div className="space-y-4">
            <div className="h-6 w-48 bg-[var(--border-color)] rounded"></div>
            <div className="space-y-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex items-center justify-between p-4 border border-[var(--border-color)] rounded">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-[var(--border-color)] rounded"></div>
                    <div className="space-y-1">
                      <div className="h-4 w-32 bg-[var(--border-color)] rounded"></div>
                      <div className="h-3 w-48 bg-[var(--border-color)] rounded"></div>
                    </div>
                  </div>
                  <div className="h-4 w-16 bg-[var(--border-color)] rounded"></div>
                </div>
              ))}
            </div>
            <div className="flex justify-end">
              <div className="h-10 w-32 bg-[var(--border-color)] rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}