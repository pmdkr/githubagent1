'use client'

import { use, Suspense } from 'react'
import { useSession } from 'next-auth/react'

interface DataFetcherProps {
  dataPromise: Promise<unknown>
  fallback?: React.ReactNode
}

interface RepositoryData {
  repository?: {
    name?: string
    owner?: { login?: string }
    stargazers_count?: number
    language?: string
  }
  issueStats?: {
    open?: number
    closed?: number
    total?: number
  }
  languages?: Record<string, number>
}

// React 19 use() hook implementation for data fetching
export function DataFetcher({ dataPromise }: DataFetcherProps) {
  const data = use(dataPromise)
  
  return (
    <div className="p-4 bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)]">
      <pre className="text-sm text-[var(--text-secondary)] overflow-auto">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  )
}

// Repository data fetcher using React 19 patterns
export function RepositoryDataFetcher({ 
  repositoryPromise 
}: { 
  repositoryPromise: Promise<unknown> 
}) {
  return (
    <Suspense fallback={<RepositoryDataSkeleton />}>
      <RepositoryDataContent repositoryPromise={repositoryPromise} />
    </Suspense>
  )
}

function RepositoryDataContent({ 
  repositoryPromise 
}: { 
  repositoryPromise: Promise<unknown> 
}) {
  const data = use(repositoryPromise) as RepositoryData
  
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
        Repository Data (React 19 use() Hook)
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)]">
          <h4 className="font-medium text-[var(--text-primary)] mb-2">Repository Info</h4>
          <div className="space-y-1 text-sm text-[var(--text-secondary)]">
            <p><span className="font-medium">Name:</span> {data.repository?.name}</p>
            <p><span className="font-medium">Owner:</span> {data.repository?.owner?.login}</p>
            <p><span className="font-medium">Stars:</span> {data.repository?.stargazers_count}</p>
            <p><span className="font-medium">Language:</span> {data.repository?.language}</p>
          </div>
        </div>
        
        <div className="p-4 bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)]">
          <h4 className="font-medium text-[var(--text-primary)] mb-2">Issue Stats</h4>
          <div className="space-y-1 text-sm text-[var(--text-secondary)]">
            <p><span className="font-medium">Open Issues:</span> {data.issueStats?.open || 0}</p>
            <p><span className="font-medium">Closed Issues:</span> {data.issueStats?.closed || 0}</p>
            <p><span className="font-medium">Total Issues:</span> {data.issueStats?.total || 0}</p>
          </div>
        </div>
      </div>
      
      {data.languages && Object.keys(data.languages).length > 0 && (
        <div className="p-4 bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)]">
          <h4 className="font-medium text-[var(--text-primary)] mb-2">Languages</h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(data.languages || {}).map(([language, bytes]) => {
              const total = Object.values(data.languages || {}).reduce((sum: number, val: number) => sum + val, 0)
              const percentage = Math.round((bytes as number / total) * 100)
              return (
                <span 
                  key={language}
                  className="px-2 py-1 bg-[var(--primary-color)]/20 text-[var(--primary-color)] rounded text-xs font-medium"
                >
                  {language} ({percentage}%)
                </span>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

function RepositoryDataSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-6 bg-gray-600 rounded w-1/3"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)]">
          <div className="h-4 bg-gray-600 rounded w-1/2 mb-2"></div>
          <div className="space-y-2">
            <div className="h-3 bg-gray-700 rounded w-3/4"></div>
            <div className="h-3 bg-gray-700 rounded w-2/3"></div>
            <div className="h-3 bg-gray-700 rounded w-1/2"></div>
            <div className="h-3 bg-gray-700 rounded w-3/5"></div>
          </div>
        </div>
        <div className="p-4 bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)]">
          <div className="h-4 bg-gray-600 rounded w-1/2 mb-2"></div>
          <div className="space-y-2">
            <div className="h-3 bg-gray-700 rounded w-3/4"></div>
            <div className="h-3 bg-gray-700 rounded w-2/3"></div>
            <div className="h-3 bg-gray-700 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Hook for creating data promises (React 19 pattern)
export function useRepositoryDataPromise(owner: string, repo: string) {
  const { data: session } = useSession()
  
  if (!session?.accessToken || !owner || !repo) {
    return Promise.resolve(null)
  }
  
  return fetch(`/api/repositories/${owner}/${repo}`)
    .then(res => res.json())
    .catch(err => {
      console.error('Error fetching repository data:', err)
      return null
    })
} 