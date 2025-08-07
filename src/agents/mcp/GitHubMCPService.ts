import { EventEmitter } from 'events';
import { agentLogger } from '@/lib/logger';
import { metrics, MetricCategory } from '@/lib/metrics';

/**
 * GitHub MCP Service - Agentic GitHub Operations
 * 
 * This service enables our AI agents to perform GitHub operations through
 * Model Context Protocol (MCP) tools, providing truly agentic behavior
 * for repository management, PR creation, and automated fixes.
 */

export interface GitHubMCPConfig {
  owner: string;
  repo: string;
  token: string;
  baseUrl?: string;
}

export interface GitHubBranch {
  name: string;
  sha: string;
  protected?: boolean;
}

export interface GitHubFile {
  path: string;
  content: string;
  sha?: string;
  encoding?: 'utf-8' | 'base64';
}

export interface GitHubCommit {
  message: string;
  files: GitHubFile[];
  branch: string;
  author?: {
    name: string;
    email: string;
  };
}

export interface GitHubPullRequest {
  title: string;
  body: string;
  head: string;
  base: string;
  draft?: boolean;
  labels?: string[];
  assignees?: string[];
}

export interface AgenticFixApplication {
  sessionId: string;
  repositoryUrl: string;
  owner: string;
  repo: string;
  fixes: Array<{
    id: string;
    type: 'code-quality' | 'security' | 'test';
    file: string;
    originalContent: string;
    fixedContent: string;
    description: string;
    severity: 'critical' | 'high' | 'medium' | 'low';
  }>;
  branchName?: string;
  commitMessage?: string;
  prTitle?: string;
  prDescription?: string;
}

export class GitHubMCPService extends EventEmitter {
  private config: GitHubMCPConfig;
  private isInitialized = false;

  constructor(config: GitHubMCPConfig) {
    super();
    this.config = config;
  }

  /**
   * Initialize the GitHub MCP Service with agentic capabilities
   */
  async initialize(): Promise<{
    success: boolean;
    message: string;
    capabilities: string[];
  }> {
    try {
      agentLogger.info('🤖 Initializing GitHub MCP Service for agentic operations', {
        owner: this.config.owner,
        repo: this.config.repo
      });

      // Test GitHub connectivity and permissions
      const repoInfo = await this.getRepositoryInfo();
      
      this.isInitialized = true;

      const capabilities = [
        'branch_creation',
        'file_modification', 
        'commit_creation',
        'pull_request_creation',
        'agentic_fix_application',
        'autonomous_repository_operations'
      ];

      agentLogger.info('✅ GitHub MCP Service initialized successfully', {
        repositoryName: repoInfo.full_name,
        capabilities
      });

      metrics.incrementCounter('github_mcp_initialized', MetricCategory.AGENT, {
        owner: this.config.owner,
        repo: this.config.repo
      });

      return {
        success: true,
        message: `GitHub MCP Service ready for ${repoInfo.full_name}`,
        capabilities
      };

    } catch (error) {
      agentLogger.error('❌ Failed to initialize GitHub MCP Service', {
        error: error instanceof Error ? error.message : 'Unknown error'
      });

      return {
        success: false,
        message: `Failed to initialize: ${error instanceof Error ? error.message : 'Unknown error'}`,
        capabilities: []
      };
    }
  }

