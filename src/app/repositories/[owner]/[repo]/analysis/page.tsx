import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { auth } from '@/auth';
import { createGitHubAPI } from '@/lib/github';
import { AnalysisPageClient } from './components/AnalysisPageClient';
import { AnalysisPageLoading } from './components/AnalysisPageLoading';

// Make this route dynamic for real-time data
export const dynamic = 'force-dynamic';

interface AnalysisPageProps {
  params: Promise<{
    owner: string;
    repo: string;
  }>;
}

async function fetchRepositoryData(owner: string, repo: string) {
  try {
    const session = await auth();
    if (!session?.accessToken) {
      return { error: 'Unauthorized' };
    }

    const gitHubAPI = createGitHubAPI(session.accessToken);
    const repository = await gitHubAPI.getRepository(owner, repo);
    
    if (!repository) {
      return { error: 'Repository not found' };
    }

    return {
      repository,
      user: {
        name: session.user?.name,
        email: session.user?.email,
        image: session.user?.image,
      }
    };
  } catch (error) {
    console.error('Error fetching repository data:', error);
    return { error: 'Failed to fetch repository' };
  }
}

export default async function AnalysisPage({ params }: AnalysisPageProps) {
  // Next.js 15 requires awaiting params before accessing properties
  const { owner, repo } = await params;
  const data = await fetchRepositoryData(owner, repo);
  
  if ('error' in data) {
    if (data.error === 'Repository not found') {
      notFound();
    }
    
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center p-8 bg-red-900/20 border border-red-500/30 rounded-lg max-w-md">
          <h3 className="text-lg font-semibold text-red-300 mb-2">
            Failed to Load Repository
          </h3>
          <p className="text-red-400 text-sm mb-4">
            {data.error}
          </p>
          <a 
            href={`/repositories/${owner}/${repo}`}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            Go Back
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background-color)]">
      {/* Header */}
      <header className="border-b border-[var(--border-color)] bg-[var(--card-background-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <a 
                href="/repositories"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                ← Back to Repositories
              </a>
              <div className="text-[var(--text-secondary)]">/</div>
              <h1 className="text-xl font-semibold text-[var(--text-primary)]">
                {owner}/{repo}
              </h1>
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                Analysis
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-[var(--text-secondary)]">
                {data.user.name || data.user.email}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<AnalysisPageLoading />}>
          <AnalysisPageClient 
            repository={data.repository}
            owner={owner}
            repo={repo}
          />
        </Suspense>
      </main>
    </div>
  );
}