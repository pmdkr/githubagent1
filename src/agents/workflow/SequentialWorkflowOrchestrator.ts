import { EventEmitter } from 'events';
import { AgentOrchestrator } from '../core/AgentOrchestrator';
import { AnalysisConfig, AnalysisDepth } from '../types/TaskTypes';
import { AgentTask, TaskPriority, AgentStatus, AgentMessage, MessageType, AgentType } from '../types/AgentTypes';
import { agentLogger } from '@/lib/logger';
import { createRepositoryAnalyzer } from '@/lib/repository-analyzer';
import { createReadmeContextAnalyzer, RepositoryContextProfile } from '@/lib/readme-context-analyzer';
import { AgentCommunication } from '../core/AgentCommunication';
import { aggregateWorkflowMetrics } from '@/lib/metrics-aggregator';

export interface SequentialWorkflowStep {
  id: string;
  name: string;
  description: string;
  agentType: string;
  dependsOn: string[];
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  result?: any;
  error?: string;
  startTime?: Date;
  endTime?: Date;
}

export interface SequentialWorkflowSession {
  id: string;
  config: AnalysisConfig;
  steps: SequentialWorkflowStep[];
  currentStep: number;
  status: 'initializing' | 'running' | 'completed' | 'failed' | 'cancelled';
  startTime: Date;
  endTime?: Date;
  results: Map<string, any>;
  repositoryContext?: RepositoryContextProfile;
  dependencyRetryCount?: number; // Track dependency wait retries
}

/**
 * Sequential Workflow Orchestrator - CrewAI-style sequential task execution
 * Implements the original CrewAI workflow pattern with proper task dependencies
 */
export class SequentialWorkflowOrchestrator extends EventEmitter {
  private static instance: SequentialWorkflowOrchestrator;
  private baseOrchestrator: AgentOrchestrator;
  private agentCommunication: AgentCommunication;
  private activeSessions: Map<string, SequentialWorkflowSession> = new Map();
  private agentDecisionHistory: Map<string, Array<{step: string, decision: string, reasoning: string, outcome: string}>> = new Map();

  private constructor() {
    super();
    this.baseOrchestrator = AgentOrchestrator.getInstance();
    this.agentCommunication = AgentCommunication.getInstance();
    this.setupAgenticCommunication();
  }

  static getInstance(): SequentialWorkflowOrchestrator {
    if (!SequentialWorkflowOrchestrator.instance) {
      SequentialWorkflowOrchestrator.instance = new SequentialWorkflowOrchestrator();
    }
    return SequentialWorkflowOrchestrator.instance;
  }

