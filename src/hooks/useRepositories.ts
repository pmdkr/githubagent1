'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { GitHubRepository } from '@/types/auth'

interface RepositoryFilters {
  page: number
  per_page: number
  sort: 'created' | 'updated' | 'pushed' | 'full_name'
  direction: 'asc' | 'desc'
  visibility: 'all' | 'public' | 'private'
  search: string
}

interface RepositoryResponse {
  repositories: GitHubRepository[]
  pagination: {
    page: number
    per_page: number
    total_count: number
    has_next: boolean
    has_prev: boolean
  }
}

export function useRepositories() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pagination, setPagination] = useState({
    page: 1,
    per_page: 30,
    total_count: 0,
    has_next: false,
    has_prev: false,
  })

  const [filters, setFilters] = useState<RepositoryFilters>({
    page: 1,
    per_page: 30,
    sort: 'updated',
    direction: 'desc',
    visibility: 'all',
    search: '',
  })

  // Use ref to track if initial fetch has happened
  const initialFetchDone = useRef(false)

  // Memoize the fetch function to prevent unnecessary recreations
  const fetchRepositories = useCallback(async (customFilters?: RepositoryFilters) => {
    try {
      setLoading(true)
      setError(null)

      const filtersToUse = customFilters || filters

      const params = new URLSearchParams()
      params.set('page', filtersToUse.page.toString())
      params.set('per_page', filtersToUse.per_page.toString())
      params.set('sort', filtersToUse.sort)
      params.set('direction', filtersToUse.direction)
      params.set('visibility', filtersToUse.visibility)
      
      if (filtersToUse.search) {
        params.set('search', filtersToUse.search)
      }

      const response = await fetch(`/api/repositories?${params.toString()}`)
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to fetch repositories')
      }

      const data: RepositoryResponse = await response.json()
      
      setRepositories(data.repositories)
      setPagination(data.pagination)
      
      // Only update filters if they've actually changed
      if (customFilters) {
        setFilters(customFilters)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setRepositories([])
    } finally {
      setLoading(false)
    }
  }, [filters]) // Include filters dependency

  // Initial fetch - only run once
  useEffect(() => {
    if (!initialFetchDone.current) {
      initialFetchDone.current = true
      fetchRepositories()
    }
  }, [fetchRepositories])

  // Memoized action functions to prevent unnecessary re-renders
  const actions = useMemo(() => ({
    refetch: () => fetchRepositories(filters),
    
    updateFilters: (newFilters: Partial<RepositoryFilters>) => {
      const updatedFilters = { ...filters, ...newFilters, page: 1 } // Reset to first page when filters change
      fetchRepositories(updatedFilters)
    },
    
    goToPage: (page: number) => {
      const updatedFilters = { ...filters, page }
      fetchRepositories(updatedFilters)
    },
    
    nextPage: () => {
      if (pagination.has_next) {
        const updatedFilters = { ...filters, page: pagination.page + 1 }
        fetchRepositories(updatedFilters)
      }
    },
    
    prevPage: () => {
      if (pagination.has_prev) {
        const updatedFilters = { ...filters, page: pagination.page - 1 }
        fetchRepositories(updatedFilters)
      }
    },
    
    search: (query: string) => {
      const updatedFilters = { ...filters, search: query, page: 1 }
      fetchRepositories(updatedFilters)
    },
    
    clearSearch: () => {
      const updatedFilters = { ...filters, search: '', page: 1 }
      fetchRepositories(updatedFilters)
    },
  }), [filters, pagination.has_next, pagination.has_prev, pagination.page, fetchRepositories])

  return {
    repositories,
    loading,
    error,
    pagination,
    filters,
    ...actions,
  }
} 