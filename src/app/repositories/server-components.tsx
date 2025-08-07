import { auth } from "@/auth"
import { createGitHubAPI } from '@/lib/github'
import { GitHubRepository } from '@/types/auth'
import { RepositoriesClient } from './client-components'
import { ProfileSignOutButton } from './client-sign-out'
import Image from "next/image"

interface RepositoryData {
  repositories: GitHubRepository[]
  user: {
    name?: string | null
    email?: string | null
    image?: string | null
  }
}

async function fetchInitialRepositories(): Promise<RepositoryData | { error: string }> {
  try {
    const session = await auth()
    
    if (!session?.accessToken) {
      return { error: 'Unauthorized' }
    }

    const gitHubAPI = createGitHubAPI(session.accessToken)
    
    // Fetch initial repositories on server
    const repositories = await gitHubAPI.getUserRepositories({
      page: 1,
      per_page: 30,
      sort: 'updated',
      direction: 'desc',
      visibility: 'all',
      affiliation: 'owner',
    })

    return {
      repositories,
      user: {
        name: session.user?.name,
        email: session.user?.email,
        image: session.user?.image,
      }
    }
  } catch (error) {
    console.error('Error fetching initial repositories:', error)
    return { error: 'Failed to fetch repositories' }
  }
}

export async function RepositoriesServerComponent() {
  const data = await fetchInitialRepositories()
  
  if ('error' in data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center p-8 bg-red-900/20 border border-red-500/30 rounded-lg max-w-md">
          <h3 className="text-lg font-semibold text-red-300 mb-2">
            Failed to Load Repositories
          </h3>
          <p className="text-red-400 text-sm mb-4">
            {data.error}
          </p>
          <a 
            href="/repositories" 
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            Retry
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex size-full min-h-screen flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <RepositoriesHeader user={data.user} />
        <main className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-1 justify-center py-8 sm:py-12">
          <div className="layout-content-container flex flex-col w-full max-w-5xl">
            {/* Use the client component with initial data */}
            <RepositoriesClient initialRepositories={data.repositories} />
          </div>
        </main>
        <RepositoriesFooter />
      </div>
    </div>
  )
}

function RepositoriesHeader({ user }: { user: { name?: string | null, email?: string | null, image?: string | null } }) {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[var(--border-color)] px-6 sm:px-10 py-4">
      <div className="flex items-center gap-3">
        <svg className="text-[var(--primary-color)] size-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM16.24 10.24L12 6L7.76 10.24L9.17 11.66L11 9.83V15H13V9.83L14.83 11.66L16.24 10.24Z" />
        </svg>
        <h2 className="text-xl font-bold leading-tight tracking-tight">CodeReviewAI</h2>
      </div>
      <div className="flex items-center gap-4">
        <button 
          aria-label="Notifications" 
          className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 focus-visible:focus"
        >
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <ProfileDropdown user={user} />
      </div>
    </header>
  )
}

function ProfileDropdown({ user }: { user: { name?: string | null, email?: string | null, image?: string | null } }) {
  return (
    <div className="relative group">
      <button className="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <span className="text-sm text-[var(--text-secondary)] hidden sm:block">
          {user.name || user.email || 'User'}
        </span>
        <div className="relative size-10 rounded-full border-2 border-[var(--primary-color)] overflow-hidden">
          <Image 
            src={user.image || 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4EHxzdeVDeL2Kn_VldAtW4iOKWuSUmvB2DIZOdPISaLKS7djr-QWyarzT6KIfb8J1HHKZY0Jm44P1z1Of20JnS85A7d5vqxYObxGXAuj3Ba_XVs_WXSysj5BN0g7Of6N9NlnizcUZFbaoL4EG1myMbxxJ0EVh_9akcvjnAN8g3DsZkZzN5B3mJqtBIHIPN_iHspVNcZstgbiz1zWb8Kon5bI-5CydLJD7cunHZ6iCvfZYLCh7lUIIbxEVd3xX3EmSpmQLegP3sdw'}
            alt={`${user.name || user.email || 'User'} avatar`}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>
        <svg className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>
      
      {/* Dropdown Menu */}
      <div className="absolute right-0 top-full mt-2 w-48 bg-[var(--card-background-color)] border border-[var(--interactive-border-color)] rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <div className="py-2">
      <div className="px-4 py-2 border-b border-[var(--interactive-border-color)]">
        <p className="text-sm font-medium text-[var(--text-primary)]">
          {user.name || 'User'}
        </p>
        <p className="text-xs text-[var(--text-secondary)]">
          {user.email}
        </p>
      </div>
      <div className="w-full px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-red-400 hover:bg-[var(--hover-bg-color)] transition-colors">
        <ProfileSignOutButton />
      </div>
    </div>
      </div>
    </div>
  )
}

function RepositoriesFooter() {
  return (
    <footer className="py-6 px-10 text-center border-t border-[var(--border-color)]">
      <p className="text-sm text-[var(--text-secondary)]">© 2025 CodeReviewAI. All rights reserved.</p>
    </footer>
  )
}

// Client Components for interactivity 