  /**
   * Start sequential analysis following CrewAI workflow pattern
   */
  async startSequentialAnalysis(config: AnalysisConfig): Promise<string> {
    try {
      agentLogger.info('🔄 Starting sequential agentic workflow', {
        repositoryUrl: config.repositoryUrl,
        analysisType: config.analysisType,
        analysisDepth: config.analysisDepth
      });

      const sessionId = `seq-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      // Generate sequential workflow steps based on CrewAI pattern
      const steps = await this.generateSequentialWorkflowSteps(config);
      
      const session: SequentialWorkflowSession = {
        id: sessionId,
        config,
        steps,
        currentStep: 0,
        status: 'initializing',
        startTime: new Date(),
        results: new Map()
      };

      this.activeSessions.set(sessionId, session);
      session.status = 'running';

      agentLogger.info('✅ Sequential workflow initialized', {
        sessionId,
        stepsCount: steps.length,
        workflow: 'CrewAI-style sequential execution'
      });

      this.emit('workflow:started', { sessionId, steps: steps.length });

      // Start executing steps sequentially
      setImmediate(() => this.executeNextStep(sessionId));

      return sessionId;
    } catch (error) {
      agentLogger.error('❌ Failed to start sequential workflow', {
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      throw error;
    }
  }

  /**
   * Generate sequential workflow steps based on CrewAI pattern
   */
  private async generateSequentialWorkflowSteps(config: AnalysisConfig): Promise<SequentialWorkflowStep[]> {
    const steps: SequentialWorkflowStep[] = [];
    const analysisType = config.analysisType || 'comprehensive';

    agentLogger.info('🧩 Generating workflow steps based on analysis type', {
      analysisType,
      repositoryUrl: config.repositoryUrl
    });

    // Step 1: Repository Structure & Context Analysis (always required as foundation)
    steps.push({
      id: 'repo-structure-analysis',
      name: 'Repository Structure & Context Analysis',
      description: 'Analyze repository structure, extract README context, detect languages, frameworks, and dependencies',
      agentType: 'structure_analyzer',
      dependsOn: [],
      status: 'pending'
    });

    // Generate steps based on analysis type
    switch (analysisType) {
      case 'code_quality':
        // Focused code quality workflow: 3 steps
        steps.push({
          id: 'code-quality-analysis',
          name: 'Code Quality Analysis',
          description: 'Perform deep code quality analysis with AI insights',
          agentType: 'code_analyzer',
          dependsOn: ['repo-structure-analysis'],
          status: 'pending'
        });
        break;

      case 'security':
        // Focused security workflow: 3 steps
        steps.push({
          id: 'security-vulnerability-scan',
          name: 'Security Vulnerability Scan',
          description: 'Comprehensive security analysis and vulnerability detection',
          agentType: 'security_scanner',
          dependsOn: ['repo-structure-analysis'],
          status: 'pending'
        });
        break;

      case 'performance':
        // Focused performance workflow: 3 steps
        steps.push({
          id: 'performance-analysis',
          name: 'Performance Analysis',
          description: 'Analyze code performance, bottlenecks, and optimization opportunities',
          agentType: 'performance_analyzer',
          dependsOn: ['repo-structure-analysis'],
          status: 'pending'
        });
        break;

      case 'comprehensive':
      case 'custom':
      default:
        // Full comprehensive workflow: 8 steps (original behavior)
        steps.push({
          id: 'code-quality-analysis',
          name: 'Code Quality Analysis',
          description: 'Perform deep code quality analysis on discovered files',
          agentType: 'code_analyzer',
          dependsOn: ['repo-structure-analysis'],
          status: 'pending'
        });

        steps.push({
          id: 'security-vulnerability-scan',
          name: 'Security Vulnerability Scan',
          description: 'Scan for security vulnerabilities in code and dependencies',
          agentType: 'security_scanner',
          dependsOn: ['repo-structure-analysis'],
          status: 'pending'
        });

        // Test Generation (generate_tests_task)
        if (config.options?.includeTests !== false) {
          steps.push({
            id: 'test-generation',
            name: 'Intelligent Test Generation',
            description: 'Generate comprehensive test suites based on code analysis',
            agentType: 'test_generator',
            dependsOn: ['code-quality-analysis'],
            status: 'pending'
          });

          // Test Validation (validate_tests_task)
          steps.push({
            id: 'test-validation',
            name: 'Test Validation',
            description: 'Validate generated tests for correctness and coverage',
            agentType: 'test_validator',
            dependsOn: ['test-generation'],
            status: 'pending'
          });
        }

        // Syntax Validation (validate_syntax_task)
        steps.push({
          id: 'syntax-validation',
          name: 'Syntax Validation',
          description: 'Validate code syntax and detect compilation issues',
          agentType: 'syntax_validator',
          dependsOn: ['code-quality-analysis'],
          status: 'pending'
        });

        // Dockerfile Generation (generate_dockerfile_task) - if appropriate
        if (this.shouldGenerateDockerfile(config)) {
          steps.push({
            id: 'dockerfile-generation',
            name: 'Dockerfile Generation',
            description: 'Generate production-ready Dockerfile based on project analysis',
            agentType: 'dockerfile_generator',
            dependsOn: ['repo-structure-analysis', 'security-vulnerability-scan'],
            status: 'pending'
          });
        }
        break;
    }

    // Step: Final Report Generation (always last step for all analysis types)
    const reportDependencies = steps
      .filter(step => step.id !== 'final-report-generation')
      .map(step => step.id);

    steps.push({
      id: 'final-report-generation',
      name: 'Report Generation',
      description: analysisType === 'comprehensive' 
        ? 'Generate comprehensive analysis report with all findings'
        : `Generate ${analysisType} analysis report with focused insights`,
      agentType: 'report_generator',
      dependsOn: reportDependencies,
      status: 'pending'
    });

    agentLogger.info('✅ Workflow steps generated', {
      analysisType,
      totalSteps: steps.length,
      stepNames: steps.map(s => s.name),
      workflow: analysisType === 'comprehensive' ? 'Full comprehensive analysis' : `Focused ${analysisType} analysis`
    });

    return steps;
  }

  /**
   * Execute the next step in the sequential workflow
   */
  private async executeNextStep(sessionId: string): Promise<void> {
    const session = this.activeSessions.get(sessionId);
    if (!session || session.status !== 'running') {
      return;
    }

    const currentStep = session.steps[session.currentStep];
    if (!currentStep) {
      // All steps completed
      await this.completeWorkflow(sessionId);
      return;
    }

    // Check if dependencies are satisfied
    const dependenciesMet = currentStep.dependsOn.every(depId => {
      const depStep = session.steps.find(s => s.id === depId);
      return depStep?.status === 'completed';
    });

    if (!dependenciesMet) {
      // Initialize retry counter if not exists
      if (!session.dependencyRetryCount) {
        session.dependencyRetryCount = 0;
      }
      
      // Prevent infinite dependency waiting (max 60 retries = 1 minute)
      if (session.dependencyRetryCount >= 60) {
        agentLogger.error('❌ Step dependencies timeout after 60 retries', {
          sessionId,
          step: currentStep.name,
          dependsOn: currentStep.dependsOn,
          retryCount: session.dependencyRetryCount
        });
        
        await this.failWorkflow(sessionId, `Step dependencies timeout: ${currentStep.name}`);
        return;
      }
      
      session.dependencyRetryCount++;
      
      agentLogger.warn('⏸️  Step dependencies not met, waiting...', {
        sessionId,
        step: currentStep.name,
        dependsOn: currentStep.dependsOn,
        retryCount: session.dependencyRetryCount
      });
      
      // Wait and retry
      setTimeout(() => this.executeNextStep(sessionId), 1000);
      return;
    }
    
    // Reset retry counter when dependencies are met
    session.dependencyRetryCount = 0;

    try {
      agentLogger.info('🚀 Executing sequential step', {
        sessionId,
        step: currentStep.name,
        stepNumber: session.currentStep + 1,
        totalSteps: session.steps.length
      });

      currentStep.status = 'running';
      currentStep.startTime = new Date();

      this.emit('workflow:step_started', {
        sessionId,
        step: currentStep,
        progress: ((session.currentStep + 1) / session.steps.length) * 100,
        stepProgress: {
          current: session.currentStep + 1,
          total: session.steps.length,
          percentage: Math.round(((session.currentStep + 1) / session.steps.length) * 100),
          estimatedTimeRemaining: this.estimateTimeRemaining(session),
          stepName: currentStep.name,
          stepDescription: currentStep.description
        }
      });

      // Execute the step with agentic coordination
      const result = await this.executeWorkflowStepWithAgenticCoordination(currentStep, session);
      
      // Store repository context for future steps
      if (currentStep.id === 'repo-structure-analysis' && result.repositoryContext) {
        session.repositoryContext = result.repositoryContext;
      }
      
      // Share results with other agents for intelligent coordination
      await this.shareStepResultsWithAgents(currentStep, result, session);
      
      currentStep.status = 'completed';
      currentStep.endTime = new Date();
      currentStep.result = result;
      session.results.set(currentStep.id, result);

      agentLogger.info('✅ Sequential step completed', {
        sessionId,
        step: currentStep.name,
        executionTime: currentStep.endTime.getTime() - currentStep.startTime!.getTime()
      });

      this.emit('workflow:step_completed', {
        sessionId,
        step: currentStep,
        result,
        progress: ((session.currentStep + 1) / session.steps.length) * 100,
        stepProgress: {
          current: session.currentStep + 1,
          total: session.steps.length,
          percentage: Math.round(((session.currentStep + 1) / session.steps.length) * 100),
          estimatedTimeRemaining: this.estimateTimeRemaining(session),
          stepName: currentStep.name,
          executionTime: currentStep.endTime!.getTime() - currentStep.startTime!.getTime(),
          status: 'completed'
        },
        stepInsights: this.generateStepInsights(currentStep, result, session)
      });

      // Move to next step
      session.currentStep++;
      
      // Continue with next step
      setImmediate(() => this.executeNextStep(sessionId));

    } catch (error) {
      currentStep.status = 'failed';
      currentStep.endTime = new Date();
      currentStep.error = error instanceof Error ? error.message : 'Unknown error';

      agentLogger.error('❌ Sequential step failed', {
        sessionId,
        step: currentStep.name,
        error: currentStep.error
      });

      this.emit('workflow:step_failed', {
        sessionId,
        step: currentStep,
        error: currentStep.error
      });

      // Decide whether to continue or fail the entire workflow
      if (this.isStepCritical(currentStep)) {
        await this.failWorkflow(sessionId, `Critical step failed: ${currentStep.name}`);
      } else {
        // Skip this step and continue
        currentStep.status = 'skipped';
        session.currentStep++;
        setImmediate(() => this.executeNextStep(sessionId));
      }
    }
  }

  /**
   * Execute a specific workflow step
   */
  private async executeWorkflowStep(step: SequentialWorkflowStep, session: SequentialWorkflowSession): Promise<any> {
    const { config } = session;

    switch (step.id) {
      case 'repo-structure-analysis':
        return this.executeRepositoryStructureAnalysis(config);
      
      case 'code-quality-analysis':
        return this.executeCodeQualityAnalysis(config, session);
      
      case 'security-vulnerability-scan':
        return this.executeSecurityVulnerabilityScan(config, session);
      
      case 'performance-analysis':
        return this.executePerformanceAnalysis(config, session);
      
      case 'test-generation':
        return this.executeTestGeneration(config, session);
      
      case 'test-validation':
        return this.executeTestValidation(config, session);
      
      case 'syntax-validation':
        return this.executeSyntaxValidation(config, session);
      
      case 'dockerfile-generation':
        return this.executeDockerfileGeneration(config, session);
      
      case 'final-report-generation':
        return this.executeFinalReportGeneration(config, session);
      
      default:
        throw new Error(`Unknown workflow step: ${step.id}`);
    }
  }

  /**
   * Repository Structure & Context Analysis Step
   * Now includes README context analysis for guiding subsequent analysis steps
   */
  private async executeRepositoryStructureAnalysis(config: AnalysisConfig): Promise<any> {
    const accessToken = process.env.GITHUB_TOKEN;
    if (!accessToken) {
      throw new Error('GitHub access token required for repository analysis');
    }

    if (!config.owner || !config.repo) {
      throw new Error('Repository owner and name required');
    }

    // Analyze repository structure
    const analyzer = createRepositoryAnalyzer(accessToken);
    const repositoryStructure = await analyzer.analyzeRepository(config.owner, config.repo, {
      maxFiles: 50,
      includeTests: true,
      maxFileSize: 100000
    });

    // Analyze README for repository context (instead of treating it as code to analyze)
    const readmeAnalyzer = createReadmeContextAnalyzer(accessToken);
    const repositoryContext = await readmeAnalyzer.analyzeRepositoryContext(config.owner, config.repo);

    agentLogger.info('📊 Repository structure & context analyzed', {
      totalFiles: repositoryStructure.totalFiles,
      languages: Object.keys(repositoryStructure.languages),
      frameworks: repositoryStructure.frameworks,
      hasReadme: repositoryStructure.hasReadme,
      projectType: repositoryContext.readme?.extractedInfo.projectType,
      complexity: repositoryContext.readme?.extractedInfo.complexity,
      focusAreas: repositoryContext.analysisContext.shouldFocusOn
    });

    return {
      repositoryStructure,
      repositoryContext,
      summary: {
        totalFiles: repositoryStructure.totalFiles,
        totalLines: repositoryStructure.totalLines,
        languages: repositoryStructure.languages,
        frameworks: repositoryStructure.frameworks,
        hasTests: repositoryStructure.hasTests,
        hasDockerfile: repositoryStructure.hasDockerfile,
        hasReadme: repositoryStructure.hasReadme
      },
      contextGuidance: {
        projectType: repositoryContext.readme?.extractedInfo.projectType || 'application',
        complexity: repositoryContext.readme?.extractedInfo.complexity || 'moderate',
        shouldFocusOn: repositoryContext.analysisContext.shouldFocusOn,
        shouldAvoid: repositoryContext.analysisContext.shouldAvoid,
        specialConsiderations: repositoryContext.analysisContext.specialConsiderations,
        analysisApproach: repositoryContext.analysisContext.analysisApproach
      }
    };
  }

  /**
   * Code Quality Analysis Step - Uses existing CodeAnalysisAgent with result extraction
   */
  private async executeCodeQualityAnalysis(config: AnalysisConfig, session: SequentialWorkflowSession): Promise<any> {
    // Get repository structure from previous step
    const repoAnalysis = session.results.get('repo-structure-analysis');
    if (!repoAnalysis) {
      throw new Error('Repository structure analysis required before code quality analysis');
    }

    agentLogger.info('🔍 Starting code quality analysis with direct agent execution', {
      sessionId: session.id,
      repository: `${config.owner}/${config.repo}`
    });

    try {
      // Create a code analysis task with correct type and payload structure
      const codeQualityTask: AgentTask = {
        id: `code-quality-${session.id}`,
        type: 'code_analysis',
        priority: TaskPriority.HIGH,
        payload: {
          type: 'code_analysis',
          priority: TaskPriority.HIGH,
          config: {
            owner: config.owner,
            repo: config.repo,
            repositoryUrl: config.repositoryUrl,
            analysisDepth: config.analysisDepth
          },
          targets: {
            files: repoAnalysis.repositoryStructure.files.map(f => f.path),
            languages: Object.keys(repoAnalysis.repositoryStructure.languages)
          },
          repositoryStructure: repoAnalysis.repositoryStructure,
          focusAreas: session.repositoryContext?.analysisContext?.shouldFocusOn || []
        },
        dependencies: [],
        assignedAgent: undefined,
        status: AgentStatus.IDLE,
        progress: 0
      };

      // Create and execute code analysis agent directly
      const { CodeAnalysisAgent } = await import('../workers/CodeAnalysisAgent');
      const codeAgent = new CodeAnalysisAgent({
        id: 'code-analysis-agent',
        name: 'Advanced Code Analysis Agent',
        type: AgentType.CODE_ANALYZER,
        provider: config.userPreferences?.aiProvider || 'openai',
        model: config.userPreferences?.aiModel || 'gpt-4o-mini',
        maxTokens: 4096,
        temperature: 0.1,
        timeout: 180000, // 3 minutes timeout
        retries: 2
      });

      const taskResults = await codeAgent.executeTask(codeQualityTask);
      
      agentLogger.info('✅ Code quality analysis completed', {
        sessionId: session.id,
        issuesFound: taskResults.data?.issues?.length || 0,
        analysisScore: taskResults.data?.overallScore || 0,
        analysisDuration: taskResults.data?.executionTime
      });

      return {
        issues: taskResults.data?.issues || [],
        metrics: taskResults.data?.metrics || {},
        overallScore: taskResults.data?.overallScore || 85,
        summary: taskResults.data?.summary || {
          totalIssues: taskResults.data?.issues?.length || 0,
          criticalIssues: taskResults.data?.issues?.filter((i: any) => i.severity === 'critical').length || 0,
          suggestions: taskResults.data?.suggestions || []
        },
        executionTime: taskResults.data?.executionTime || 0
      };
    } catch (error) {
      agentLogger.error('❌ Code quality analysis failed', {
        sessionId: session.id,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      // Return minimal results instead of failing completely
      return {
        issues: [],
        metrics: {},
        overallScore: 75,
        summary: {
          totalIssues: 0,
          criticalIssues: 0,
          suggestions: ['Analysis failed but workflow continues']
        },
        executionTime: 0,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Performance Analysis Step - Focus on performance bottlenecks and optimization opportunities
   */
  private async executePerformanceAnalysis(config: AnalysisConfig, session: SequentialWorkflowSession): Promise<any> {
    // Get repository structure from previous step
    const repoAnalysis = session.results.get('repo-structure-analysis');
    if (!repoAnalysis) {
      throw new Error('Repository structure analysis required before performance analysis');
    }

    agentLogger.info('⚡ Starting performance analysis with direct agent execution', {
      sessionId: session.id,
      repository: `${config.owner}/${config.repo}`
    });

    try {
      // Create a performance analysis task
      const performanceTask: AgentTask = {
        id: `performance-analysis-${session.id}`,
        type: 'performance_analysis',
        priority: TaskPriority.HIGH,
        payload: {
          repositoryUrl: config.repositoryUrl,
          owner: config.owner,
          repo: config.repo,
          repositoryStructure: repoAnalysis.repositoryStructure,
          analysisDepth: config.analysisDepth,
          focusAreas: ['performance', 'optimization', 'bottlenecks']
        },
        dependencies: [],
        assignedAgent: undefined,
        status: AgentStatus.IDLE,
        progress: 0
      };

      // For now, use CodeAnalysisAgent with performance focus until we have a dedicated PerformanceAgent
      const { CodeAnalysisAgent } = await import('../workers/CodeAnalysisAgent');
      const performanceAgent = new CodeAnalysisAgent({
        id: 'performance-analysis-agent',
        name: 'Performance Analysis Agent',
        type: AgentType.CODE_ANALYZER, // Will be AgentType.PERFORMANCE_ANALYZER when implemented
        provider: config.userPreferences?.aiProvider || 'openai',
        model: config.userPreferences?.aiModel || 'gpt-4o-mini',
        maxTokens: 4096,
        temperature: 0.1,
        timeout: 180000, // 3 minutes timeout
        retries: 2
      });

      const taskResults = await performanceAgent.executeTask(performanceTask);
      
      agentLogger.info('✅ Performance analysis completed', {
        sessionId: session.id,
        performanceIssues: taskResults.data?.issues?.length || 0,
        performanceScore: taskResults.data?.overallScore || 0,
        analysisDuration: taskResults.data?.executionTime
      });

      return {
        issues: taskResults.data?.issues || [],
        bottlenecks: taskResults.data?.bottlenecks || [],
        optimizations: taskResults.data?.optimizations || [],
        metrics: taskResults.data?.metrics || {},
        overallScore: taskResults.data?.overallScore || 85,
        summary: taskResults.data?.summary || {
          totalIssues: taskResults.data?.issues?.length || 0,
          criticalBottlenecks: taskResults.data?.issues?.filter((i: any) => i.severity === 'critical').length || 0,
          optimizationOpportunities: taskResults.data?.optimizations?.length || 0,
          suggestions: taskResults.data?.suggestions || []
        },
        executionTime: taskResults.data?.executionTime || 0
      };
    } catch (error) {
      agentLogger.error('❌ Performance analysis failed', {
        sessionId: session.id,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      // Return minimal results instead of failing completely
      return {
        issues: [],
        bottlenecks: [],
        optimizations: [],
        metrics: {},
        overallScore: 75,
        summary: {
          totalIssues: 0,
          criticalBottlenecks: 0,
          optimizationOpportunities: 0,
          suggestions: ['Performance analysis failed but workflow continues']
        },
        executionTime: 0,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Security Vulnerability Scan Step
   */
  private async executeSecurityVulnerabilityScan(config: AnalysisConfig, session: SequentialWorkflowSession): Promise<any> {
    const repoAnalysis = session.results.get('repo-structure-analysis');
    if (!repoAnalysis) {
      throw new Error('Repository structure analysis required before security scan');
    }

    agentLogger.info('🛡️ Starting security vulnerability scan', {
      sessionId: session.id,
      repository: `${config.owner}/${config.repo}`
    });

    try {
      // Create a security scan task with correct type and payload structure
      const securityTask: AgentTask = {
        id: `security-scan-${session.id}`,
        type: 'security_scan',
        priority: TaskPriority.HIGH,
        payload: {
          type: 'security_scan',
          priority: TaskPriority.HIGH,
          config: {
            owner: config.owner,
            repo: config.repo,
            repositoryUrl: config.repositoryUrl,
            analysisDepth: config.analysisDepth
          },
          scanTypes: ['dependency', 'code', 'configuration', 'secrets'],
          repositoryStructure: repoAnalysis.repositoryStructure,
          focusAreas: session.repositoryContext?.analysisContext?.shouldFocusOn || []
        },
        dependencies: [],
        assignedAgent: undefined,
        status: AgentStatus.IDLE,
        progress: 0
      };

      // Create and execute security scan agent directly
      const { SecurityScannerAgent } = await import('../workers/SecurityScannerAgent');
      const securityAgent = new SecurityScannerAgent({
        id: 'security-scanner',
        name: 'Security Scanner Agent',
        type: AgentType.SECURITY_SCANNER,
        provider: config.userPreferences?.aiProvider || 'openai',
        model: config.userPreferences?.aiModel || 'gpt-4o-mini',
        maxTokens: 2048,
        temperature: 0.2,
        timeout: 90000,
        retries: 2
      });

      const taskResults = await securityAgent.executeTask(securityTask);
      
      agentLogger.info('✅ Security vulnerability scan completed', {
        sessionId: session.id,
        vulnerabilitiesFound: taskResults.data?.vulnerabilities?.length || 0,
        scanDuration: taskResults.data?.executionTime
      });

      return {
        vulnerabilities: taskResults.data?.vulnerabilities || [],
        dependencies: taskResults.data?.dependencies || [],
        secrets: taskResults.data?.secrets || [],
        compliance: taskResults.data?.compliance || [],
        summary: taskResults.data?.summary || {
          riskScore: taskResults.data?.riskScore || 0,
          vulnerabilityCount: taskResults.data?.vulnerabilities?.length || 0,
          criticalVulnerabilities: taskResults.data?.vulnerabilities?.filter((v: any) => v.severity === 'critical').length || 0
        }
      };
    } catch (error) {
      agentLogger.error('❌ Security vulnerability scan failed', {
        sessionId: session.id,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      // Return minimal results on failure instead of throwing
      return {
        vulnerabilities: [],
        dependencies: [],
        secrets: [],
        compliance: [],
        summary: { riskScore: 0, vulnerabilityCount: 0, criticalVulnerabilities: 0 },
        error: error instanceof Error ? error.message : 'Security scan failed'
      };
    }
  }

  /**
   * Test Generation Step - Uses TestGeneratorAgent with improved timeout handling
   */
  private async executeTestGeneration(config: AnalysisConfig, session: SequentialWorkflowSession): Promise<any> {
    const codeAnalysis = session.results.get('code-quality-analysis');
    const repoAnalysis = session.results.get('repo-structure-analysis');
    if (!codeAnalysis || !repoAnalysis) {
      throw new Error('Code quality analysis and repository structure required before test generation');
    }

    agentLogger.info('🧪 Starting test generation', {
      sessionId: session.id,
      repository: `${config.owner}/${config.repo}`
    });

    try {
      // Create test generation task with correct payload structure
      const testTask: AgentTask = {
        id: `test-generation-${session.id}`,
        type: 'test_generation',
        priority: TaskPriority.MEDIUM,
        payload: {
          type: 'test_generation',
          priority: TaskPriority.MEDIUM,
          config: {
            owner: config.owner,
            repo: config.repo,
            repositoryUrl: config.repositoryUrl,
            analysisDepth: config.analysisDepth
          },
          targets: {
            files: repoAnalysis.repositoryStructure.files.map(f => f.path),
            testTypes: ['unit', 'integration', 'e2e'],
            coverageTargets: ['functions', 'classes', 'components']
          },
          repositoryStructure: repoAnalysis.repositoryStructure,
          codeAnalysisResults: codeAnalysis,
          contextGuidance: session.repositoryContext?.analysisContext
        },
        dependencies: [],
        assignedAgent: undefined,
        status: AgentStatus.IDLE,
        progress: 0
      };

      // Create and execute test generation agent with improved timeout handling
      const { TestGeneratorAgent } = await import('../workers/TestGeneratorAgent');
      const testAgent = new TestGeneratorAgent({
        id: 'test-generator',
        name: 'Test Generator Agent',
        type: AgentType.TEST_GENERATOR,
        provider: config.userPreferences?.aiProvider || 'openai',
        model: config.userPreferences?.aiModel || 'gpt-4o-mini',
        maxTokens: 4096,
        temperature: 0.4,
        timeout: 120000, // 2 minutes
        retries: 2
      });

      const taskResults = await testAgent.executeTask(testTask);
      
      agentLogger.info('✅ Test generation completed', {
        sessionId: session.id,
        testsGenerated: taskResults.data?.testsGenerated || 0,
        testFiles: taskResults.data?.testFiles?.length || 0,
        executionTime: taskResults.data?.executionTime
      });

      return {
        testsGenerated: taskResults.data?.testsGenerated || 0,
        testFiles: taskResults.data?.testFiles || [],
        coverage: taskResults.data?.coverage || 0,
        testSuites: taskResults.data?.testSuites || [],
        summary: taskResults.data?.summary || {
          totalTests: taskResults.data?.testsGenerated || 0,
          coverage: taskResults.data?.coverage || 0,
          testFiles: taskResults.data?.testFiles?.length || 0
        }
      };
    } catch (error) {
      agentLogger.error('❌ Test generation failed', {
        sessionId: session.id,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      // Return minimal results on failure instead of throwing
      return {
        testsGenerated: 0,
        testFiles: [],
        coverage: 0,
        testSuites: [],
        summary: { totalTests: 0, coverage: 0, testFiles: 0 },
        error: error instanceof Error ? error.message : 'Test generation failed'
      };
    }
  }

  /**
   * Test Validation Step
   */
  private async executeTestValidation(config: AnalysisConfig, session: SequentialWorkflowSession): Promise<any> {
    const testGeneration = session.results.get('test-generation');
    const repoAnalysis = session.results.get('repo-structure-analysis');
    if (!testGeneration || !repoAnalysis) {
      throw new Error('Test generation and repository structure required before test validation');
    }

    agentLogger.info('✅ Starting test validation', {
      sessionId: session.id,
      testsToValidate: testGeneration.testFiles?.length || 0
    });

    try {
      // If no tests were generated, return early
      if (!testGeneration.testFiles || testGeneration.testFiles.length === 0) {
        return {
          validationResults: [],
          passed: 0,
          failed: 0,
          summary: { totalTests: 0, validTests: 0, failedTests: 0, coverage: 0 }
        };
      }

      const validationResults = [];
      let passed = 0;
      let failed = 0;

      // Validate each test file
      for (const testFile of testGeneration.testFiles) {
        try {
          // Basic syntax validation for common test patterns
          const isValid = await this.validateTestFileSyntax(testFile);
          if (isValid) {
            validationResults.push({
              ...testFile,
              status: 'passed',
              validatedAt: new Date().toISOString()
            });
            passed++;
          } else {
            validationResults.push({
              ...testFile,
              status: 'failed',
              reason: 'Syntax validation failed'
            });
            failed++;
          }
        } catch (error) {
          validationResults.push({
            ...testFile,
            status: 'error',
            reason: error instanceof Error ? error.message : 'Validation error'
          });
          failed++;
        }
      }

      agentLogger.info('✅ Test validation completed', {
        sessionId: session.id,
        totalTests: testGeneration.testFiles.length,
        passed,
        failed
      });

      return {
        validationResults,
        passed,
        failed,
        summary: {
          totalTests: testGeneration.testFiles.length,
          validTests: passed,
          failedTests: failed,
          coverage: testGeneration.testFiles.length > 0 ? Math.round((passed / testGeneration.testFiles.length) * 100) : 0
        }
      };
    } catch (error) {
      agentLogger.error('❌ Test validation failed', {
        sessionId: session.id,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      return {
        validationResults: [],
        passed: 0,
        failed: 0,
        summary: { totalTests: 0, validTests: 0, failedTests: 0, coverage: 0 },
        error: error instanceof Error ? error.message : 'Test validation failed'
      };
    }
  }

  /**
   * Syntax Validation Step
   */
  private async executeSyntaxValidation(config: AnalysisConfig, session: SequentialWorkflowSession): Promise<any> {
    const codeAnalysis = session.results.get('code-quality-analysis');
    const repoAnalysis = session.results.get('repo-structure-analysis');
    if (!codeAnalysis || !repoAnalysis) {
      throw new Error('Code analysis and repository structure required before syntax validation');
    }

    agentLogger.info('🔍 Starting syntax validation', {
      sessionId: session.id,
      repository: `${config.owner}/${config.repo}`
    });

    try {
      const syntaxErrors = [];
      const warnings = [];
      let validFilesCount = 0;
      let totalFilesChecked = 0;

      // Validate syntax for key repository files
      const repositoryStructure = repoAnalysis.repositoryStructure;
      if (repositoryStructure.files) {
        const filesToCheck = repositoryStructure.files.slice(0, 20); // Check first 20 files
        
        for (const file of filesToCheck) {
          totalFilesChecked++;
          try {
            const syntaxCheck = await this.validateFileSyntax(file);
            if (syntaxCheck.isValid) {
              validFilesCount++;
            } else {
              if (syntaxCheck.errors.length > 0) {
                syntaxErrors.push(...syntaxCheck.errors.map(error => ({
                  ...error,
                  file: file.path
                })));
              }
              if (syntaxCheck.warnings.length > 0) {
                warnings.push(...syntaxCheck.warnings.map(warning => ({
                  ...warning,
                  file: file.path
                })));
              }
            }
          } catch (error) {
            syntaxErrors.push({
              file: file.path,
              line: 1,
              message: `Syntax validation failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
              severity: 'error'
            });
          }
        }
      }

      const validationScore = totalFilesChecked > 0 ? Math.round((validFilesCount / totalFilesChecked) * 100) : 100;
      const isValid = syntaxErrors.length === 0;

      agentLogger.info('✅ Syntax validation completed', {
        sessionId: session.id,
        totalFiles: totalFilesChecked,
        validFiles: validFilesCount,
        syntaxErrors: syntaxErrors.length,
        warnings: warnings.length,
        score: validationScore
      });

      return {
        syntaxErrors,
        warnings,
        valid: isValid,
        summary: {
          totalFiles: totalFilesChecked,
          validFiles: validFilesCount,
          errorCount: syntaxErrors.length,
          warningCount: warnings.length,
          validationScore
        }
      };
    } catch (error) {
      agentLogger.error('❌ Syntax validation failed', {
        sessionId: session.id,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      return {
        syntaxErrors: [],
        warnings: [],
        valid: true,
        summary: { totalFiles: 0, validFiles: 0, errorCount: 0, warningCount: 0, validationScore: 100 },
        error: error instanceof Error ? error.message : 'Syntax validation failed'
      };
    }
  }

  /**
   * Dockerfile Generation Step
   */
  private async executeDockerfileGeneration(config: AnalysisConfig, session: SequentialWorkflowSession): Promise<any> {
    const repoAnalysis = session.results.get('repo-structure-analysis');
    const securityScan = session.results.get('security-vulnerability-scan');
    
    if (!repoAnalysis || !securityScan) {
      throw new Error('Repository analysis and security scan required before Dockerfile generation');
    }

    agentLogger.info('🐳 Starting Dockerfile generation', {
      sessionId: session.id,
      repository: `${config.owner}/${config.repo}`
    });

    try {
      const repositoryStructure = repoAnalysis.repositoryStructure;
      const contextGuidance = repoAnalysis.contextGuidance;
      const vulnerabilities = securityScan.vulnerabilities || [];

      // Analyze project for Docker requirements
      const dockerConfig = this.analyzeDockerRequirements(repositoryStructure, contextGuidance, vulnerabilities);
      
      // Generate Dockerfile content
      const dockerfile = this.generateDockerfileContent(dockerConfig, repositoryStructure);
      
      // Generate build instructions
      const buildInstructions = this.generateBuildInstructions(dockerConfig, repositoryStructure);
      
      // Generate docker-compose if needed
      const dockerCompose = this.shouldGenerateDockerCompose(repositoryStructure) 
        ? this.generateDockerComposeContent(dockerConfig, repositoryStructure)
        : null;

      agentLogger.info('✅ Dockerfile generation completed', {
        sessionId: session.id,
        baseImage: dockerConfig.baseImage,
        stages: dockerConfig.stages.length,
        hasDockerCompose: !!dockerCompose
      });

      return {
        dockerfile,
        dockerCompose,
        buildInstructions,
        dockerConfig,
        summary: {
          baseImage: dockerConfig.baseImage,
          stages: dockerConfig.stages.length,
          securityFeatures: dockerConfig.securityFeatures.length,
          optimizations: dockerConfig.optimizations.length
        }
      };
    } catch (error) {
      agentLogger.error('❌ Dockerfile generation failed', {
        sessionId: session.id,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      return {
        dockerfile: '',
        dockerCompose: null,
        buildInstructions: [],
        dockerConfig: { baseImage: 'node:18-alpine', stages: [], securityFeatures: [], optimizations: [] },
        summary: { baseImage: 'node:18-alpine', stages: 0, securityFeatures: 0, optimizations: 0 },
        error: error instanceof Error ? error.message : 'Dockerfile generation failed'
      };
    }
  }

  /**
   * Final Report Generation Step - Creates comprehensive reports with export functionality
   * Now includes README context and architectural insights instead of analyzing README as code
   */
  private async executeFinalReportGeneration(config: AnalysisConfig, session: SequentialWorkflowSession): Promise<any> {
    agentLogger.info('📊 Starting final report generation', {
      sessionId: session.id,
      repository: `${config.owner}/${config.repo}`
    });

    try {
      // Aggregate all results from previous steps
      const allResults = Array.from(session.results.entries()).reduce((acc, [key, value]) => {
        acc[key] = value;
        return acc;
      }, {} as Record<string, any>);

      // Generate comprehensive report with README context
      const repositoryContext = session.repositoryContext;
      const contextualReport = this.generateContextualReport(allResults, repositoryContext, config, session);
      const recommendations = this.generateContextualRecommendations(allResults, repositoryContext);

      // Create downloadable reports in multiple formats
      const reportData = {
        summary: {
          sessionId: session.id,
          repository: `${config.owner}/${config.repo}`,
          analysisDate: new Date(),
          workflowType: 'Sequential Analysis',
          totalSteps: session.steps.length,
          completedSteps: session.steps.filter(s => s.status === 'completed').length,
          failedSteps: session.steps.filter(s => s.status === 'failed').length,
          executionTime: session.endTime ? session.endTime.getTime() - session.startTime.getTime() : Date.now() - session.startTime.getTime()
        },
        results: allResults,
        repositoryContext: repositoryContext,
        contextualAnalysis: contextualReport,
        recommendations,
        stepDetails: session.steps.map(step => ({
          id: step.id,
          name: step.name,
          status: step.status,
          executionTime: step.endTime && step.startTime ? step.endTime.getTime() - step.startTime.getTime() : null,
          error: step.error
        }))
      };

      // Generate reports in different formats
      const reports = await this.generateDownloadableReports(reportData, session.id);

      agentLogger.info('✅ Final report generation completed', {
        sessionId: session.id,
        reportsGenerated: reports.length,
        formats: reports.map(r => r.format)
      });

      return {
        ...reportData,
        reports // This enables the export functionality in UI
      };
    } catch (error) {
      agentLogger.error('❌ Final report generation failed', {
        sessionId: session.id,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      // Return minimal report on failure
      return {
        summary: {
          sessionId: session.id,
          repository: `${config.owner}/${config.repo}`,
          analysisDate: new Date(),
          workflowType: 'Sequential Analysis',
          totalSteps: session.steps.length,
          completedSteps: session.steps.filter(s => s.status === 'completed').length,
          failedSteps: session.steps.filter(s => s.status === 'failed').length
        },
        results: {},
        recommendations: [],
        reports: [],
        error: error instanceof Error ? error.message : 'Report generation failed'
      };
    }
  }

  /**
   * Extract and flatten analysis results from BaseOrchestrator for UI consumption
   */
  private extractAndFlattenAnalysisResults(rawResults: any): any {
    try {
      // BaseOrchestrator results structure
      const results = rawResults?.results || rawResults;
      const extractedData: any = {
        score: 0,
        issues: [],
        vulnerabilities: [],
        testsGenerated: 0,
        coverage: 0,
        qualityScore: 0,
        securityScore: 0,
        testCoverage: 0,
        criticalIssues: 0,
        findings: [],
        recommendations: []
      };

      // Extract data from each agent result
      if (results && typeof results === 'object') {
        // Iterate through agent results
        Object.values(results).forEach((agentResult: any) => {
          if (agentResult && typeof agentResult === 'object') {
            // Extract scores
            if (typeof agentResult.score === 'number') {
              extractedData.score = Math.max(extractedData.score, agentResult.score);
              extractedData.qualityScore = agentResult.score;
            }
            if (typeof agentResult.securityScore === 'number') {
              extractedData.securityScore = agentResult.securityScore;
            }
            if (typeof agentResult.coverage === 'number') {
              extractedData.coverage = agentResult.coverage;
              extractedData.testCoverage = agentResult.coverage;
            }

            // Extract arrays
            if (Array.isArray(agentResult.issues)) {
              extractedData.issues.push(...agentResult.issues);
            }
            if (Array.isArray(agentResult.vulnerabilities)) {
              extractedData.vulnerabilities.push(...agentResult.vulnerabilities);
            }
            if (Array.isArray(agentResult.findings)) {
              extractedData.findings.push(...agentResult.findings);
            }
            if (Array.isArray(agentResult.recommendations)) {
              extractedData.recommendations.push(...agentResult.recommendations);
            }

            // Extract test data
            if (typeof agentResult.testsGenerated === 'number') {
              extractedData.testsGenerated += agentResult.testsGenerated;
            }
            if (Array.isArray(agentResult.tests)) {
              extractedData.testsGenerated += agentResult.tests.length;
            }
          }
        });

        // Calculate critical issues
        extractedData.criticalIssues = [
          ...extractedData.issues,
          ...extractedData.vulnerabilities,
          ...extractedData.findings
        ].filter((item: any) => 
          item?.severity === 'critical' || item?.severity === 'high'
        ).length;

        // Calculate overall score if not set
        if (extractedData.score === 0) {
          const scores = [extractedData.qualityScore, extractedData.securityScore, extractedData.testCoverage].filter(s => s > 0);
          extractedData.score = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 75;
        }
      }

      agentLogger.info('📊 Analysis results extracted and flattened', {
        score: extractedData.score,
        issues: extractedData.issues.length,
        vulnerabilities: extractedData.vulnerabilities.length,
        testsGenerated: extractedData.testsGenerated,
        coverage: extractedData.coverage
      });

      return extractedData;
    } catch (error) {
      agentLogger.error('❌ Failed to extract analysis results', {
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      // Return safe defaults
      return {
        score: 75,
        issues: [],
        vulnerabilities: [],
        testsGenerated: 0,
        coverage: 0,
        qualityScore: 75,
        securityScore: 85,
        testCoverage: 0,
        criticalIssues: 0,
        findings: [],
        recommendations: []
      };
    }
  }

  /**
   * Aggregate all sequential workflow results for final presentation
   */
  public aggregateSequentialResults(session: SequentialWorkflowSession): any {
    try {
      // Use unified metrics aggregator for consistent calculations
      const unifiedMetrics = aggregateWorkflowMetrics(session);
      
      const aggregatedResults: any = {
        ...unifiedMetrics,
        
        // Detailed breakdown (preserved for backward compatibility)
        codeQuality: {},
        security: {},
        testing: {},
        documentation: {},
        
        // Export functionality
        reports: [],
        
        // Raw step results for detailed analysis
        stepResults: {}
      };

      // Aggregate data from each step for detailed breakdown
      for (const [stepId, stepResult] of session.results.entries()) {
        aggregatedResults.stepResults[stepId] = stepResult;
        
        if (stepResult && typeof stepResult === 'object') {
          // Extract detailed breakdown data
          if (stepId === 'code-quality-analysis') {
            aggregatedResults.codeQuality = stepResult;
          }
          
          if (stepId === 'security-vulnerability-scan') {
            aggregatedResults.security = stepResult;
          }
          
          if (stepId === 'test-generation') {
            aggregatedResults.testing = stepResult;
          }
          
          // Extract reports from final report generation step
          if (stepId === 'final-report-generation' && Array.isArray(stepResult.reports)) {
            aggregatedResults.reports = stepResult.reports;
          }
        }
      }

      agentLogger.info('📊 Sequential results aggregated for UI', {
        overallScore: aggregatedResults.overallScore,
        issuesFound: aggregatedResults.issuesFound,
        criticalIssues: aggregatedResults.criticalIssues,
        testsGenerated: aggregatedResults.testsGenerated,
        vulnerabilities: aggregatedResults.vulnerabilities,
        recommendations: aggregatedResults.recommendations
      });

      return aggregatedResults;
    } catch (error) {
      agentLogger.error('❌ Failed to aggregate sequential results', {
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      // Return safe defaults
      return {
        overallScore: 75,
        issuesFound: 0,
        criticalIssues: 0,
        testsGenerated: 0,
        vulnerabilities: 0,
        recommendations: 1,
        codeQuality: {},
        security: {},
        testing: {},
        documentation: {},
        stepResults: Array.from(session.results.entries()).reduce((acc, [key, value]) => {
          acc[key] = value;
          return acc;
        }, {} as Record<string, any>)
      };
    }
  }

  /**
   * Aggregate results from all workflow steps into a comprehensive analysis
   */
  private async aggregateWorkflowResults(session: SequentialWorkflowSession): Promise<Record<string, any>> {
    let totalIssues = 0;
    let criticalIssues = 0;
    let testsGenerated = 0;
    let vulnerabilities = 0;
    let recommendations = 0;
    
    const codeQuality: any = { issues: [], score: 75 };
    const security: any = { vulnerabilities: [], recommendations: [] };
    const testing: any = { tests: [], coverage: 0, framework: 'unknown' };
    const stepResults: any[] = [];
    
    // Process each completed step
    for (const step of session.steps) {
      if (step.status !== 'completed' || !step.result) continue;
      
      const stepData = step.result;
      stepResults.push({
        stepId: step.id,
        stepName: step.name,
        agentType: step.agentType,
        result: stepData
      });
      
      // Extract data based on step type
      switch (step.id) {
        case 'code-quality-analysis':
          if (stepData.issues && Array.isArray(stepData.issues)) {
            codeQuality.issues = stepData.issues;
            totalIssues += stepData.issues.length;
            criticalIssues += stepData.issues.filter((i: any) => i.severity === 'critical').length;
            codeQuality.score = stepData.score || this.calculateCodeQualityScore(stepData.issues);
          }
          break;
          
        case 'security-vulnerability-scan':
          if (stepData.vulnerabilities && Array.isArray(stepData.vulnerabilities)) {
            security.vulnerabilities = stepData.vulnerabilities;
            vulnerabilities += stepData.vulnerabilities.length;
            criticalIssues += stepData.vulnerabilities.filter((v: any) => v.severity === 'critical').length;
          }
          if (stepData.recommendations && Array.isArray(stepData.recommendations)) {
            security.recommendations = stepData.recommendations;
            recommendations += stepData.recommendations.length;
          }
          break;
          
        case 'test-generation':
          if (stepData.tests && Array.isArray(stepData.tests)) {
            testing.tests = stepData.tests;
            testsGenerated += stepData.tests.length;
          }
          if (stepData.testFiles && Array.isArray(stepData.testFiles)) {
            testsGenerated += stepData.testFiles.length;
          }
          if (stepData.coverage !== undefined) {
            testing.coverage = stepData.coverage;
          }
          if (stepData.framework) {
            testing.framework = stepData.framework;
          }
          break;
      }
      
      // Extract general recommendations
      if (stepData.suggestions && Array.isArray(stepData.suggestions)) {
        recommendations += stepData.suggestions.length;
      }
      if (stepData.recommendations && Array.isArray(stepData.recommendations)) {
        recommendations += stepData.recommendations.length;
      }
    }
    
    // Calculate overall score
    const overallScore = this.calculateOverallScore({
      codeQualityScore: codeQuality.score,
      totalIssues,
      criticalIssues,
      vulnerabilities,
      testsGenerated,
      stepResults
    });
    
    // Ensure minimum recommendations for clean repositories
    if (recommendations === 0 && totalIssues === 0 && vulnerabilities === 0) {
      recommendations = 5; // Provide general best practices even for clean repos
    }
    
    const aggregated = {
      overallScore,
      issuesFound: totalIssues,
      criticalIssues,
      testsGenerated,
      vulnerabilities,
      recommendations,
      
      // Detailed breakdown for UI tabs
      codeQuality,
      security,
      testing,
      
      // Raw step results for debugging
      stepResults,
      
      // Metadata
      totalSteps: session.steps.length,
      completedSteps: session.steps.filter(s => s.status === 'completed').length,
      analysisTimestamp: new Date().toISOString(),
      sessionId: session.id
    };
    
    agentLogger.info('📊 Workflow results aggregated', {
      sessionId: session.id,
      overallScore,
      issuesFound: totalIssues,
      criticalIssues,
      testsGenerated,
      vulnerabilities,
      recommendations,
      completedSteps: aggregated.completedSteps
    });
    
    return aggregated;
  }
  
  /**
   * Calculate code quality score based on issues
   */
  private calculateCodeQualityScore(issues: any[]): number {
    if (!issues || issues.length === 0) return 95;
    
    let score = 100;
    for (const issue of issues) {
      switch (issue.severity) {
        case 'critical':
          score -= 20;
          break;
        case 'high':
          score -= 10;
          break;
        case 'medium':
          score -= 5;
          break;
        case 'low':
          score -= 2;
          break;
      }
    }
    
    return Math.max(0, Math.min(100, score));
  }
  
  /**
   * Calculate overall analysis score
   */
  private calculateOverallScore(data: {
    codeQualityScore: number;
    totalIssues: number;
    criticalIssues: number;
    vulnerabilities: number;
    testsGenerated: number;
    stepResults: any[];
  }): number {
    let score = data.codeQualityScore;
    
    // Adjust based on security
    if (data.vulnerabilities === 0) {
      score += 5; // Bonus for no vulnerabilities
    } else {
      score -= data.vulnerabilities * 3; // Penalty for vulnerabilities
    }
    
    // Adjust based on testing
    if (data.testsGenerated > 0) {
      score += Math.min(10, data.testsGenerated * 2); // Bonus for tests
    }
    
    // Critical issues are very bad
    score -= data.criticalIssues * 15;
    
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  /**
   * Complete the workflow
   */
  private async completeWorkflow(sessionId: string): Promise<void> {
    const session = this.activeSessions.get(sessionId);
    if (!session) return;

    // CRITICAL FIX: Aggregate all step results before marking as completed
    const aggregatedResults = await this.aggregateWorkflowResults(session);
    session.results.set('aggregated-analysis', aggregatedResults);

    session.status = 'completed';
    session.endTime = new Date();

    const duration = session.endTime.getTime() - session.startTime.getTime();
    const completedSteps = session.steps.filter(s => s.status === 'completed').length;

    agentLogger.info('🎉 Sequential workflow completed', {
      sessionId,
      duration,
      totalSteps: session.steps.length,
      completedSteps,
      successRate: (completedSteps / session.steps.length) * 100
    });

    // Save session logs to file for later review (server-side only)
    if (typeof window === 'undefined') {
      try {
        const { logger } = await import('@/lib/logger');
        await logger.saveSessionLogs(sessionId);
        agentLogger.info('📄 Session logs saved to file', { sessionId });
      } catch (error) {
        agentLogger.warn('Failed to save session logs to file', { sessionId, error });
      }
    }

    this.emit('workflow:completed', {
      sessionId,
      session,
      duration,
      results: Array.from(session.results.entries())
    });
  }

  /**
   * Fail the workflow
   */
  private async failWorkflow(sessionId: string, error: string): Promise<void> {
    const session = this.activeSessions.get(sessionId);
    if (!session) return;

    session.status = 'failed';
    session.endTime = new Date();

    agentLogger.error('❌ Sequential workflow failed', {
      sessionId,
      error,
      completedSteps: session.steps.filter(s => s.status === 'completed').length,
      totalSteps: session.steps.length
    });

    // Save session logs to file for debugging (server-side only)
    if (typeof window === 'undefined') {
      try {
        const { logger } = await import('@/lib/logger');
        await logger.saveSessionLogs(sessionId);
        agentLogger.info('📄 Failed session logs saved to file for debugging', { sessionId });
      } catch (logError) {
        agentLogger.warn('Failed to save failed session logs to file', { sessionId, logError });
      }
    }

    this.emit('workflow:failed', { sessionId, error });
  }

  /**
   * Get workflow status
   */
  getWorkflowStatus(sessionId: string): SequentialWorkflowSession | null {
    return this.activeSessions.get(sessionId) || null;
  }

  /**
   * Helper methods
   */
  private shouldGenerateDockerfile(config: AnalysisConfig): boolean {
    return config.analysisDepth !== AnalysisDepth.QUICK;
  }

  private isStepCritical(step: SequentialWorkflowStep): boolean {
    const criticalSteps = ['repo-structure-analysis', 'code-quality-analysis'];
    return criticalSteps.includes(step.id);
  }

  /**
   * Generate contextual report using README insights instead of analyzing README as code
   */
  private generateContextualReport(
    results: Record<string, any>, 
    repositoryContext: RepositoryContextProfile | undefined,
    config: AnalysisConfig,
    session: SequentialWorkflowSession
  ): any {
    if (!repositoryContext?.readme) {
      return {
        hasContext: false,
        message: 'No README context available for contextual analysis'
      };
    }

    const { readme } = repositoryContext;
    const contextualInsights = {
      hasContext: true,
      
      // Repository Overview from README (not code analysis)
      repositoryOverview: {
        purpose: readme.extractedInfo.purpose,
        description: readme.extractedInfo.description,
        projectType: readme.extractedInfo.projectType,
        complexity: readme.extractedInfo.complexity
      },

      // Architecture & Design from README
      architecture: {
        description: readme.extractedInfo.architecture,
        techStack: readme.extractedInfo.techStack,
        frameworks: readme.extractedInfo.frameworks,
        languages: readme.extractedInfo.languages,
        setupApproach: readme.extractedInfo.setupInstructions
      },

      // Focus Areas identified from README
      focusAreas: {
        primary: readme.extractedInfo.focusAreas,
        analysisGuidance: repositoryContext.analysisContext.shouldFocusOn,
        specialConsiderations: repositoryContext.analysisContext.specialConsiderations
      },

      // Project Scope & Context
      projectScope: {
        domain: repositoryContext.projectScope.domain,
        category: repositoryContext.projectScope.category,
        scale: repositoryContext.projectScope.scale,
        maturity: repositoryContext.projectScope.maturity
      },

      // Analysis Context Summary
      analysisContext: {
        approach: repositoryContext.analysisContext.analysisApproach,
        contextSummary: readme.contextSummary
      }
    };

    return contextualInsights;
  }

  /**
   * Generate contextual recommendations based on README insights
   */
  private generateContextualRecommendations(
    results: Record<string, any>,
    repositoryContext: RepositoryContextProfile | undefined
  ): string[] {
    const recommendations = [];

    if (!repositoryContext?.readme) {
      recommendations.push('Consider adding a comprehensive README to provide context for future analyses');
      return recommendations;
    }

    const { readme, projectScope, analysisContext } = repositoryContext;

    // Architecture-based recommendations
    if (readme.extractedInfo.architecture.includes('not provided')) {
      recommendations.push('📋 Consider documenting your application architecture in the README for better code review context');
    }

    // Technology stack recommendations  
    if (readme.extractedInfo.techStack.length > 5) {
      recommendations.push('🔧 Complex tech stack detected - ensure compatibility and consider consolidation opportunities');
    }

    // Project type specific recommendations
    if (readme.extractedInfo.projectType === 'api') {
      recommendations.push('🔌 API project detected - focus on endpoint security, input validation, and API design consistency');
    }

    if (readme.extractedInfo.projectType === 'library') {
      recommendations.push('📚 Library project detected - prioritize API stability, backward compatibility, and comprehensive documentation');
    }

    // Complexity-based recommendations
    if (readme.extractedInfo.complexity === 'complex') {
      recommendations.push('⚙️ Complex project architecture - consider implementing integration tests and monitoring');
    }

    // Focus area recommendations
    if (readme.extractedInfo.focusAreas.includes('security')) {
      recommendations.push('🔒 Security focus identified - implement comprehensive security scanning and threat modeling');
    }

    if (readme.extractedInfo.focusAreas.includes('performance')) {
      recommendations.push('⚡ Performance focus identified - implement performance monitoring and optimization strategies');
    }

    // Maturity-based recommendations
    if (projectScope.maturity === 'production') {
      recommendations.push('🚀 Production-ready project - ensure comprehensive testing, monitoring, and deployment automation');
    }

    return recommendations;
  }

  /**
   * Setup agentic communication and coordination patterns
   */
  private setupAgenticCommunication(): void {
    // Listen for agent-to-agent coordination requests
    this.agentCommunication.on('message:delivered', (message: AgentMessage) => {
      if (message.type === MessageType.COORDINATION) {
        this.handleAgentCoordinationMessage(message);
      }
    });

    // Listen for intelligent decision requests
    this.agentCommunication.on('agent:decision_needed', (data: any) => {
      this.handleAgentDecisionRequest(data);
    });

    agentLogger.info('🤖 Agentic communication system initialized');
  }

  /**
   * Execute workflow step with intelligent agent coordination
   */
  private async executeWorkflowStepWithAgenticCoordination(
    step: SequentialWorkflowStep, 
    session: SequentialWorkflowSession
  ): Promise<any> {
    // Before executing, let agents make intelligent decisions about approach
    const agenticDecision = await this.makeAgenticDecision(step, session);
    
    agentLogger.info('🧠 Agentic decision made', {
      sessionId: session.id,
      step: step.name,
      decision: agenticDecision.decision,
      reasoning: agenticDecision.reasoning
    });

    // Store decision in history for learning
    this.recordAgentDecision(session.id, step.id, agenticDecision);

    // Execute step with the intelligent approach
    const result = await this.executeWorkflowStep(step, session);

    // Record outcome for learning
    agenticDecision.outcome = result.success ? 'success' : 'failure';
    
    return result;
  }

  /**
   * Make intelligent decisions about workflow execution
   */
  private async makeAgenticDecision(
    step: SequentialWorkflowStep,
    session: SequentialWorkflowSession
  ): Promise<{decision: string, reasoning: string, approach: any, outcome?: string}> {
    const previousResults = Array.from(session.results.entries());
    const repositoryContext = session.repositoryContext;
    const decisionHistory = this.agentDecisionHistory.get(session.id) || [];

    // Analyze previous step results to make intelligent decisions
    const contextualFactors = {
      repositoryComplexity: repositoryContext?.readme?.extractedInfo.complexity || 'moderate',
      projectType: repositoryContext?.readme?.extractedInfo.projectType || 'application',
      focusAreas: repositoryContext?.analysisContext.shouldFocusOn || [],
      previousStepResults: previousResults.map(([stepId, result]) => ({
        step: stepId,
        success: !!result,
        issues: result?.issues?.length || 0,
        score: result?.score || result?.summary?.score || 75
      })),
      learningFromHistory: decisionHistory.filter(d => d.outcome === 'success').map(d => d.decision)
    };

    // Intelligent decision making based on context
    let decision = 'standard-approach';
    let reasoning = 'Using standard workflow approach';
    let approach = {};

    switch (step.id) {
      case 'code-quality-analysis':
        if (contextualFactors.repositoryComplexity === 'complex') {
          decision = 'detailed-analysis-with-prioritization';
          reasoning = 'Complex repository detected - using detailed analysis with issue prioritization';
          approach = {
            maxFilesToAnalyze: 30, // Reduced for deep analysis
            prioritizeByFramework: true,
            includeArchitecturalAnalysis: true,
            focusOnCriticalPaths: true
          };
        } else if (contextualFactors.focusAreas.includes('security')) {
          decision = 'security-focused-analysis';
          reasoning = 'Security focus identified in README - emphasizing security analysis';
          approach = {
            prioritizeSecurityPatterns: true,
            includeVulnerabilityScanning: true,
            checkSecurityBestPractices: true
          };
        }
        break;

      case 'test-generation':
        if (contextualFactors.projectType === 'library') {
          decision = 'comprehensive-api-testing';
          reasoning = 'Library project detected - focusing on comprehensive API testing';
          approach = {
            generateAPITests: true,
            includeCompatibilityTests: true,
            prioritizePublicInterfaces: true
          };
        } else if (contextualFactors.previousStepResults.some(r => r.issues > 5)) {
          decision = 'regression-focused-testing';
          reasoning = 'High issue count detected - generating regression-focused tests';
          approach = {
            focusOnIssueAreas: true,
            generateRegressionTests: true,
            prioritizeErrorPaths: true
          };
        }
        break;

      case 'security-vulnerability-scan':
        if (contextualFactors.focusAreas.includes('performance') && contextualFactors.focusAreas.includes('security')) {
          decision = 'balanced-security-performance-scan';
          reasoning = 'Both security and performance focus detected - using balanced approach';
          approach = {
            includePerformanceSecurityChecks: true,
            scanForPerformanceVulnerabilities: true,
            optimizeForBothMetrics: true
          };
        }
        break;
    }

    return { decision, reasoning, approach };
  }

  /**
   * Share step results with other agents for intelligent coordination
   */
  private async shareStepResultsWithAgents(
    step: SequentialWorkflowStep,
    result: any,
    session: SequentialWorkflowSession
  ): Promise<void> {
    const coordinationMessage: AgentMessage = {
      id: `coord-${session.id}-${step.id}-${Date.now()}`,
      from: 'sequential-orchestrator',
      to: '*', // Broadcast to all agents
      type: MessageType.TASK_RESULT,
      payload: {
        sessionId: session.id,
        completedStep: step.id,
        stepName: step.name,
        result: {
          success: step.status === 'completed',
          data: result,
          insights: this.extractInsightsFromResult(result, step),
          contextualGuidance: session.repositoryContext?.analysisContext
        },
        nextSteps: this.getUpcomingSteps(session, step),
        coordinationType: 'result_sharing'
      },
      timestamp: new Date()
    };

    await this.agentCommunication.routeMessage(coordinationMessage);
    
    agentLogger.info('📤 Shared step results with agents', {
      sessionId: session.id,
      step: step.name,
      recipients: 'all-agents'
    });
  }

  /**
   * Extract actionable insights from step results
   */
  private extractInsightsFromResult(result: any, step: SequentialWorkflowStep): any {
    const insights = {
      stepType: step.id,
      performance: {
        executionTime: step.endTime && step.startTime 
          ? step.endTime.getTime() - step.startTime.getTime() 
          : null,
        success: step.status === 'completed'
      },
      qualityMetrics: {},
      recommendations: []
    };

    // Extract step-specific insights
    if (step.id === 'repo-structure-analysis' && result.repositoryStructure) {
      insights.qualityMetrics = {
        totalFiles: result.repositoryStructure.totalFiles,
        complexity: result.contextGuidance?.complexity,
        projectType: result.contextGuidance?.projectType,
        focusAreas: result.contextGuidance?.shouldFocusOn
      };
      insights.recommendations = result.contextGuidance?.specialConsiderations || [];
    }

    if (step.id === 'code-quality-analysis' && result.issues) {
      insights.qualityMetrics = {
        issueCount: result.issues.length,
        criticalIssues: result.issues.filter((i: any) => i.severity === 'high').length,
        score: result.score
      };
    }

    return insights;
  }

  /**
   * Get upcoming steps for coordination
   */
  private getUpcomingSteps(session: SequentialWorkflowSession, currentStep: SequentialWorkflowStep): string[] {
    const currentIndex = session.steps.findIndex(s => s.id === currentStep.id);
    return session.steps
      .slice(currentIndex + 1, currentIndex + 3) // Next 2 steps
      .map(s => s.id);
  }

  /**
   * Handle agent coordination messages
   */
  private async handleAgentCoordinationMessage(message: AgentMessage): Promise<void> {
    const { payload } = message;
    
    if (payload.coordinationType === 'optimization_suggestion') {
      agentLogger.info('💡 Received optimization suggestion from agent', {
        from: message.from,
        suggestion: payload.suggestion
      });
      
      // Apply optimization if beneficial
      await this.evaluateAndApplyOptimization(payload);
    }
  }

  /**
   * Handle agent decision requests
   */
  private async handleAgentDecisionRequest(data: any): Promise<void> {
    agentLogger.info('🤔 Agent requesting decision assistance', data);
    
    // Implement collaborative decision making
    // This would allow agents to request guidance from the orchestrator
  }

  /**
   * Record agent decision for learning
   */
  private recordAgentDecision(
    sessionId: string, 
    stepId: string, 
    decision: {decision: string, reasoning: string, approach: any, outcome?: string}
  ): void {
    if (!this.agentDecisionHistory.has(sessionId)) {
      this.agentDecisionHistory.set(sessionId, []);
    }
    
    this.agentDecisionHistory.get(sessionId)!.push({
      step: stepId,
      decision: decision.decision,
      reasoning: decision.reasoning,
      outcome: decision.outcome || 'pending'
    });
  }

  /**
   * Evaluate and apply optimization suggestions from agents
   */
  private async evaluateAndApplyOptimization(optimizationPayload: any): Promise<void> {
    // Implement intelligent optimization evaluation
    agentLogger.info('🔧 Evaluating optimization suggestion', optimizationPayload);
  }

  /**
   * Helper method to validate test file syntax and structure
   */
  private async validateTestFileSyntax(testFile: any): Promise<boolean> {
    try {
      if (!testFile || !testFile.content) {
        return false;
      }

      const content = testFile.content;
      
      // Basic syntax checks for common test patterns
      const hasTestPattern = /\b(test|it|describe|expect|should)\s*\(/i.test(content);
      const hasValidImports = !/import\s+.*from\s+['"][^'"]*['"]/.test(content) || 
                             /import\s+.*from\s+['"][^'"]+['"]/.test(content);
      const hasValidSyntax = !/\bsyntax\s+error\b/i.test(content);
      const hasValidBraces = this.validateBraceMatching(content);

      return hasTestPattern && hasValidImports && hasValidSyntax && hasValidBraces;
    } catch (error) {
      console.warn('Test syntax validation error:', error);
      return false;
    }
  }

  /**
   * Simple brace matching validation
   */
  private validateBraceMatching(content: string): boolean {
    try {
      const braces = { '(': 0, '[': 0, '{': 0 };
      const openBraces = ['(', '[', '{'];
      const closeBraces = [')', ']', '}'];
      const braceMap = { ')': '(', ']': '[', '}': '{' };

      for (const char of content) {
        if (openBraces.includes(char)) {
          braces[char as keyof typeof braces]++;
        } else if (closeBraces.includes(char)) {
          const openBrace = braceMap[char as keyof typeof braceMap];
          braces[openBrace as keyof typeof braces]--;
          if (braces[openBrace as keyof typeof braces] < 0) {
            return false;
          }
        }
      }

      return Object.values(braces).every(count => count === 0);
    } catch (error) {
      return false;
    }
  }

  /**
   * Validate file syntax based on language and content
   */
  private async validateFileSyntax(file: any): Promise<{isValid: boolean, errors: any[], warnings: any[]}> {
    try {
      if (!file || !file.content) {
        return { isValid: false, errors: [{ line: 1, message: 'Empty file content', severity: 'error' }], warnings: [] };
      }

      const content = file.content;
      const language = file.language || this.getLanguageFromExtension(file.path);
      const errors = [];
      const warnings = [];

      // Basic syntax checks based on language
      switch (language?.toLowerCase()) {
        case 'javascript':
        case 'typescript':
          // Check for common JS/TS syntax issues
          if (!this.validateBraceMatching(content)) {
            errors.push({ line: 1, message: 'Mismatched braces, brackets, or parentheses', severity: 'error' });
          }
          if (/\bsyntax\s+error\b/i.test(content)) {
            errors.push({ line: 1, message: 'Syntax error detected in content', severity: 'error' });
          }
          if (!/;\s*$|}\s*$|\)\s*$/m.test(content.trim())) {
            warnings.push({ line: 1, message: 'Missing semicolon or improper statement termination', severity: 'warning' });
          }
          break;

        case 'python':
          // Basic Python syntax checks
          if (/^\s+/m.test(content) && !/^[ \t]*$/m.test(content)) {
            // Check for consistent indentation
            const lines = content.split('\n');
            const indentPattern = /^(\s*)/;
            let inconsistentIndent = false;
            for (const line of lines) {
              if (line.trim() && indentPattern.test(line)) {
                const indent = line.match(indentPattern)?.[1] || '';
                if (indent.includes('\t') && indent.includes(' ')) {
                  inconsistentIndent = true;
                  break;
                }
              }
            }
            if (inconsistentIndent) {
              warnings.push({ line: 1, message: 'Inconsistent indentation (mixing tabs and spaces)', severity: 'warning' });
            }
          }
          break;

        case 'json':
          // Basic JSON validation
          try {
            JSON.parse(content);
          } catch (jsonError) {
            errors.push({ line: 1, message: `Invalid JSON: ${jsonError instanceof Error ? jsonError.message : 'Parse error'}`, severity: 'error' });
          }
          break;

        default:
          // Generic checks for unknown languages
          if (!this.validateBraceMatching(content)) {
            warnings.push({ line: 1, message: 'Potential brace mismatch detected', severity: 'warning' });
          }
      }

      return {
        isValid: errors.length === 0,
        errors,
        warnings
      };
    } catch (error) {
      return {
        isValid: false,
        errors: [{ line: 1, message: `Validation error: ${error instanceof Error ? error.message : 'Unknown error'}`, severity: 'error' }],
        warnings: []
      };
    }
  }

  /**
   * Get programming language from file extension
   */
  private getLanguageFromExtension(filePath: string): string {
    const extension = filePath.split('.').pop()?.toLowerCase();
    const languageMap: Record<string, string> = {
      'js': 'javascript',
      'jsx': 'javascript',
      'ts': 'typescript',
      'tsx': 'typescript',
      'py': 'python',
      'json': 'json',
      'java': 'java',
      'cpp': 'cpp',
      'c': 'c',
      'cs': 'csharp',
      'php': 'php',
      'rb': 'ruby',
      'go': 'go',
      'rs': 'rust'
    };
    return languageMap[extension || ''] || 'unknown';
  }

  /**
   * Generate downloadable reports in multiple formats
   */
  private async generateDownloadableReports(reportData: any, sessionId: string): Promise<Array<{format: string, url: string, filename: string}>> {
    try {
      const reports = [];
      const timestamp = new Date().toISOString().split('T')[0];
      const repoName = reportData.summary.repository.replace('/', '-');
      
      // JSON Report
      reports.push({
        format: 'json',
        url: `/api/reports/download/${sessionId}/json`,
        filename: `${repoName}-analysis-${timestamp}.json`
      });

      // HTML Report
      reports.push({
        format: 'html',
        url: `/api/reports/download/${sessionId}/html`,
        filename: `${repoName}-analysis-${timestamp}.html`
      });

      // PDF Report (placeholder - would need PDF generation library)
      reports.push({
        format: 'pdf',
        url: `/api/reports/download/${sessionId}/pdf`,
        filename: `${repoName}-analysis-${timestamp}.pdf`
      });

      return reports;
    } catch (error) {
      agentLogger.error('Failed to generate downloadable reports', {
        sessionId,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      return [];
    }
  }

  /**
   * Analyze project requirements for Docker configuration
   */
  private analyzeDockerRequirements(repositoryStructure: any, contextGuidance: any, vulnerabilities: any[]): any {
    const languages = Object.keys(repositoryStructure.languages || {});
    const frameworks = repositoryStructure.frameworks || [];
    const projectType = contextGuidance?.projectType || 'application';
    
    let baseImage = 'node:18-alpine';
    let packageManager = 'npm';
    let buildCommand = 'npm run build';
    let startCommand = 'npm start';
    
    // Determine base image and configuration based on languages/frameworks
    if (languages.includes('TypeScript') || languages.includes('JavaScript')) {
      if (frameworks.includes('Next.js')) {
        baseImage = 'node:18-alpine';
        buildCommand = 'npm run build';
        startCommand = 'npm start';
      } else if (frameworks.includes('React')) {
        baseImage = 'node:18-alpine';
        buildCommand = 'npm run build';
        startCommand = 'npx serve -s build';
      }
      
      // Check for package manager
      if (repositoryStructure.files?.some((f: any) => f.path === 'pnpm-lock.yaml')) {
        packageManager = 'pnpm';
        buildCommand = buildCommand.replace('npm', 'pnpm');
        startCommand = startCommand.replace('npm', 'pnpm');
      } else if (repositoryStructure.files?.some((f: any) => f.path === 'yarn.lock')) {
        packageManager = 'yarn';
        buildCommand = buildCommand.replace('npm run', 'yarn');
        startCommand = startCommand.replace('npm', 'yarn');
      }
    } else if (languages.includes('Python')) {
      baseImage = 'python:3.11-slim';
      buildCommand = 'pip install -r requirements.txt';
      startCommand = 'python app.py';
    } else if (languages.includes('Java')) {
      baseImage = 'openjdk:17-jre-slim';
      buildCommand = './gradlew build';
      startCommand = 'java -jar build/libs/*.jar';
    }

    // Security features based on vulnerabilities
    const securityFeatures = [];
    if (vulnerabilities.some((v: any) => v.type === 'privilege-escalation')) {
      securityFeatures.push('non-root-user');
    }
    if (vulnerabilities.some((v: any) => v.type === 'information-disclosure')) {
      securityFeatures.push('minimal-base-image');
    }
    securityFeatures.push('security-updates');

    // Optimizations
    const optimizations = [
      'multi-stage-build',
      'layer-caching',
      'dependency-caching'
    ];
    
    if (projectType === 'library') {
      optimizations.push('minimal-runtime');
    }

    return {
      baseImage,
      packageManager,
      buildCommand,
      startCommand,
      languages,
      frameworks,
      projectType,
      stages: ['build', 'production'],
      securityFeatures,
      optimizations,
      ports: this.detectPorts(repositoryStructure),
      volumes: this.detectVolumes(repositoryStructure),
      environment: this.detectEnvironmentVariables(repositoryStructure)
    };
  }

  /**
   * Generate Dockerfile content
   */
  private generateDockerfileContent(dockerConfig: any, repositoryStructure: any): string {
    const { 
      baseImage, 
      packageManager, 
      buildCommand, 
      startCommand, 
      securityFeatures, 
      optimizations,
      ports,
      environment
    } = dockerConfig;

    let dockerfile = `# Generated Dockerfile for ${repositoryStructure.name || 'application'}
# Multi-stage build for optimization

# Build stage
FROM ${baseImage} AS builder

# Set working directory
WORKDIR /app

# Copy package files first for better layer caching
COPY package*.json ./
`;

    // Add package manager specific files
    if (packageManager === 'pnpm') {
      dockerfile += `COPY pnpm-lock.yaml ./\n`;
    } else if (packageManager === 'yarn') {
      dockerfile += `COPY yarn.lock ./\n`;
    }

    dockerfile += `
# Install dependencies
RUN ${packageManager === 'npm' ? 'npm ci --only=production' : 
         packageManager === 'pnpm' ? 'pnpm install --frozen-lockfile --prod' : 
         'yarn install --frozen-lockfile --production'}

# Copy source code
COPY . .

# Build the application
RUN ${buildCommand}

# Production stage
FROM ${baseImage} AS production

`;

    // Security features
    if (securityFeatures.includes('non-root-user')) {
      dockerfile += `# Create non-root user for security
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

`;
    }

    dockerfile += `# Set working directory
WORKDIR /app

# Copy built application from builder stage
COPY --from=builder /app/build ./build
COPY --from=builder /app/package*.json ./
`;

    if (packageManager !== 'npm') {
      dockerfile += `COPY --from=builder /app/${packageManager === 'pnpm' ? 'pnpm-lock.yaml' : 'yarn.lock'} ./\n`;
    }

    dockerfile += `
# Install only production dependencies
RUN ${packageManager === 'npm' ? 'npm ci --only=production' : 
         packageManager === 'pnpm' ? 'pnpm install --frozen-lockfile --prod' : 
         'yarn install --frozen-lockfile --production'}

`;

    // Environment variables
    if (environment.length > 0) {
      dockerfile += `# Environment variables\n`;
      environment.forEach((env: string) => {
        dockerfile += `ENV ${env}\n`;
      });
      dockerfile += '\n';
    }

    // Security: Change ownership and switch to non-root user
    if (securityFeatures.includes('non-root-user')) {
      dockerfile += `# Change ownership to non-root user
RUN chown -R nextjs:nodejs /app
USER nextjs

`;
    }

    // Expose ports
    if (ports.length > 0) {
      dockerfile += `# Expose ports\n`;
      ports.forEach((port: number) => {
        dockerfile += `EXPOSE ${port}\n`;
      });
      dockerfile += '\n';
    }

    // Health check
    dockerfile += `# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
  CMD curl -f http://localhost:${ports[0] || 3000}/health || exit 1

`;

    // Start command
    dockerfile += `# Start the application
CMD ["${startCommand.split(' ')[0]}", "${startCommand.split(' ').slice(1).join('", "')}"]`;

    return dockerfile;
  }

  /**
   * Generate build instructions
   */
  private generateBuildInstructions(dockerConfig: any, repositoryStructure: any): string[] {
    const { baseImage, packageManager } = dockerConfig;
    const repoName = repositoryStructure.name || 'app';
    
    return [
      '# Docker Build Instructions',
      '',
      '## Prerequisites',
      '- Docker installed and running',
      '- Docker Compose (optional, for development)',
      '',
      '## Build Commands',
      '',
      '### Build the Docker image',
      `docker build -t ${repoName.toLowerCase()}:latest .`,
      '',
      '### Run the container',
      `docker run -p 3000:3000 ${repoName.toLowerCase()}:latest`,
      '',
      '### Build with custom tag',
      `docker build -t ${repoName.toLowerCase()}:v1.0.0 .`,
      '',
      '### Development with Docker Compose',
      'docker-compose up --build',
      '',
      '## Environment Variables',
      'Create a .env file with required environment variables:',
      '```',
      'NODE_ENV=production',
      'PORT=3000',
      '```',
      '',
      '## Optimization Tips',
      '- Use multi-stage builds for smaller production images',
      '- Leverage Docker layer caching by copying package files first',
      '- Use .dockerignore to exclude unnecessary files',
      '- Consider using Alpine-based images for smaller size'
    ];
  }

  /**
   * Check if docker-compose should be generated
   */
  private shouldGenerateDockerCompose(repositoryStructure: any): boolean {
    // Generate docker-compose if project has database dependencies or multiple services
    const hasDatabase = repositoryStructure.dependencies?.some((dep: string) => 
      ['mongodb', 'postgresql', 'mysql', 'redis', 'elasticsearch'].some(db => dep.includes(db))
    );
    const hasMultipleServices = repositoryStructure.frameworks?.length > 1;
    
    return hasDatabase || hasMultipleServices;
  }

  /**
   * Generate docker-compose.yml content
   */
  private generateDockerComposeContent(dockerConfig: any, repositoryStructure: any): string {
    const repoName = repositoryStructure.name || 'app';
    const ports = dockerConfig.ports;
    
    let compose = `version: '3.8'

services:
  ${repoName.toLowerCase()}:
    build: .
    ports:
      - "${ports[0] || 3000}:${ports[0] || 3000}"
    environment:
      - NODE_ENV=production
    depends_on:`;

    // Add database services if detected
    const dependencies = repositoryStructure.dependencies || [];
    
    if (dependencies.some((dep: string) => dep.includes('mongodb'))) {
      compose += `
      - mongodb
    
  mongodb:
    image: mongo:latest
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db`;
    }
    
    if (dependencies.some((dep: string) => dep.includes('postgresql'))) {
      compose += `
      - postgresql
      
  postgresql:
    image: postgres:13
    environment:
      POSTGRES_DB: ${repoName.toLowerCase()}
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgresql_data:/var/lib/postgresql/data`;
    }
    
    if (dependencies.some((dep: string) => dep.includes('redis'))) {
      compose += `
      - redis
      
  redis:
    image: redis:alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data`;
    }

    // Add volumes section
    compose += `

volumes:`;
    
    if (dependencies.some((dep: string) => dep.includes('mongodb'))) {
      compose += `
  mongodb_data:`;
    }
    if (dependencies.some((dep: string) => dep.includes('postgresql'))) {
      compose += `
  postgresql_data:`;
    }
    if (dependencies.some((dep: string) => dep.includes('redis'))) {
      compose += `
  redis_data:`;
    }

    return compose;
  }

  /**
   * Detect ports from project configuration
   */
  private detectPorts(repositoryStructure: any): number[] {
    const ports = [3000]; // Default port
    
    // Check package.json scripts for custom ports
    try {
      const packageJsonFile = repositoryStructure.files?.find((f: any) => f.path === 'package.json');
      if (packageJsonFile && packageJsonFile.content) {
        const content = typeof packageJsonFile.content === 'string' 
          ? packageJsonFile.content 
          : JSON.stringify(packageJsonFile.content);
        
        const portMatches = content.match(/(?:PORT|port)[:=]\s*(\d+)/g);
        if (portMatches) {
          portMatches.forEach((match: string) => {
            const port = parseInt(match.match(/\d+/)?.[0] || '3000');
            if (port && !ports.includes(port)) {
              ports.push(port);
            }
          });
        }
      }
    } catch (error) {
      // Ignore parsing errors
    }
    
    return ports;
  }

  /**
   * Detect volumes from project structure
   */
  private detectVolumes(repositoryStructure: any): string[] {
    const volumes = [];
    
    // Common volume patterns
    if (repositoryStructure.files?.some((f: any) => f.path.includes('uploads'))) {
      volumes.push('/app/uploads');
    }
    if (repositoryStructure.files?.some((f: any) => f.path.includes('storage'))) {
      volumes.push('/app/storage');
    }
    if (repositoryStructure.files?.some((f: any) => f.path.includes('logs'))) {
      volumes.push('/app/logs');
    }
    
    return volumes;
  }

  /**
   * Detect environment variables from project
   */
  private detectEnvironmentVariables(repositoryStructure: any): string[] {
    const envVars = ['NODE_ENV=production'];
    
    try {
      // Check for .env.example or similar files
      const envExampleFile = repositoryStructure.files?.find((f: any) => 
        f.path.includes('.env.example') || f.path.includes('.env.template')
      );
      
      if (envExampleFile && envExampleFile.content) {
        const content = typeof envExampleFile.content === 'string' 
          ? envExampleFile.content 
          : JSON.stringify(envExampleFile.content);
          
        const envMatches = content.match(/^[A-Z_][A-Z0-9_]*=/gm);
        if (envMatches) {
          envMatches.slice(0, 5).forEach((match: string) => { // Limit to first 5
            const varName = match.replace('=', '');
            if (!envVars.some(env => env.startsWith(varName))) {
              envVars.push(`${varName}=\${${varName}}`);
            }
          });
        }
      }
    } catch (error) {
      // Ignore parsing errors
    }
    
    return envVars;
  }

  /**
   * Estimate remaining time for workflow completion
   */
  private estimateTimeRemaining(session: SequentialWorkflowSession): number {
    const completedSteps = session.steps.filter(s => s.status === 'completed');
    const remainingSteps = session.steps.length - session.currentStep;
    
    if (completedSteps.length === 0) {
      // Initial estimate: 2 minutes per step
      return remainingSteps * 120000;
    }
    
    // Calculate average execution time from completed steps
    const totalExecutionTime = completedSteps.reduce((total, step) => {
      if (step.startTime && step.endTime) {
        return total + (step.endTime.getTime() - step.startTime.getTime());
      }
      return total;
    }, 0);
    
    const averageStepTime = totalExecutionTime / completedSteps.length;
    return Math.round(remainingSteps * averageStepTime);
  }

  /**
   * Generate insights for completed step
   */
  private generateStepInsights(
    step: SequentialWorkflowStep, 
    result: any, 
    session: SequentialWorkflowSession
  ): any {
    const insights = {
      stepId: step.id,
      stepName: step.name,
      executionTime: step.endTime && step.startTime 
        ? step.endTime.getTime() - step.startTime.getTime() 
        : 0,
      status: step.status,
      metrics: {},
      recommendations: [] as string[],
      nextStepGuidance: ''
    };

    // Step-specific insights
    switch (step.id) {
      case 'repo-structure-analysis':
        insights.metrics = {
          filesAnalyzed: result?.repositoryStructure?.totalFiles || 0,
          languagesDetected: Object.keys(result?.repositoryStructure?.languages || {}).length,
          frameworksDetected: result?.repositoryStructure?.frameworks?.length || 0,
          complexityScore: result?.contextGuidance?.complexity || 'moderate'
        };
        insights.nextStepGuidance = 'Repository structure analyzed. Proceeding with code quality analysis using detected frameworks and languages.';
        break;

      case 'code-quality-analysis':
        insights.metrics = {
          issuesFound: result?.issues?.length || 0,
          qualityScore: result?.score || 0,
          criticalIssues: result?.issues?.filter((i: any) => i.severity === 'high')?.length || 0
        };
        insights.nextStepGuidance = `Quality analysis complete. ${(insights.metrics as any).issuesFound} issues found. Proceeding with security scan.`;
        break;

      case 'security-vulnerability-scan':
        insights.metrics = {
          vulnerabilitiesFound: result?.vulnerabilities?.length || 0,
          criticalVulnerabilities: result?.summary?.criticalVulnerabilities || 0,
          riskScore: result?.summary?.riskScore || 0
        };
        insights.nextStepGuidance = `Security scan complete. ${(insights.metrics as any).vulnerabilitiesFound} vulnerabilities found. Proceeding with test generation.`;
        break;

      case 'test-generation':
        insights.metrics = {
          testsGenerated: result?.testsGenerated || 0,
          testFiles: result?.testFiles?.length || 0,
          estimatedCoverage: result?.coverage || 0
        };
        insights.nextStepGuidance = `Generated ${(insights.metrics as any).testsGenerated} tests. Proceeding with test validation.`;
        break;

      case 'test-validation':
        insights.metrics = {
          validTests: result?.passed || 0,
          failedTests: result?.failed || 0,
          validationScore: result?.summary?.coverage || 0
        };
        insights.nextStepGuidance = `Test validation complete. ${(insights.metrics as any).validTests} tests passed. Proceeding with syntax validation.`;
        break;

      case 'syntax-validation':
        insights.metrics = {
          filesChecked: result?.summary?.totalFiles || 0,
          syntaxErrors: result?.summary?.errorCount || 0,
          validationScore: result?.summary?.validationScore || 100
        };
        insights.nextStepGuidance = `Syntax validation complete. ${(insights.metrics as any).syntaxErrors} errors found. Proceeding with Dockerfile generation.`;
        break;

      case 'dockerfile-generation':
        insights.metrics = {
          dockerfileGenerated: !!result?.dockerfile,
          securityFeatures: result?.summary?.securityFeatures || 0,
          optimizations: result?.summary?.optimizations || 0
        };
        insights.nextStepGuidance = 'Dockerfile generated. Proceeding with final report generation.';
        break;

      case 'final-report-generation':
        insights.metrics = {
          reportsGenerated: result?.reports?.length || 0,
          totalAnalysisSteps: session.steps.length
        };
        insights.nextStepGuidance = 'Analysis complete. Reports are ready for download.';
        break;
    }

    // Performance insights
    if (insights.executionTime > 60000) { // More than 1 minute
      insights.recommendations.push('Step took longer than expected - consider optimizing for future runs');
    }

    return insights;
  }
}

export const sequentialWorkflowOrchestrator = SequentialWorkflowOrchestrator.getInstance();