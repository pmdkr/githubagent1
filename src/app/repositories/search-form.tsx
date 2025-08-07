'use client'

import { SearchIcon } from '@/components/ui/icons'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useTransition, useEffect } from 'react'

interface RepositorySearchFormProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export function RepositorySearchForm({ }: RepositorySearchFormProps) {
  const router = useRouter()
  const currentSearchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const [searchQuery, setSearchQuery] = useState('')
  const [isClient, setIsClient] = useState(false)

  // Fix hydration by ensuring client-side rendering
  useEffect(() => {
    setIsClient(true)
    // Only set search query from URL params after client mounts
    const urlQuery = currentSearchParams.get('search') || ''
    setSearchQuery(urlQuery)
  }, [currentSearchParams])

  const handleSearch = (formData: FormData) => {
    if (!isClient) return
    
    const query = formData.get('query') as string
    
    startTransition(() => {
      const url = new URL(window.location.href)
      
      if (query.trim()) {
        url.searchParams.set('search', query.trim())
      } else {
        url.searchParams.delete('search')
      }
      
      // Reset to first page when searching
      url.searchParams.set('page', '1')
      
      router.push(url.pathname + url.search)
    })
  }

  const handleClearSearch = () => {
    if (!isClient) return
    
    startTransition(() => {
      const url = new URL(window.location.href)
      url.searchParams.delete('search')
      url.searchParams.set('page', '1')
      router.push(url.pathname + url.search)
    })
    setSearchQuery('')
  }

  // Don't render interactive elements until client hydration
  if (!isClient) {
    return (
      <div className="search-input-container">
        <div className="relative">
          <SearchIcon className="search-input-icon" />
          <input 
            className="search-input" 
            placeholder="Search for a repository by name..." 
            type="search"
            disabled
            defaultValue=""
            spellCheck={false}
            data-ms-editor="true"
            autoComplete="off"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="search-input-container">
      <form action={handleSearch} className="w-full">
        <div className="relative">
          <SearchIcon className="search-input-icon" />
          <input 
            name="query"
            className="search-input" 
            placeholder="Search for a repository by name..." 
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            disabled={isPending}
            spellCheck={false}
            data-ms-editor="true"
            autoComplete="off"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              disabled={isPending}
            >
              ✕
            </button>
          )}
        </div>
        <button type="submit" className="sr-only">Search</button>
      </form>
      {isPending && (
        <div className="absolute inset-0 bg-black/10 rounded-lg flex items-center justify-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[var(--primary-color)]"></div>
        </div>
      )}
    </div>
  )
} 