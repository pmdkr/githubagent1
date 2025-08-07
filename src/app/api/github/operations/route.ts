import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { GitHubMCPService, createGitHubMCPService, AgenticFixApplication } from '@/agents/mcp/GitHubMCPService';
import { agentLogger } from '@/lib/logger';
import { metrics, MetricCategory } from '@/lib/metrics';

// GET: Get GitHub MCP service status and capabilities
export async function GET(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const owner = searchParams.get('owner');
    const repo = searchParams.get('repo');

    if (!owner || !repo) {
      return NextResponse.json(
        { error: 'Owner and repo parameters required' },
        { status: 400 }
      );
    }

    // Get GitHub token from environment
    const githubToken = process.env.GITHUB_TOKEN;
    if (!githubToken) {
      return NextResponse.json(
        { error: 'GitHub token not configured' },
        { status: 500 }
      );
    }

    // Create GitHub MCP service instance
    const mcpService = createGitHubMCPService({
      owner,
      repo,
      token: githubToken
    });

    // Initialize and get status
    const initResult = await mcpService.initialize();
    const status = await mcpService.getWorkflowStatus();

    const response = {
      initialized: initResult.success,
      message: initResult.message,
      capabilities: initResult.capabilities,
      repository: {
        owner,
        repo,
        fullName: `${owner}/${repo}`
      },
      status,
      agenticFeatures: {
        branchCreation: true,
        automaticFixApplication: true,
        pullRequestCreation: true,
        aiGeneratedDescriptions: true,
        autonomousWorkflows: true
      }
    };

    metrics.incrementCounter('github_mcp_status_checked', MetricCategory.AGENT, {
      owner,
      repo,
      userId: session.user.id
    });

    const responseTime = Date.now() - startTime;
    agentLogger.info('GitHub MCP service status retrieved', {
      owner,
      repo,
      initialized: initResult.success,
      responseTime
    });

    return NextResponse.json(response);

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    agentLogger.error('Failed to get GitHub MCP service status', {
      error: error instanceof Error ? error.message : 'Unknown error',
      responseTime
    });

    return NextResponse.json(
      { 
        error: 'Failed to get GitHub MCP service status',
        details: process.env.NODE_ENV === 'development' 
          ? (error instanceof Error ? error.message : 'Unknown error')
          : undefined
      },
      { status: 500 }
    );
  }
}

// POST: Execute agentic fix application workflow
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      operation,
      sessionId,
      repositoryUrl,
      owner,
      repo,
      fixes,
      options = {}
    } = body;

    if (!operation || !sessionId || !owner || !repo) {
      return NextResponse.json(
        { error: 'Missing required parameters: operation, sessionId, owner, repo' },
        { status: 400 }
      );
    }

    // Get GitHub token from environment
    const githubToken = process.env.GITHUB_TOKEN;
    if (!githubToken) {
      return NextResponse.json(
        { error: 'GitHub token not configured' },
        { status: 500 }
      );
    }

    // Create GitHub MCP service instance
    const mcpService = createGitHubMCPService({
      owner,
      repo,
      token: githubToken
    });

    // Initialize service
    const initResult = await mcpService.initialize();
    if (!initResult.success) {
      throw new Error(`Failed to initialize GitHub MCP service: ${initResult.message}`);
    }

    let result;

    switch (operation) {
      case 'apply_fixes':
        if (!fixes || !Array.isArray(fixes)) {
          return NextResponse.json(
            { error: 'Fixes array is required for apply_fixes operation' },
            { status: 400 }
          );
        }

        const fixApplication: AgenticFixApplication = {
          sessionId,
          repositoryUrl: repositoryUrl || `https://github.com/${owner}/${repo}`,
          owner,
          repo,
          fixes: fixes.map((fix: any) => ({
            id: fix.id || `fix-${Math.random().toString(36).substr(2, 9)}`,
            type: fix.type || 'code-quality',
            file: fix.file || fix.path,
            originalContent: fix.originalContent || '',
            fixedContent: fix.fixedContent || fix.content,
            description: fix.description || fix.message || 'AI-generated fix',
            severity: fix.severity || 'medium'
          })),
          branchName: options.branchName,
          commitMessage: options.commitMessage,
          prTitle: options.prTitle,
          prDescription: options.prDescription
        };

        agentLogger.info('🚀 Starting agentic fix application', {
          sessionId,
          repository: `${owner}/${repo}`,
          fixesCount: fixApplication.fixes.length,
          userId: session.user.id
        });

        result = await mcpService.executeAgenticFixWorkflow(fixApplication);
        break;

      case 'create_branch':
        const branchName = options.branchName || `ai-agent-fixes-${sessionId.slice(-8)}`;
        result = await mcpService.createAgenticBranch({
          branchName,
          fromBranch: options.fromBranch || 'main',
          description: options.description || `AI Agent fixes for session ${sessionId}`
        });
        break;

      case 'create_pull_request':
        if (!options.head || !options.title) {
          return NextResponse.json(
            { error: 'head and title are required for create_pull_request operation' },
            { status: 400 }
          );
        }

        result = await mcpService.createAgenticPullRequest({
          title: options.title,
          body: options.body || 'AI-generated pull request',
          head: options.head,
          base: options.base || 'main',
          draft: options.draft || false,
          analysisSessionId: sessionId,
          fixesSummary: options.fixesSummary || {
            totalFixes: 0,
            criticalFixes: 0,
            securityFixes: 0,
            codeQualityFixes: 0
          }
        });
        break;

      default:
        return NextResponse.json(
          { error: `Unknown operation: ${operation}` },
          { status: 400 }
        );
    }

    // Track successful operation
    metrics.incrementCounter('github_mcp_operation_success', MetricCategory.AGENT, {
      operation,
      owner,
      repo,
      sessionId,
      userId: session.user.id
    });

    const responseTime = Date.now() - startTime;
    
    agentLogger.info('GitHub MCP operation completed successfully', {
      operation,
      sessionId,
      repository: `${owner}/${repo}`,
      success: result.success,
      responseTime
    });

    return NextResponse.json({
      success: result.success,
      operation,
      sessionId,
      repository: {
        owner,
        repo,
        fullName: `${owner}/${repo}`
      },
      result,
      metadata: {
        agenticOperation: true,
        mcpEnabled: true,
        responseTime,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    metrics.incrementCounter('github_mcp_operation_error', MetricCategory.AGENT, {
      errorType: 'operation_failed'
    });

    agentLogger.error('GitHub MCP operation failed', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      responseTime
    });

    return NextResponse.json(
      { 
        error: 'GitHub MCP operation failed',
        message: 'Could not complete agentic GitHub operation',
        details: process.env.NODE_ENV === 'development' 
          ? (error instanceof Error ? error.message : 'Unknown error')
          : undefined
      },
      { status: 500 }
    );
  }
}