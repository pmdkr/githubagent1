'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { GitHubIssue } from '@/types/auth'

interface IssueFilters {
  state: 'open' | 'closed' | 'all'
  labels?: string
  sort: 'created' | 'updated' | 'comments'
  direction: 'asc' | 'desc'
  page: number
  per_page: number
}

interface IssueResponse {
  issues: GitHubIssue[]
  pagination: {
    page: number
    per_page: number
    total_count: number
    has_next: boolean
    has_prev: boolean
  }
  repository: {
    owner: string
    repo: string
  }
}

export function useRepositoryIssues(owner: string, repo: string) {
  const [issues, setIssues] = useState<GitHubIssue[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pagination, setPagination] = useState({
    page: 1,
    per_page: 10,
    total_count: 0,
    has_next: false,
    has_prev: false,
  })

  const [filters, setFilters] = useState<IssueFilters>({
    state: 'open',
    sort: 'created',
    direction: 'desc',
    page: 1,
    per_page: 10,
  })

  // Use ref to track if initial fetch has happened for current repo
  const initialFetchDone = useRef<string>('')

  // Memoize the fetch function to prevent unnecessary recreations
  const fetchIssues = useCallback(async (customFilters?: IssueFilters) => {
    if (!owner || !repo) return

    try {
      setLoading(true)
      setError(null)

      const filtersToUse = customFilters || filters

      const params = new URLSearchParams()
      params.set('state', filtersToUse.state)
      params.set('sort', filtersToUse.sort)
      params.set('direction', filtersToUse.direction)
      params.set('page', filtersToUse.page.toString())
      params.set('per_page', filtersToUse.per_page.toString())
      
      if (filtersToUse.labels) {
        params.set('labels', filtersToUse.labels)
      }

      const response = await fetch(`/api/repositories/${owner}/${repo}/issues?${params.toString()}`)
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to fetch issues')
      }

      const data: IssueResponse = await response.json()
      
      setIssues(data.issues)
      setPagination(data.pagination)
      
      // Only update filters if they've actually changed
      if (customFilters) {
        setFilters(customFilters)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setIssues([])
    } finally {
      setLoading(false)
    }
  }, [owner, repo, filters]) // Include filters dependency

  // Initial fetch when owner/repo changes - only run once per repo
  useEffect(() => {
    const repoKey = `${owner}/${repo}`
    if (owner && repo && initialFetchDone.current !== repoKey) {
      initialFetchDone.current = repoKey
      // Reset filters when switching repos
      const defaultFilters: IssueFilters = {
        state: 'open',
        sort: 'created',
        direction: 'desc',
        page: 1,
        per_page: 10,
      }
      setFilters(defaultFilters)
      fetchIssues(defaultFilters)
    }
  }, [owner, repo, fetchIssues])

  // Memoized action functions to prevent unnecessary re-renders
  const actions = useMemo(() => ({
    refetch: () => fetchIssues(filters),
    
    updateFilters: (newFilters: Partial<IssueFilters>) => {
      const updatedFilters = { ...filters, ...newFilters, page: 1 } // Reset to first page when filters change
      fetchIssues(updatedFilters)
    },
    
    goToPage: (page: number) => {
      const updatedFilters = { ...filters, page }
      fetchIssues(updatedFilters)
    },
    
    nextPage: () => {
      if (pagination.has_next) {
        const updatedFilters = { ...filters, page: pagination.page + 1 }
        fetchIssues(updatedFilters)
      }
    },
    
    prevPage: () => {
      if (pagination.has_prev) {
        const updatedFilters = { ...filters, page: pagination.page - 1 }
        fetchIssues(updatedFilters)
      }
    },
    
    toggleState: () => {
      const newState: 'open' | 'closed' = filters.state === 'open' ? 'closed' : 'open'
      const updatedFilters: IssueFilters = { ...filters, state: newState, page: 1 }
      fetchIssues(updatedFilters)
    },
    
    filterByLabel: (label: string) => {
      const updatedFilters = { ...filters, labels: label, page: 1 }
      fetchIssues(updatedFilters)
    },
    
    clearFilters: () => {
      const updatedFilters: IssueFilters = { ...filters, labels: undefined, state: 'open' as const, page: 1 }
      fetchIssues(updatedFilters)
    },
  }), [filters, pagination.has_next, pagination.has_prev, pagination.page, fetchIssues])

  return {
    issues,
    loading,
    error,
    pagination,
    filters,
    ...actions,
  }
} 