import { GitHubMCPService, createGitHubMCPService, AgenticFixApplication } from '@/agents/mcp/GitHubMCPService';
import { agentLogger } from '@/lib/logger';
import { metrics, MetricCategory } from '@/lib/metrics';

/**
 * GitHub MCP Tools Integration
 * 
 * This module provides MCP tool capabilities to our AI agents, enabling them
 * to perform agentic GitHub operations like creating branches, applying fixes,
 * and creating pull requests autonomously.
 */

export interface GitHubToolsConfig {
  owner: string;
  repo: string;
  token: string;
  sessionId: string;
  agentId?: string;
}

export interface AgentFixData {
  id: string;
  type: 'code-quality' | 'security' | 'test';
  file: string;
  originalContent: string;
  fixedContent: string; 
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  line?: number;
  suggestion?: string;
}

export interface GitHubOperationResult {
  success: boolean;
  operation: string;
  data?: any;
  message: string;
  metadata?: {
    agentId?: string;
    sessionId: string;
    timestamp: string;
    autonomous: boolean;
  };
}

/**
 * GitHub MCP Tools Mixin - Adds agentic GitHub capabilities to agents
 */
export class GitHubMCPTools {
  private mcpService: GitHubMCPService | null = null;
  private config: GitHubToolsConfig | null = null;

  /**
   * Initialize GitHub MCP tools for an agent
   */
  async initialize(config: GitHubToolsConfig): Promise<{
    success: boolean;
    message: string;
    tools: string[];
  }> {
    try {
      this.config = config;
      
      agentLogger.info('🔧 Initializing GitHub MCP tools for agent', {
        agentId: config.agentId,
        repository: `${config.owner}/${config.repo}`,
        sessionId: config.sessionId
      });

      // Create MCP service instance
      this.mcpService = createGitHubMCPService({
        owner: config.owner,
        repo: config.repo,
        token: config.token
      });

      // Initialize the service
      const initResult = await this.mcpService.initialize();
      
      if (!initResult.success) {
        throw new Error(`MCP service initialization failed: ${initResult.message}`);
      }

      const availableTools = [
        'create_agentic_branch',
        'apply_agentic_fixes',
        'create_agentic_pull_request',
        'execute_fix_workflow',
        'get_repository_info'
      ];

      agentLogger.info('✅ GitHub MCP tools initialized successfully', {
        agentId: config.agentId,
        repository: `${config.owner}/${config.repo}`,
        tools: availableTools.length
      });

      metrics.incrementCounter('github_mcp_tools_initialized', MetricCategory.AGENT, {
        agentId: config.agentId || 'unknown',
        repository: `${config.owner}/${config.repo}`
      });

      return {
        success: true,
        message: `GitHub MCP tools ready for ${config.owner}/${config.repo}`,
        tools: availableTools
      };

    } catch (error) {
      agentLogger.error('❌ Failed to initialize GitHub MCP tools', {
        agentId: config.agentId,
        error: error instanceof Error ? error.message : 'Unknown error'
      });

      return {
        success: false,
        message: `Failed to initialize: ${error instanceof Error ? error.message : 'Unknown error'}`,
        tools: []
      };
    }
  }

