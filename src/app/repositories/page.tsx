import { Suspense } from 'react';
import { RepositoriesServerComponent } from './server-components';

// Make this route dynamic since it uses authentication
export const dynamic = 'force-dynamic';

// Loading fallback component
function RepositoriesLoading() {
  return (
    <div className="relative flex size-full min-h-screen flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        {/* Header skeleton */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[var(--border-color)] px-6 sm:px-10 py-4">
          <div className="flex items-center gap-3">
            <div className="animate-pulse h-7 w-7 bg-gray-600 rounded" />
            <div className="animate-pulse h-6 w-32 bg-gray-600 rounded" />
          </div>
          <div className="flex items-center gap-4">
            <div className="animate-pulse h-6 w-6 bg-gray-600 rounded" />
            <div className="flex items-center gap-3">
              <div className="animate-pulse h-4 w-16 bg-gray-600 rounded" />
              <div className="animate-pulse h-10 w-10 bg-gray-600 rounded-full" />
            </div>
          </div>
        </header>

        {/* Main content skeleton */}
        <main className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-1 justify-center py-8 sm:py-12">
          <div className="layout-content-container flex flex-col w-full max-w-5xl">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <div className="animate-pulse h-9 w-64 bg-gray-600 rounded" />
            </div>

            {/* Search skeleton */}
            <div className="mb-6">
              <div className="animate-pulse h-10 w-full max-w-md bg-gray-600 rounded-lg" />
            </div>

            {/* Repository cards skeleton */}
            <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card-container border border-[var(--border-color)] rounded-lg p-6">
                  <div className="animate-pulse space-y-3">
                    <div className="h-6 w-3/4 bg-gray-600 rounded" />
                    <div className="h-4 w-full bg-gray-600 rounded" />
                    <div className="h-4 w-2/3 bg-gray-600 rounded" />
                    <div className="flex gap-2 mt-4">
                      <div className="h-5 w-16 bg-gray-600 rounded" />
                      <div className="h-5 w-20 bg-gray-600 rounded" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Footer skeleton */}
        <footer className="py-6 px-10 text-center border-t border-[var(--border-color)]">
          <div className="animate-pulse h-4 w-48 bg-gray-600 rounded mx-auto" />
        </footer>
      </div>
    </div>
  );
}

// Main repositories page component
export default function RepositoriesPage() {
  return (
    <Suspense fallback={<RepositoriesLoading />}>
      <RepositoriesServerComponent />
    </Suspense>
  );
} 