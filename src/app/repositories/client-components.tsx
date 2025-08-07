'use client'

import { useState, useCallback, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { GitHubRepository } from '@/types/auth'

interface RepositoriesClientProps {
  initialRepositories: GitHubRepository[]
}

export function RepositoriesClient({ initialRepositories }: RepositoriesClientProps) {
  const [repositories] = useState<GitHubRepository[]>(initialRepositories)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const router = useRouter()

  const itemsPerPage = 10


  const handleAnalyzeRepository = useCallback((repo: GitHubRepository) => {
    const [owner, name] = repo.full_name.split('/');
    router.push(`/repositories/${owner}/${name}/analysis`)
  }, [router])

  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }, [])

  const filteredRepositories = useMemo(() => {
    if (!searchTerm.trim()) return repositories
    return repositories.filter(repo => 
      repo.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repo.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [repositories, searchTerm])

  // Pagination logic for table view
  const totalFilteredItems = filteredRepositories.length
  const totalPages = Math.ceil(totalFilteredItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = Math.min(startIndex + itemsPerPage, totalFilteredItems)
  const paginatedRepositories = filteredRepositories.slice(startIndex, endIndex)

  const goToPreviousPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1))
  }

  const goToNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages))
  }

  // Reset to first page when search changes
  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1)
  }



  return (
    <>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight">Select a Repository</h1>
        <button className="btn-primary flex items-center gap-2">
          <span className="material-symbols-outlined">add</span>
          Fetch Repositories
        </button>
      </div>

      <div className="mb-6">
        <div className="search-input-container">
          <span className="material-symbols-outlined search-input-icon">search</span>
          <input 
            className="search-input" 
            placeholder="Search for a repository by name..." 
            type="search" 
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-[var(--card-background-color)] rounded-xl shadow-xl overflow-hidden border border-[var(--interactive-border-color)]">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[var(--interactive-border-color)]">
            <thead className="bg-[#1b2127]">
              <tr>
                <th className="table-header-cell" scope="col">Repository</th>
                <th className="table-header-cell" scope="col">Visibility</th>
                <th className="table-header-cell" scope="col">Last Updated</th>
                <th className="relative py-3.5 pl-3 pr-4 sm:pr-6" scope="col">
                  <span className="sr-only">Select</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--interactive-border-color)]">
              {paginatedRepositories.map((repo) => (
                <RepositoryTableRow 
                  key={repo.id} 
                  repo={repo} 
                  onAnalyze={handleAnalyzeRepository}
                  formatDate={formatDate}
                />
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="px-4 py-3 sm:px-6 border-t border-[var(--interactive-border-color)] flex items-center justify-between">
          <p className="text-sm text-[var(--text-secondary)]">
            Showing <span className="font-medium">{startIndex + 1}</span> to <span className="font-medium">{endIndex}</span> of <span className="font-medium">{totalFilteredItems}</span> results
          </p>
          <div className="flex gap-2">
            <button 
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="inline-flex items-center justify-center rounded-md border border-[var(--interactive-border-color)] bg-[var(--card-background-color)] px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[#283039] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button 
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="inline-flex items-center justify-center rounded-md border border-[var(--interactive-border-color)] bg-[var(--card-background-color)] px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[#283039] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

// Repository Table Row Component
function RepositoryTableRow({ 
  repo, 
  onAnalyze,
  formatDate 
}: { 
  repo: GitHubRepository; 
  onAnalyze: (repo: GitHubRepository) => void;
  formatDate: (date: string) => string;
}) {
  return (
    <tr>
      <td className="table-body-cell">
        <a className="font-medium repository-link" href="#">
          {repo.full_name}
        </a>
        <div className="text-xs text-[var(--text-secondary)]">
          Main branch: {repo.default_branch || 'main'}
          {repo.language && (
            <span className="ml-2 px-1.5 py-0.5 bg-blue-900/30 text-blue-300 rounded text-xs">
              {repo.language}
            </span>
          )}
        </div>
      </td>
      <td className="table-body-cell text-[var(--text-secondary)]">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          repo.private 
            ? 'bg-red-700 text-red-100' 
            : 'bg-green-700 text-green-100'
        }`}>
          {repo.private ? 'Private' : 'Public'}
        </span>
      </td>
      <td className="table-body-cell text-[var(--text-secondary)]">
        {formatDate(repo.updated_at)}
      </td>
      <td className="table-body-cell text-right">
        <button
          type="button"
          onClick={() => onAnalyze(repo)}
          className="btn-primary py-1.5 px-3 text-sm"
          title="Start AI Analysis"
        >
          Select
        </button>
      </td>
    </tr>
  )
}

 