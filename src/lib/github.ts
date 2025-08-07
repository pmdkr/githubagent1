import { GitHubRepository, GitHubUser, GitHubIssue, GitHubIssueComment, GitHubContributor } from '@/types/auth'

interface GitHubContentItem {
  name: string
  path: string
  sha: string
  size: number
  url: string
  html_url: string
  git_url: string
  download_url: string | null
  type: 'file' | 'dir'
  content?: string
  encoding?: string
}

interface GitHubCommit {
  sha: string
  node_id: string
  url: string
  html_url: string
  author: {
    name: string
    email: string
    date: string
  }
  committer: {
    name: string
    email: string
    date: string
  }
  message: string
}

interface GitHubPullRequest {
  id: number
  number: number
  state: 'open' | 'closed'
  title: string
  body: string | null
  user: {
    login: string
    id: number
    avatar_url: string
    html_url: string
  }
  created_at: string
  updated_at: string
  html_url: string
}

export class GitHubAPI {
  private accessToken: string
  private baseURL = 'https://api.github.com'

  constructor(accessToken: string) {
    this.accessToken = accessToken
  }

  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'GitHub-AI-Agent',
        ...options.headers,
      },
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`GitHub API Error: ${response.status} ${response.statusText} - ${error}`)
    }

    return response.json()
  }

  // Get current authenticated user
  async getCurrentUser(): Promise<GitHubUser> {
    return this.makeRequest<GitHubUser>('/user')
  }

  // Get user repositories
  async getUserRepositories(options: {
    page?: number
    per_page?: number
    sort?: 'created' | 'updated' | 'pushed' | 'full_name'
    direction?: 'asc' | 'desc'
    visibility?: 'all' | 'public' | 'private'
    affiliation?: 'owner' | 'collaborator' | 'organization_member'
  } = {}): Promise<GitHubRepository[]> {
    const params = new URLSearchParams()
    
    // Set defaults
    params.set('page', (options.page || 1).toString())
    params.set('per_page', (options.per_page || 30).toString())
    params.set('sort', options.sort || 'updated')
    params.set('direction', options.direction || 'desc')
    
    if (options.visibility) params.set('visibility', options.visibility)
    if (options.affiliation) params.set('affiliation', options.affiliation)

    return this.makeRequest<GitHubRepository[]>(`/user/repos?${params.toString()}`)
  }

  // Search repositories
  async searchRepositories(query: string, options: {
    page?: number
    per_page?: number
    sort?: 'stars' | 'forks' | 'help-wanted-issues' | 'updated'
    order?: 'desc' | 'asc'
  } = {}): Promise<{ items: GitHubRepository[], total_count: number }> {
    const params = new URLSearchParams()
    params.set('q', query)
    params.set('page', (options.page || 1).toString())
    params.set('per_page', (options.per_page || 30).toString())
    
    if (options.sort) params.set('sort', options.sort)
    if (options.order) params.set('order', options.order)

    return this.makeRequest<{ items: GitHubRepository[], total_count: number }>(`/search/repositories?${params.toString()}`)
  }

  // Get repository details
  async getRepository(owner: string, repo: string): Promise<GitHubRepository> {
    return this.makeRequest<GitHubRepository>(`/repos/${owner}/${repo}`)
  }

  // Get repository contents
  async getRepositoryContents(owner: string, repo: string, path: string = ''): Promise<GitHubContentItem[]> {
    return this.makeRequest<GitHubContentItem[]>(`/repos/${owner}/${repo}/contents/${path}`)
  }

  // Get file content
  async getFileContent(owner: string, repo: string, path: string): Promise<{
    name: string
    path: string
    sha: string
    size: number
    url: string
    html_url: string
    git_url: string
    download_url: string
    type: string
    content: string
    encoding: string
  }> {
    return this.makeRequest(`/repos/${owner}/${repo}/contents/${path}`)
  }

  // Get repository branches
  async getRepositoryBranches(owner: string, repo: string): Promise<Array<{
    name: string
    commit: {
      sha: string
      url: string
    }
    protected: boolean
  }>> {
    return this.makeRequest(`/repos/${owner}/${repo}/branches`)
  }

  // Get repository commits
  async getRepositoryCommits(owner: string, repo: string, options: {
    sha?: string
    path?: string
    author?: string
    since?: string
    until?: string
    page?: number
    per_page?: number
  } = {}): Promise<GitHubCommit[]> {
    const params = new URLSearchParams()
    
    if (options.sha) params.set('sha', options.sha)
    if (options.path) params.set('path', options.path)
    if (options.author) params.set('author', options.author)
    if (options.since) params.set('since', options.since)
    if (options.until) params.set('until', options.until)
    params.set('page', (options.page || 1).toString())
    params.set('per_page', (options.per_page || 30).toString())

    return this.makeRequest(`/repos/${owner}/${repo}/commits?${params.toString()}`)
  }

  // Get pull requests
  async getPullRequests(owner: string, repo: string, options: {
    state?: 'open' | 'closed' | 'all'
    head?: string
    base?: string
    sort?: 'created' | 'updated' | 'popularity'
    direction?: 'asc' | 'desc'
    page?: number
    per_page?: number
  } = {}): Promise<GitHubPullRequest[]> {
    const params = new URLSearchParams()
    
    params.set('state', options.state || 'open')
    if (options.head) params.set('head', options.head)
    if (options.base) params.set('base', options.base)
    params.set('sort', options.sort || 'created')
    params.set('direction', options.direction || 'desc')
    params.set('page', (options.page || 1).toString())
    params.set('per_page', (options.per_page || 30).toString())

    return this.makeRequest(`/repos/${owner}/${repo}/pulls?${params.toString()}`)
  }

  // Get repository issues
  async getRepositoryIssues(owner: string, repo: string, options: {
    state?: 'open' | 'closed' | 'all'
    labels?: string
    sort?: 'created' | 'updated' | 'comments'
    direction?: 'asc' | 'desc'
    since?: string
    page?: number
    per_page?: number
  } = {}): Promise<GitHubIssue[]> {
    const params = new URLSearchParams()
    
    params.set('state', options.state || 'open')
    if (options.labels) params.set('labels', options.labels)
    params.set('sort', options.sort || 'created')
    params.set('direction', options.direction || 'desc')
    if (options.since) params.set('since', options.since)
    params.set('page', (options.page || 1).toString())
    params.set('per_page', (options.per_page || 30).toString())

    return this.makeRequest(`/repos/${owner}/${repo}/issues?${params.toString()}`)
  }

  // Get specific issue
  async getIssue(owner: string, repo: string, issueNumber: number): Promise<GitHubIssue> {
    return this.makeRequest(`/repos/${owner}/${repo}/issues/${issueNumber}`)
  }

  // Get issue comments
  async getIssueComments(owner: string, repo: string, issueNumber: number, options: {
    sort?: 'created' | 'updated'
    direction?: 'asc' | 'desc'
    since?: string
    page?: number
    per_page?: number
  } = {}): Promise<GitHubIssueComment[]> {
    const params = new URLSearchParams()
    
    params.set('sort', options.sort || 'created')
    params.set('direction', options.direction || 'asc')
    if (options.since) params.set('since', options.since)
    params.set('page', (options.page || 1).toString())
    params.set('per_page', (options.per_page || 30).toString())

    return this.makeRequest(`/repos/${owner}/${repo}/issues/${issueNumber}/comments?${params.toString()}`)
  }

  // Search issues
  async searchIssues(query: string, options: {
    sort?: 'comments' | 'reactions' | 'reactions-+1' | 'reactions--1' | 'reactions-smile' | 'reactions-thinking_face' | 'reactions-heart' | 'reactions-tada' | 'interactions' | 'created' | 'updated'
    order?: 'desc' | 'asc'
    page?: number
    per_page?: number
  } = {}): Promise<{ items: GitHubIssue[], total_count: number }> {
    const params = new URLSearchParams()
    params.set('q', query)
    
    if (options.sort) params.set('sort', options.sort)
    if (options.order) params.set('order', options.order)
    params.set('page', (options.page || 1).toString())
    params.set('per_page', (options.per_page || 30).toString())

    return this.makeRequest(`/search/issues?${params.toString()}`)
  }

  // Get repository languages
  async getRepositoryLanguages(owner: string, repo: string): Promise<Record<string, number>> {
    return this.makeRequest(`/repos/${owner}/${repo}/languages`)
  }

  // Get repository topics
  async getRepositoryTopics(owner: string, repo: string): Promise<{ names: string[] }> {
    return this.makeRequest(`/repos/${owner}/${repo}/topics`, {
      headers: {
        'Accept': 'application/vnd.github.mercy-preview+json',
      },
    })
  }

  // Get repository contributors
  async getRepositoryContributors(owner: string, repo: string, options: {
    anon?: boolean
    page?: number
    per_page?: number
  } = {}): Promise<GitHubContributor[]> {
    const params = new URLSearchParams()
    
    if (options.anon) params.set('anon', 'true')
    params.set('page', (options.page || 1).toString())
    params.set('per_page', (options.per_page || 30).toString())

    return this.makeRequest(`/repos/${owner}/${repo}/contributors?${params.toString()}`)
  }

  // Get repository statistics
  async getRepositoryStats(owner: string, repo: string): Promise<{
    codeFrequency: number[][]
    commitActivity: Array<{ days: number[], total: number, week: number }>
    contributors: Array<{ author: GitHubUser, total: number, weeks: Array<{ w: number, a: number, d: number, c: number }> }>
    participation: { all: number[], owner: number[] }
    punchCard: number[][]
  }> {
    const [codeFrequency, commitActivity, contributors, participation, punchCard] = await Promise.all([
      this.makeRequest<number[][]>(`/repos/${owner}/${repo}/stats/code_frequency`),
      this.makeRequest<Array<{ days: number[], total: number, week: number }>>(`/repos/${owner}/${repo}/stats/commit_activity`),
      this.makeRequest<Array<{ author: GitHubUser, total: number, weeks: Array<{ w: number, a: number, d: number, c: number }> }>>(`/repos/${owner}/${repo}/stats/contributors`),
      this.makeRequest<{ all: number[], owner: number[] }>(`/repos/${owner}/${repo}/stats/participation`),
      this.makeRequest<number[][]>(`/repos/${owner}/${repo}/stats/punch_card`),
    ])

    return {
      codeFrequency,
      commitActivity,
      contributors,
      participation,
      punchCard,
    }
  }

  // Rate limit information
  async getRateLimit(): Promise<{
    resources: {
      core: {
        limit: number
        remaining: number
        reset: number
        used: number
      }
      search: {
        limit: number
        remaining: number
        reset: number
        used: number
      }
    }
  }> {
    return this.makeRequest('/rate_limit')
  }
}

// Helper function to create GitHub API instance from session
export function createGitHubAPI(accessToken: string): GitHubAPI {
  return new GitHubAPI(accessToken)
}

// Utility functions
export function formatRepositoryName(fullName: string): { owner: string, name: string } {
  const [owner, name] = fullName.split('/')
  return { owner, name }
}

export function getRepositoryLanguageColor(language: string | null): string {
  const colors: Record<string, string> = {
    'JavaScript': '#f1e05a',
    'TypeScript': '#2b7489',
    'Python': '#3572A5',
    'Java': '#b07219',
    'C++': '#f34b7d',
    'C': '#555555',
    'C#': '#239120',
    'PHP': '#4F5D95',
    'Ruby': '#701516',
    'Go': '#00ADD8',
    'Rust': '#dea584',
    'Swift': '#ffac45',
    'Kotlin': '#F18E33',
    'Dart': '#00B4AB',
    'HTML': '#e34c26',
    'CSS': '#1572B6',
    'Shell': '#89e051',
    'Dockerfile': '#384d54',
    'Vue': '#2c3e50',
    'React': '#61dafb',
  }
  
  return colors[language || ''] || '#858585'
} 