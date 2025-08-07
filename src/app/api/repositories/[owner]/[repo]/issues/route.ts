import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { createGitHubAPI } from '@/lib/github'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ owner: string; repo: string }> }
) {
  try {
    const session = await auth()
    
    if (!session?.accessToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { owner, repo } = await params
    const { searchParams } = new URL(request.url)
    
    const state = searchParams.get('state') as 'open' | 'closed' | 'all' || 'open'
    const labels = searchParams.get('labels') || undefined
    const sort = searchParams.get('sort') as 'created' | 'updated' | 'comments' || 'created'
    const direction = searchParams.get('direction') as 'asc' | 'desc' || 'desc'
    const page = parseInt(searchParams.get('page') || '1')
    const per_page = parseInt(searchParams.get('per_page') || '30')
    const since = searchParams.get('since') || undefined

    const gitHubAPI = createGitHubAPI(session.accessToken)
    
    const issues = await gitHubAPI.getRepositoryIssues(owner, repo, {
      state,
      labels,
      sort,
      direction,
      since,
      page,
      per_page,
    })

    // Filter out pull requests (GitHub API returns both issues and PRs in issues endpoint)
    const actualIssues = issues.filter(issue => !issue.pull_request)

    return NextResponse.json({
      issues: actualIssues,
      pagination: {
        page,
        per_page,
        total_count: actualIssues.length,
        has_next: actualIssues.length === per_page,
        has_prev: page > 1,
      },
      repository: {
        owner,
        repo,
      },
    })
  } catch (error) {
    console.error('Error fetching repository issues:', error)
    
    if (error instanceof Error && error.message.includes('404')) {
      return NextResponse.json(
        { error: 'Repository not found or access denied' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to fetch repository issues' },
      { status: 500 }
    )
  }
} 