  /**
   * Get repository information using MCP-style approach
   */
  async getRepositoryInfo(): Promise<any> {
    const response = await fetch(`https://api.github.com/repos/${this.config.owner}/${this.config.repo}`, {
      headers: {
        'Authorization': `Bearer ${this.config.token}`,
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'GitHub-AI-Agent-MCP'
      }
    });

    if (!response.ok) {
      throw new Error(`GitHub API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Agentic Branch Creation - Create a new branch for AI-generated fixes
   */
  async createAgenticBranch(params: {
    branchName: string;
    fromBranch?: string;
    description?: string;
  }): Promise<{
    success: boolean;
    branch: GitHubBranch;
    message: string;
  }> {
    try {
      if (!this.isInitialized) {
        throw new Error('GitHub MCP Service not initialized');
      }

      const { branchName, fromBranch = 'main', description } = params;

      agentLogger.info('🌿 Creating agentic branch for AI fixes', {
        branchName,
        fromBranch,
        description
      });

      // Get the SHA of the source branch
      const refResponse = await fetch(
        `https://api.github.com/repos/${this.config.owner}/${this.config.repo}/git/ref/heads/${fromBranch}`,
        {
          headers: {
            'Authorization': `Bearer ${this.config.token}`,
            'Accept': 'application/vnd.github.v3+json'
          }
        }
      );

      if (!refResponse.ok) {
        throw new Error(`Failed to get ${fromBranch} reference: ${refResponse.statusText}`);
      }

      const refData = await refResponse.json();
      const sha = refData.object.sha;

      // Create new branch
      const createResponse = await fetch(
        `https://api.github.com/repos/${this.config.owner}/${this.config.repo}/git/refs`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.config.token}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ref: `refs/heads/${branchName}`,
            sha: sha
          })
        }
      );

      if (!createResponse.ok) {
        const error = await createResponse.text();
        throw new Error(`Failed to create branch: ${createResponse.statusText} - ${error}`);
      }

      const branchData = await createResponse.json();

      const branch: GitHubBranch = {
        name: branchName,
        sha: sha,
        protected: false
      };

      agentLogger.info('✅ Agentic branch created successfully', {
        branchName,
        sha: branch.sha
      });

      metrics.incrementCounter('agentic_branch_created', MetricCategory.AGENT, {
        owner: this.config.owner,
        repo: this.config.repo,
        branchName
      });

      this.emit('branch_created', { branch, description });

      return {
        success: true,
        branch,
        message: `Branch ${branchName} created successfully`
      };

    } catch (error) {
      agentLogger.error('❌ Failed to create agentic branch', {
        error: error instanceof Error ? error.message : 'Unknown error',
        branchName: params.branchName
      });

      return {
        success: false,
        branch: { name: params.branchName, sha: '' },
        message: `Failed to create branch: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Agentic File Update - Apply AI-generated fixes to repository files
   */
  async applyAgenticFixes(params: {
    fixes: Array<{
      filePath: string;
      originalContent: string;
      fixedContent: string;
      description: string;
    }>;
    branch: string;
    commitMessage: string;
  }): Promise<{
    success: boolean;
    filesModified: number;
    commitSha?: string;
    message: string;
  }> {
    try {
      if (!this.isInitialized) {
        throw new Error('GitHub MCP Service not initialized');
      }

      const { fixes, branch, commitMessage } = params;

      agentLogger.info('🔧 Applying agentic fixes to repository', {
        filesCount: fixes.length,
        branch,
        commitMessage
      });

      let filesModified = 0;
      const fileUpdates = [];

      // Process each fix
      for (const fix of fixes) {
        try {
          // Get current file SHA
          const fileResponse = await fetch(
            `https://api.github.com/repos/${this.config.owner}/${this.config.repo}/contents/${fix.filePath}?ref=${branch}`,
            {
              headers: {
                'Authorization': `Bearer ${this.config.token}`,
                'Accept': 'application/vnd.github.v3+json'
              }
            }
          );

          let fileSha = '';
          if (fileResponse.ok) {
            const fileData = await fileResponse.json();
            fileSha = fileData.sha;
          }

          // Update file with fix
          const updateResponse = await fetch(
            `https://api.github.com/repos/${this.config.owner}/${this.config.repo}/contents/${fix.filePath}`,
            {
              method: 'PUT',
              headers: {
                'Authorization': `Bearer ${this.config.token}`,
                'Accept': 'application/vnd.github.v3+json',
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                message: `AI Fix: ${fix.description}`,
                content: Buffer.from(fix.fixedContent, 'utf-8').toString('base64'),
                sha: fileSha,
                branch: branch
              })
            }
          );

          if (updateResponse.ok) {
            const updateData = await updateResponse.json();
            fileUpdates.push({
              path: fix.filePath,
              sha: updateData.content.sha,
              description: fix.description
            });
            filesModified++;

            agentLogger.info('✅ Applied agentic fix to file', {
              filePath: fix.filePath,
              description: fix.description
            });
          } else {
            agentLogger.warn('⚠️ Failed to apply fix to file', {
              filePath: fix.filePath,
              status: updateResponse.status,
              statusText: updateResponse.statusText
            });
          }

        } catch (fileError) {
          agentLogger.error('❌ Error applying fix to individual file', {
            filePath: fix.filePath,
            error: fileError instanceof Error ? fileError.message : 'Unknown error'
          });
        }
      }

      agentLogger.info('🎉 Agentic fixes applied successfully', {
        filesModified,
        totalFixes: fixes.length,
        branch
      });

      metrics.incrementCounter('agentic_fixes_applied', MetricCategory.AGENT, {
        owner: this.config.owner,
        repo: this.config.repo,
        filesModified: filesModified.toString()
      });

      this.emit('fixes_applied', { filesModified, fileUpdates, branch });

      return {
        success: true,
        filesModified,
        message: `Applied ${filesModified} agentic fixes to ${branch}`
      };

    } catch (error) {
      agentLogger.error('❌ Failed to apply agentic fixes', {
        error: error instanceof Error ? error.message : 'Unknown error'
      });

      return {
        success: false,
        filesModified: 0,
        message: `Failed to apply fixes: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Agentic Pull Request Creation - Create PR with AI-generated fixes and descriptions
   */
  async createAgenticPullRequest(params: {
    title: string;
    body: string;
    head: string;
    base?: string;
    draft?: boolean;
    analysisSessionId: string;
    fixesSummary: {
      totalFixes: number;
      criticalFixes: number;
      securityFixes: number;
      codeQualityFixes: number;
    };
  }): Promise<{
    success: boolean;
    pullRequest?: {
      number: number;
      url: string;
      title: string;
    };
    message: string;
  }> {
    try {
      if (!this.isInitialized) {
        throw new Error('GitHub MCP Service not initialized');
      }

      const { title, body, head, base = 'main', draft = false, analysisSessionId, fixesSummary } = params;

      agentLogger.info('📝 Creating agentic pull request', {
        title,
        head,
        base,
        analysisSessionId,
        fixesSummary
      });

      // Enhanced PR body with AI analysis context
      const enhancedBody = `${body}

## 🤖 AI Analysis Summary

- **Analysis Session**: \`${analysisSessionId}\`
- **Total Fixes Applied**: ${fixesSummary.totalFixes}
- **Critical Issues Fixed**: ${fixesSummary.criticalFixes}
- **Security Issues Fixed**: ${fixesSummary.securityFixes}  
- **Code Quality Issues Fixed**: ${fixesSummary.codeQualityFixes}

## 🔧 Automated Fixes

This pull request was generated by our AI agent system, which performed comprehensive code analysis and automatically applied fixes for identified issues.

### Fix Categories:
${fixesSummary.criticalFixes > 0 ? `- 🚨 **${fixesSummary.criticalFixes} Critical Issues** - High priority fixes that could impact functionality` : ''}
${fixesSummary.securityFixes > 0 ? `- 🛡️ **${fixesSummary.securityFixes} Security Issues** - Vulnerabilities and security best practices` : ''}
${fixesSummary.codeQualityFixes > 0 ? `- 📊 **${fixesSummary.codeQualityFixes} Code Quality Issues** - Improvements to code maintainability and readability` : ''}

---
*Generated by GitHub AI Agent - Agentic Code Analysis & Fix Application*`;

      const prResponse = await fetch(
        `https://api.github.com/repos/${this.config.owner}/${this.config.repo}/pulls`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.config.token}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            title,
            body: enhancedBody,
            head,
            base,
            draft
          })
        }
      );

      if (!prResponse.ok) {
        const error = await prResponse.text();
        throw new Error(`Failed to create PR: ${prResponse.statusText} - ${error}`);
      }

      const prData = await prResponse.json();

      const pullRequest = {
        number: prData.number,
        url: prData.html_url,
        title: prData.title
      };

      agentLogger.info('✅ Agentic pull request created successfully', {
        number: pullRequest.number,
        url: pullRequest.url,
        title: pullRequest.title
      });

      metrics.incrementCounter('agentic_pr_created', MetricCategory.AGENT, {
        owner: this.config.owner,
        repo: this.config.repo,
        prNumber: pullRequest.number.toString()
      });

      this.emit('pull_request_created', { pullRequest, analysisSessionId, fixesSummary });

      return {
        success: true,
        pullRequest,
        message: `Pull request #${pullRequest.number} created successfully`
      };

    } catch (error) {
      agentLogger.error('❌ Failed to create agentic pull request', {
        error: error instanceof Error ? error.message : 'Unknown error'
      });

      return {
        success: false,
        message: `Failed to create PR: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Complete Agentic Fix Application Workflow
   * This is the main method that orchestrates the entire process
   */
  async executeAgenticFixWorkflow(application: AgenticFixApplication): Promise<{
    success: boolean;
    results: {
      branchCreated?: boolean;
      branchName?: string;
      fixesApplied: number;
      pullRequestCreated?: boolean;
      pullRequestUrl?: string;
      pullRequestNumber?: number;
    };
    message: string;
  }> {
    try {
      agentLogger.info('🚀 Starting agentic fix application workflow', {
        sessionId: application.sessionId,
        repository: `${application.owner}/${application.repo}`,
        fixesCount: application.fixes.length
      });

      const results: any = {
        fixesApplied: 0
      };

      // Step 1: Create agentic branch
      const branchName = application.branchName || `ai-agent-fixes-${application.sessionId.slice(-8)}`;
      const branchResult = await this.createAgenticBranch({
        branchName,
        description: `AI Agent fixes for session ${application.sessionId}`
      });

      if (!branchResult.success) {
        throw new Error(`Failed to create branch: ${branchResult.message}`);
      }

      results.branchCreated = true;
      results.branchName = branchName;

      // Step 2: Apply fixes to the branch
      const fixesResult = await this.applyAgenticFixes({
        fixes: application.fixes.map(fix => ({
          filePath: fix.file,
          originalContent: fix.originalContent,
          fixedContent: fix.fixedContent,
          description: fix.description
        })),
        branch: branchName,
        commitMessage: application.commitMessage || `AI Agent: Applied ${application.fixes.length} automated fixes`
      });

      results.fixesApplied = fixesResult.filesModified;

      if (fixesResult.filesModified === 0) {
        throw new Error('No fixes were successfully applied');
      }

      // Step 3: Create pull request
      const fixesSummary = {
        totalFixes: application.fixes.length,
        criticalFixes: application.fixes.filter(f => f.severity === 'critical').length,
        securityFixes: application.fixes.filter(f => f.type === 'security').length,
        codeQualityFixes: application.fixes.filter(f => f.type === 'code-quality').length
      };

      const prTitle = application.prTitle || `🤖 AI Agent: Automated Code Quality & Security Fixes`;
      const prDescription = application.prDescription || `
This pull request contains automated fixes generated by our AI agent system after comprehensive code analysis.

## Summary of Changes
- Fixed ${fixesSummary.criticalFixes} critical issues
- Resolved ${fixesSummary.securityFixes} security vulnerabilities  
- Improved ${fixesSummary.codeQualityFixes} code quality issues

All fixes have been automatically generated and applied by our AI agents.`;

      const prResult = await this.createAgenticPullRequest({
        title: prTitle,
        body: prDescription,
        head: branchName,
        base: 'main',
        draft: false,
        analysisSessionId: application.sessionId,
        fixesSummary
      });

      if (prResult.success && prResult.pullRequest) {
        results.pullRequestCreated = true;
        results.pullRequestUrl = prResult.pullRequest.url;
        results.pullRequestNumber = prResult.pullRequest.number;
      }

      agentLogger.info('🎉 Agentic fix application workflow completed successfully', {
        sessionId: application.sessionId,
        branchName: results.branchName,
        fixesApplied: results.fixesApplied,
        pullRequestNumber: results.pullRequestNumber
      });

      metrics.incrementCounter('agentic_workflow_completed', MetricCategory.AGENT, {
        sessionId: application.sessionId,
        fixesApplied: results.fixesApplied.toString()
      });

      return {
        success: true,
        results,
        message: `Successfully applied ${results.fixesApplied} fixes and created PR #${results.pullRequestNumber}`
      };

    } catch (error) {
      agentLogger.error('❌ Agentic fix application workflow failed', {
        sessionId: application.sessionId,
        error: error instanceof Error ? error.message : 'Unknown error'
      });

      return {
        success: false,
        results: { fixesApplied: 0 },
        message: `Workflow failed: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Get workflow status and metrics
   */
  async getWorkflowStatus(): Promise<{
    initialized: boolean;
    capabilities: string[];
    stats: {
      branchesCreated: number;
      fixesApplied: number;
      pullRequestsCreated: number;
    };
  }> {
    const capabilities = this.isInitialized ? [
      'branch_creation',
      'file_modification',
      'commit_creation', 
      'pull_request_creation',
      'agentic_fix_application'
    ] : [];

    return {
      initialized: this.isInitialized,
      capabilities,
      stats: {
        branchesCreated: 0, // TODO: Track from metrics
        fixesApplied: 0,    // TODO: Track from metrics  
        pullRequestsCreated: 0 // TODO: Track from metrics
      }
    };
  }
}

// Factory function for creating GitHub MCP Service instances
export function createGitHubMCPService(config: GitHubMCPConfig): GitHubMCPService {
  return new GitHubMCPService(config);
}

// Utility functions for agentic operations
export function generateAgenticBranchName(sessionId: string, prefix = 'ai-agent-fixes'): string {
  const timestamp = new Date().toISOString().split('T')[0].replace(/-/g, '');
  const shortSessionId = sessionId.slice(-8);
  return `${prefix}-${timestamp}-${shortSessionId}`;
}

export function generateAgenticCommitMessage(fixes: Array<{ type: string; description: string }>): string {
  const fixTypes = fixes.reduce((acc, fix) => {
    acc[fix.type] = (acc[fix.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const summary = Object.entries(fixTypes)
    .map(([type, count]) => `${count} ${type}`)
    .join(', ');

  return `🤖 AI Agent: Applied automated fixes (${summary})

- Total fixes: ${fixes.length}
- Generated by GitHub AI Agent system
- Analysis-driven code improvements`;
}