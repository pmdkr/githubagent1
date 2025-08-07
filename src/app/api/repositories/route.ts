import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { createGitHubAPI } from '@/lib/github'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.accessToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const per_page = parseInt(searchParams.get('per_page') || '30')
    const sort = searchParams.get('sort') as 'created' | 'updated' | 'pushed' | 'full_name' || 'updated'
    const direction = searchParams.get('direction') as 'asc' | 'desc' || 'desc'
    const visibility = searchParams.get('visibility') as 'all' | 'public' | 'private' || 'all'
    const search = searchParams.get('search')

    const gitHubAPI = createGitHubAPI(session.accessToken)

    let repositories
    let totalCount = 0

    if (search) {
      // Search repositories
      const searchQuery = `user:${session.user?.name || session.user?.email} ${search} in:name,description`
      const result = await gitHubAPI.searchRepositories(searchQuery, {
        page,
        per_page,
        sort: 'updated',
        order: direction,
      })
      repositories = result.items
      totalCount = result.total_count
    } else {
      // Get user repositories
      repositories = await gitHubAPI.getUserRepositories({
        page,
        per_page,
        sort,
        direction,
        visibility,
        affiliation: 'owner',
      })
      // For pagination, we'll estimate total count based on user's public_repos
      // This is not exact but provides a reasonable estimate
      totalCount = repositories.length === per_page ? page * per_page + 1 : (page - 1) * per_page + repositories.length
    }

    return NextResponse.json({
      repositories,
      pagination: {
        page,
        per_page,
        total_count: totalCount,
        has_next: repositories.length === per_page,
        has_prev: page > 1,
      },
    })
  } catch (error) {
    console.error('Error fetching repositories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch repositories' },
      { status: 500 }
    )
  }
} 