  /**
   * Tool: Create an agentic branch for fixes
   */
  async createAgenticBranch(params: {
    branchName?: string;
    fromBranch?: string;
    description?: string;
  }): Promise<GitHubOperationResult> {
    if (!this.mcpService || !this.config) {
      return {
        success: false,
        operation: 'create_agentic_branch',
        message: 'GitHub MCP tools not initialized'
      };
    }

    try {
      const branchName = params.branchName || `ai-agent-fixes-${this.config.sessionId.slice(-8)}`;
      
      agentLogger.info('🌿 Agent creating agentic branch', {
        agentId: this.config.agentId,
        branchName,
        sessionId: this.config.sessionId
      });

      const result = await this.mcpService.createAgenticBranch({
        branchName,
        fromBranch: params.fromBranch || 'main',
        description: params.description || `AI Agent fixes for session ${this.config.sessionId}`
      });

      return {
        success: result.success,
        operation: 'create_agentic_branch',
        data: {
          branch: result.branch,
          name: branchName
        },
        message: result.message,
        metadata: {
          agentId: this.config.agentId,
          sessionId: this.config.sessionId,
          timestamp: new Date().toISOString(),
          autonomous: true
        }
      };

    } catch (error) {
      return {
        success: false,
        operation: 'create_agentic_branch',
        message: `Failed to create branch: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Tool: Apply agentic fixes to repository
   */
  async applyAgenticFixes(params: {
    fixes: AgentFixData[];
    branch?: string;
    commitMessage?: string;
  }): Promise<GitHubOperationResult> {
    if (!this.mcpService || !this.config) {
      return {
        success: false,
        operation: 'apply_agentic_fixes',
        message: 'GitHub MCP tools not initialized'
      };
    }

    try {
      const branch = params.branch || `ai-agent-fixes-${this.config.sessionId.slice(-8)}`;
      
      agentLogger.info('🔧 Agent applying agentic fixes', {
        agentId: this.config.agentId,
        fixesCount: params.fixes.length,
        branch,
        sessionId: this.config.sessionId
      });

      const result = await this.mcpService.applyAgenticFixes({
        fixes: params.fixes.map(fix => ({
          filePath: fix.file,
          originalContent: fix.originalContent,
          fixedContent: fix.fixedContent,
          description: fix.description
        })),
        branch,
        commitMessage: params.commitMessage || `AI Agent: Applied ${params.fixes.length} automated fixes`
      });

      return {
        success: result.success,
        operation: 'apply_agentic_fixes',
        data: {
          filesModified: result.filesModified,
          fixes: params.fixes.length,
          branch
        },
        message: result.message,
        metadata: {
          agentId: this.config.agentId,
          sessionId: this.config.sessionId,
          timestamp: new Date().toISOString(),
          autonomous: true
        }
      };

    } catch (error) {
      return {
        success: false,
        operation: 'apply_agentic_fixes',
        message: `Failed to apply fixes: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Tool: Create an agentic pull request
   */
  async createAgenticPullRequest(params: {
    title?: string;
    body?: string;
    head: string;
    base?: string;
    draft?: boolean;
    fixes: AgentFixData[];
  }): Promise<GitHubOperationResult> {
    if (!this.mcpService || !this.config) {
      return {
        success: false,
        operation: 'create_agentic_pull_request',
        message: 'GitHub MCP tools not initialized'
      };
    }

    try {
      agentLogger.info('📝 Agent creating agentic pull request', {
        agentId: this.config.agentId,
        head: params.head,
        base: params.base || 'main',
        fixesCount: params.fixes.length,
        sessionId: this.config.sessionId
      });

      // Calculate fixes summary
      const fixesSummary = {
        totalFixes: params.fixes.length,
        criticalFixes: params.fixes.filter(f => f.severity === 'critical').length,
        securityFixes: params.fixes.filter(f => f.type === 'security').length,
        codeQualityFixes: params.fixes.filter(f => f.type === 'code-quality').length
      };

      const title = params.title || `🤖 AI Agent: Automated Code Quality & Security Fixes`;
      const body = params.body || `
This pull request contains automated fixes generated by our AI agent system.

## 📊 Fix Summary
- **Total Fixes**: ${fixesSummary.totalFixes}
- **Critical Issues**: ${fixesSummary.criticalFixes}
- **Security Issues**: ${fixesSummary.securityFixes}
- **Code Quality Issues**: ${fixesSummary.codeQualityFixes}

## 🤖 Agent Details
- **Agent ID**: ${this.config.agentId}
- **Session ID**: ${this.config.sessionId}
- **Generated**: ${new Date().toISOString()}

All fixes have been autonomously generated and applied by our AI agent system.`;

      const result = await this.mcpService.createAgenticPullRequest({
        title,
        body,
        head: params.head,
        base: params.base || 'main',
        draft: params.draft || false,
        analysisSessionId: this.config.sessionId,
        fixesSummary
      });

      return {
        success: result.success,
        operation: 'create_agentic_pull_request',
        data: {
          pullRequest: result.pullRequest,
          fixesSummary
        },
        message: result.message,
        metadata: {
          agentId: this.config.agentId,
          sessionId: this.config.sessionId,
          timestamp: new Date().toISOString(),
          autonomous: true
        }
      };

    } catch (error) {
      return {
        success: false,
        operation: 'create_agentic_pull_request',
        message: `Failed to create PR: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Tool: Execute complete agentic fix workflow
   * This is the main orchestration tool that agents can use
   */
  async executeFixWorkflow(params: {
    fixes: AgentFixData[];
    options?: {
      branchName?: string;
      commitMessage?: string;
      prTitle?: string;
      prDescription?: string;
      createPR?: boolean;
    };
  }): Promise<GitHubOperationResult> {
    if (!this.mcpService || !this.config) {
      return {
        success: false,
        operation: 'execute_fix_workflow',
        message: 'GitHub MCP tools not initialized'
      };
    }

    try {
      agentLogger.info('🚀 Agent executing complete fix workflow', {
        agentId: this.config.agentId,
        fixesCount: params.fixes.length,
        sessionId: this.config.sessionId
      });

      // Create agentic fix application
      const fixApplication: AgenticFixApplication = {
        sessionId: this.config.sessionId,
        repositoryUrl: `https://github.com/${this.config.owner}/${this.config.repo}`,
        owner: this.config.owner,
        repo: this.config.repo,
        fixes: params.fixes,
        branchName: params.options?.branchName,
        commitMessage: params.options?.commitMessage,
        prTitle: params.options?.prTitle,
        prDescription: params.options?.prDescription
      };

      // Execute the complete workflow
      const result = await this.mcpService.executeAgenticFixWorkflow(fixApplication);

      metrics.incrementCounter('agentic_workflow_executed', MetricCategory.AGENT, {
        agentId: this.config.agentId || 'unknown',
        sessionId: this.config.sessionId,
        fixesCount: params.fixes.length.toString(),
        success: result.success.toString()
      });

      return {
        success: result.success,
        operation: 'execute_fix_workflow',
        data: {
          workflow: result.results,
          fixes: params.fixes.length
        },
        message: result.message,
        metadata: {
          agentId: this.config.agentId,
          sessionId: this.config.sessionId,
          timestamp: new Date().toISOString(),
          autonomous: true
        }
      };

    } catch (error) {
      return {
        success: false,
        operation: 'execute_fix_workflow',
        message: `Workflow failed: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Tool: Get repository information
   */
  async getRepositoryInfo(): Promise<GitHubOperationResult> {
    if (!this.mcpService || !this.config) {
      return {
        success: false,
        operation: 'get_repository_info',
        message: 'GitHub MCP tools not initialized'
      };
    }

    try {
      const repoInfo = await this.mcpService.getRepositoryInfo();
      
      return {
        success: true,
        operation: 'get_repository_info',
        data: {
          repository: repoInfo,
          owner: this.config.owner,
          repo: this.config.repo
        },
        message: 'Repository information retrieved successfully',
        metadata: {
          agentId: this.config.agentId,
          sessionId: this.config.sessionId,
          timestamp: new Date().toISOString(),
          autonomous: true
        }
      };

    } catch (error) {
      return {
        success: false,
        operation: 'get_repository_info',
        message: `Failed to get repository info: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Get available tools and their status
   */
  getAvailableTools(): {
    initialized: boolean;
    tools: Array<{
      name: string;
      description: string;
      autonomous: boolean;
    }>;
  } {
    const tools = [
      {
        name: 'create_agentic_branch',
        description: 'Create a new branch for AI-generated fixes',
        autonomous: true
      },
      {
        name: 'apply_agentic_fixes',
        description: 'Apply AI-generated fixes to repository files',
        autonomous: true
      },
      {
        name: 'create_agentic_pull_request',
        description: 'Create a pull request with AI-generated fixes and descriptions',
        autonomous: true
      },
      {
        name: 'execute_fix_workflow',
        description: 'Execute complete autonomous fix application workflow',
        autonomous: true
      },
      {
        name: 'get_repository_info',
        description: 'Get repository information and metadata',
        autonomous: true
      }
    ];

    return {
      initialized: this.mcpService !== null && this.config !== null,
      tools
    };
  }

  /**
   * Check if tools are ready for agentic operations
   */
  isReady(): boolean {
    return this.mcpService !== null && this.config !== null;
  }
}

// Factory function for creating GitHub MCP tools instances
export function createGitHubMCPTools(): GitHubMCPTools {
  return new GitHubMCPTools();
}

// Utility functions for agent integration
export function transformAnalysisResultsToFixes(analysisResults: any): AgentFixData[] {
  const fixes: AgentFixData[] = [];

  // Transform code quality issues
  if (analysisResults.codeQuality?.issues) {
    analysisResults.codeQuality.issues.forEach((issue: any) => {
      if (issue.suggestion) {
        fixes.push({
          id: issue.id || `fix-${Math.random().toString(36).substr(2, 9)}`,
          type: 'code-quality',
          file: issue.file,
          originalContent: '', // Would need to be populated from repository
          fixedContent: issue.suggestion,
          description: issue.message || 'Code quality improvement',
          severity: issue.severity || 'medium',
          line: issue.line,
          suggestion: issue.suggestion
        });
      }
    });
  }

  // Transform security vulnerabilities
  if (analysisResults.securityScan?.vulnerabilities) {
    analysisResults.securityScan.vulnerabilities.forEach((vuln: any) => {
      if (vuln.recommendation) {
        fixes.push({
          id: vuln.id || `fix-${Math.random().toString(36).substr(2, 9)}`,
          type: 'security',
          file: vuln.file,
          originalContent: '', // Would need to be populated from repository
          fixedContent: vuln.recommendation,
          description: vuln.description || 'Security vulnerability fix',
          severity: vuln.severity || 'high',
          suggestion: vuln.recommendation
        });
      }
    });
  }

  return fixes;
}