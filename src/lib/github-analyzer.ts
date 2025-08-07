// GitHub Analyzer - Bridge module for agent compatibility
// Re-exports repository analyzer functionality for agents

import { 
  createRepositoryAnalyzer,
  RepositoryAnalyzer,
  type RepositoryFile,
  type RepositoryStructure 
} from './repository-analyzer'

export { 
  createRepositoryAnalyzer,
  RepositoryAnalyzer,
  type RepositoryFile,
  type RepositoryStructure 
}

// Additional utility functions for GitHub analysis
export async function analyzeGitHubRepository(
  repositoryUrl: string,
  options: {
    accessToken?: string;
    maxFiles?: number;
    includeTests?: boolean;
  } = {}
) {
  const { accessToken, maxFiles = 50, includeTests = true } = options
  
  // Parse repository URL to extract owner and repo
  const urlParts = repositoryUrl.replace('https://github.com/', '').split('/')
  if (urlParts.length < 2) {
    throw new Error(`Invalid GitHub repository URL: ${repositoryUrl}`)
  }
  
  const [owner, repo] = urlParts
  
  // Use environment token if none provided
  const token = accessToken || process.env.GITHUB_TOKEN
  if (!token) {
    throw new Error('GitHub access token is required for repository analysis')
  }
  
  const analyzer = createRepositoryAnalyzer(token)
  
  return await analyzer.analyzeRepository(owner, repo, {
    maxFiles,
    includeTests
  })
}

// Quick summary function for instant analysis
export async function getQuickRepositorySummary(
  repositoryUrl: string,
  accessToken?: string
) {
  const urlParts = repositoryUrl.replace('https://github.com/', '').split('/')
  if (urlParts.length < 2) {
    throw new Error(`Invalid GitHub repository URL: ${repositoryUrl}`)
  }
  
  const [owner, repo] = urlParts
  const token = accessToken || process.env.GITHUB_TOKEN
  
  if (!token) {
    throw new Error('GitHub access token is required for repository analysis')
  }
  
  const analyzer = createRepositoryAnalyzer(token)
  return await analyzer.getRepositorySummary(owner, repo)
}