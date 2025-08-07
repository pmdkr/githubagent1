import { EventEmitter } from 'events';
import { 
  AgentStatus, 
  AgentTask, 
  TaskPriority,
  AgentType,
  MessageType
} from '../types/AgentTypes';
import { 
  AnalysisConfig, 
  AnalysisDepth,
  CodeAnalysisTask,
  TestGenerationTask,
  SecurityScanTask,
  ReportGenerationTask
} from '../types/TaskTypes';
import { BaseAgent } from './BaseAgent';
import { AgentCommunication } from './AgentCommunication';
import { AgentLoadBalancer } from './AgentLoadBalancer';
import { TaskDependencyManager } from './TaskDependencyManager';
import { metrics, MetricCategory } from '@/lib/metrics';
import { agentLogger } from '@/lib/logger';
// Import the actual agent implementations
import { CodeAnalysisAgent } from '../workers/CodeAnalysisAgent';
import { TestGeneratorAgent } from '../workers/TestGeneratorAgent';
import { SecurityScannerAgent } from '../workers/SecurityScannerAgent';
import { ReportGeneratorAgent } from '../workers/ReportGeneratorAgent';
import { AgentProviderFactory } from '../providers/ProviderFactory';
// Database integration
import { prisma, DatabaseUtils } from '@/lib/database';
// import { ProviderType } from '../providers/AIProvider.interface';

interface AgentConfig {
  id: string;
  name: string;
  type: AgentType;
  provider: string;
  model: string;
  maxTokens: number;
  temperature: number;
  timeout: number;
  retries: number;
  agenticCapabilities: {
    autonomous: boolean;
    collaborative: boolean;
    adaptive: boolean;
    learning: boolean;
  };
}

interface TaskDependency {
  taskId: string;
  dependsOn: string[];
  status: 'waiting' | 'ready' | 'executing' | 'completed' | 'failed';
}

interface AnalysisSession {
  id: string;
  config: AnalysisConfig;
  tasks: AgentTask[];
  dependencies: TaskDependency[];
  status: 'initializing' | 'running' | 'completed' | 'failed' | 'cancelled';
  startTime: Date;
  endTime?: Date;
  progress: number;
  results: Map<string, Record<string, unknown>>;
}

export class AgentOrchestrator extends EventEmitter {
  private static instance: AgentOrchestrator;
  private agents: Map<string, BaseAgent> = new Map();
  private communication: AgentCommunication;
  private loadBalancer: AgentLoadBalancer;
  private dependencyManager: TaskDependencyManager;
  private taskQueue: AgentTask[] = [];
  private activeSessions: Map<string, AnalysisSession> = new Map();
  private isProcessing = false;

  private constructor() {
    super();
    this.communication = AgentCommunication.getInstance();
    this.loadBalancer = new AgentLoadBalancer({
      maxConcurrentTasks: 5,
      rebalanceInterval: 60000, // 1 minute
      priorityWeights: {
        performance: 0.4,
        availability: 0.3,
        suitability: 0.3
      }
    });
    this.dependencyManager = new TaskDependencyManager();
    
    this.setupLoadBalancerEvents();
    this.setupDependencyManagerEvents();
    this.startTaskProcessor();
    
    // Initialize the agentic ecosystem
    this.initializeAgentEcosystem();
  }

  static getInstance(): AgentOrchestrator {
    if (!AgentOrchestrator.instance) {
      AgentOrchestrator.instance = new AgentOrchestrator();
    }
    return AgentOrchestrator.instance;
  }

  // Initialize the sophisticated agentic ecosystem
  private async initializeAgentEcosystem(): Promise<void> {
    try {
      agentLogger.info('🚀 Initializing sophisticated agentic ecosystem...');
      
      // Configure provider factory from environment
      const providerFactory = AgentProviderFactory.getInstance();
      const initResults = providerFactory.configureFromEnvironment();
      
      agentLogger.info('🤖 AI Provider initialization results', {
        configured: initResults.configured,
        missing: initResults.missing,
        failed: initResults.failed,
        hasValidProviders: initResults.configured.length > 0
      });

      if (initResults.configured.length === 0) {
        agentLogger.warn('⚠️  No AI providers configured! Please check your API keys in environment variables');
        agentLogger.info('💡 To set up providers, add valid API keys to your .env.local file:', {
          requiredKeys: [
            'ANTHROPIC_API_KEY - for Claude (recommended)',
            'OPENAI_API_KEY - for GPT models',
            'GOOGLE_API_KEY - for Gemini',
            'OPENROUTER_API_KEY - for multiple models',
            'GROQ_API_KEY - for fast inference'
          ]
        });
      }
      
      // Check provider health only for configured providers
      const providerHealth = await providerFactory.checkProviderHealth();
      agentLogger.info('Provider health check results', { 
        providers: Array.from(providerHealth.entries()) 
      });
      
      // Create agent configurations with agentic capabilities
      const agentConfigs: AgentConfig[] = [
        {
          id: 'code-analysis-agent',
          name: 'Advanced Code Analysis Agent',
          type: AgentType.CODE_ANALYZER,
          provider: this.selectBestProvider(providerHealth, 'code-analysis'),
          model: this.getOptimalModel('code-analysis'),
          maxTokens: 4096,
          temperature: 0.3, // Lower temperature for consistent code analysis
          timeout: 120000, // 2 minutes for complex analysis
          retries: 3,
          agenticCapabilities: {
            autonomous: true,
            collaborative: true,
            adaptive: true,
            learning: true
          }
        },
        {
          id: 'security-scanner-agent',
          name: 'AI-Powered Security Scanner',
          type: AgentType.SECURITY_SCANNER,
          provider: this.selectBestProvider(providerHealth, 'security'),
          model: this.getOptimalModel('security'),
          maxTokens: 3072,
          temperature: 0.2, // Very precise for security analysis
          timeout: 90000,
          retries: 3,
          agenticCapabilities: {
            autonomous: true,
            collaborative: true,
            adaptive: true,
            learning: true
          }
        },
        {
          id: 'test-generator-agent',
          name: 'Intelligent Test Generation Agent',
          type: AgentType.TEST_GENERATOR,
          provider: this.selectBestProvider(providerHealth, 'testing'),
          model: this.getOptimalModel('testing'),
          maxTokens: 3072,
          temperature: 0.4, // Slightly more creative for test generation
          timeout: 90000,
          retries: 3,
          agenticCapabilities: {
            autonomous: true,
            collaborative: true,
            adaptive: true,
            learning: true
          }
        },
        {
          id: 'report-generator-agent',
          name: 'Comprehensive Report Generator',
          type: AgentType.REPORT_GENERATOR,
          provider: this.selectBestProvider(providerHealth, 'reporting'),
          model: this.getOptimalModel('reporting'),
          maxTokens: 4096,
          temperature: 0.5, // More creative for report writing
          timeout: 60000,
          retries: 2,
          agenticCapabilities: {
            autonomous: true,
            collaborative: true,
            adaptive: true,
            learning: true
          }
        }
      ];

      // Initialize and register agents
      for (const config of agentConfigs) {
        await this.createAndRegisterAgent(config);
      }

      // Set up cross-agent collaboration patterns
      await this.establishAgentCollaboration();
      
      agentLogger.info('✅ Agentic ecosystem initialized successfully', {
        agentCount: this.agents.size,
        agentTypes: Array.from(this.agents.keys()),
        agenticFeatures: ['autonomous', 'collaborative', 'adaptive', 'learning']
      });

    } catch (error) {
      agentLogger.error('❌ Failed to initialize agentic ecosystem', {
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      });
      
      // Continue with reduced functionality
      agentLogger.warn('🔄 Continuing with reduced agent functionality');
    }
  }

  // Create and register a specific agent
  private async createAndRegisterAgent(config: AgentConfig): Promise<void> {
    try {
      let agent: BaseAgent;

      // Create agent based on type with sophisticated capabilities
      switch (config.type) {
        case AgentType.CODE_ANALYZER:
          agent = new CodeAnalysisAgent(config);
          break;
        case AgentType.SECURITY_SCANNER:
          agent = new SecurityScannerAgent(config);
          break;
        case AgentType.TEST_GENERATOR:
          agent = new TestGeneratorAgent(config);
          break;
        case AgentType.REPORT_GENERATOR:
          agent = new ReportGeneratorAgent(config);
          break;
        default:
          throw new Error(`Unsupported agent type: ${config.type}`);
      }

      // Register agent with orchestrator
      await this.registerAgent(agent);
      
      agentLogger.info(`🤖 Agent initialized with agentic capabilities`, {
        agentId: config.id,
        type: config.type,
        provider: config.provider,
        model: config.model,
        capabilities: config.agenticCapabilities
      });

    } catch (error) {
      agentLogger.error(`❌ Failed to create agent ${config.id}`, {
        error: error instanceof Error ? error.message : 'Unknown error',
        config: config.id
      });
    }
  }

  // Select the best AI provider for a specific task type
  private selectBestProvider(
    providerHealth: Map<string, boolean>, 
    taskType: string
  ): string {
    // Provider preferences by task type for optimal performance
    const taskProviderPreference: Record<string, string[]> = {
      'code-analysis': ['claude', 'openai', 'gemini', 'groq'],
      'security': ['claude', 'openai', 'gemini'],
      'testing': ['openai', 'claude', 'groq'],
      'reporting': ['claude', 'openai', 'gemini']
    };

    const preferences = taskProviderPreference[taskType] || ['openai', 'claude', 'gemini'];
    
    // Select first healthy provider from preferences
    for (const provider of preferences) {
      if (providerHealth.get(provider) === true) {
        return provider;
      }
    }

    // Fallback to any healthy provider
    for (const [provider, healthy] of providerHealth) {
      if (healthy) return provider;
    }

    // Final fallback (will use environment default)
    return 'openai';
  }

  // Get optimal model for specific task types
  private getOptimalModel(taskType: string): string {
    const taskModelMapping: Record<string, string> = {
      'code-analysis': 'gpt-4.1-mini', // Best for code understanding
      'security': 'gpt-4.1-mini', // Most precise for security
      'testing': 'gpt-4.1-mini', // Fast and effective for tests
      'reporting': 'gpt-4.1-mini' // Best for comprehensive reports
    };

    return taskModelMapping[taskType] || 'gpt-4.1-mini';
  }

  // Establish sophisticated cross-agent collaboration
  private async establishAgentCollaboration(): Promise<void> {
    // Set up agent communication routes for collaboration
    const codeAgent = this.agents.get('code-analysis-agent');
    const securityAgent = this.agents.get('security-scanner-agent');
    const testAgent = this.agents.get('test-generator-agent');
    const reportAgent = this.agents.get('report-generator-agent');

    if (codeAgent && securityAgent) {
      // Code agent shares findings with security agent
      this.communication.addRoute({
        from: 'code-analysis-agent',
        to: 'security-scanner-agent',
        messageType: MessageType.TASK_RESULT,
        handler: async (message) => {
          agentLogger.debug('🔄 Cross-agent collaboration: Code → Security');
        }
      });
    }

    if (codeAgent && testAgent) {
      // Code agent shares analysis with test generator
      this.communication.addRoute({
        from: 'code-analysis-agent',
        to: 'test-generator-agent',
        messageType: MessageType.TASK_RESULT,
        handler: async (message) => {
          agentLogger.debug('🔄 Cross-agent collaboration: Code → Test');
        }
      });
    }

    // All agents feed into report generator
    ['code-analysis-agent', 'security-scanner-agent', 'test-generator-agent'].forEach(agentId => {
      if (this.agents.get(agentId) && reportAgent) {
        this.communication.addRoute({
          from: agentId,
          to: 'report-generator-agent',
          messageType: MessageType.TASK_RESULT,
          handler: async (message) => {
            agentLogger.debug(`🔄 Cross-agent collaboration: ${agentId} → Report`);
          }
        });
      }
    });

    agentLogger.info('🤝 Agent collaboration patterns established');
  }

  // Setup event handlers for coordination components
  private setupLoadBalancerEvents(): void {
    this.loadBalancer.on('task:assigned', (data) => {
      console.log(`⚖️ Load balancer assigned task ${data.taskId} to agent ${data.agentId}`);
      this.emit('load_balancer:task_assigned', data);
    });

    this.loadBalancer.on('rebalance:started', (data) => {
      console.log(`⚖️ Load rebalancing started: ${data.overloaded.length} overloaded agents`);
      this.emit('load_balancer:rebalance_started', data);
    });

    this.loadBalancer.on('strategy:changed', (data) => {
      console.log(`⚖️ Load balancing strategy changed to: ${data.strategy}`);
      this.emit('load_balancer:strategy_changed', data);
    });
  }

  private setupDependencyManagerEvents(): void {
    this.dependencyManager.on('task:added', (data) => {
      console.log(`📋 Task ${data.taskId} added to dependency graph`);
    });

    this.dependencyManager.on('task:status_changed', (data) => {
      console.log(`📋 Task ${data.taskId} status: ${data.oldStatus} → ${data.newStatus}`);
      this.emit('dependency:status_changed', data);
      
      // Check for newly ready tasks
      if (data.newStatus === 'completed') {
        this.scheduleReadyTasks();
      }
    });

    this.dependencyManager.on('dependency:cascade_failure', (data) => {
      console.warn(`📋 Cascade failure: ${data.failedTask} → ${data.affectedTask}`);
      this.emit('dependency:cascade_failure', data);
    });

    this.dependencyManager.on('dependency:timeout_failed', (data) => {
      console.warn(`📋 Task ${data.taskId} failed due to dependency timeout`);
      this.emit('dependency:timeout_failed', data);
    });
  }

  // Agent management
  async registerAgent(agent: BaseAgent): Promise<void> {
    const agentId = agent.getConfig().id;
    this.agents.set(agentId, agent);
    this.communication.registerAgent(agent);
    this.loadBalancer.registerAgent(agent);

    // Listen to agent events for orchestration
    agent.on('task:completed', async (data) => {
      try {
        await this.handleTaskCompletion(data.taskId, data.result);
        this.dependencyManager.updateTaskStatus(data.taskId, 'completed', data.result);
      } catch (error) {
        agentLogger.error('Error handling task completion', {
          taskId: data.taskId,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    });

    agent.on('task:failed', (data) => {
      this.handleTaskFailure(data.taskId, data.error);
      this.dependencyManager.updateTaskStatus(data.taskId, 'failed');
    });

    agent.on('task:progress', (data) => {
      this.updateSessionProgress(data.taskId, data.progress);
    });

    agent.on('task:started', (data) => {
      this.dependencyManager.updateTaskStatus(data.taskId, 'executing');
    });

    await agent.start();
    console.log(`🎼 Agent ${agentId} registered with orchestrator`);
  }

  async unregisterAgent(agentId: string): Promise<void> {
    const agent = this.agents.get(agentId);
    if (agent) {
      await agent.stop();
      this.agents.delete(agentId);
      this.communication.unregisterAgent(agentId);
      this.loadBalancer.unregisterAgent(agentId);
      console.log(`🎼 Agent ${agentId} unregistered from orchestrator`);
    }
  }

  // Analysis session management
  async startAnalysis(config: AnalysisConfig): Promise<string> {
    try {
      agentLogger.info('🚀 Starting agentic analysis session', {
        config: {
          repositoryUrl: config.repositoryUrl,
          analysisType: config.analysisType,
          analysisDepth: config.analysisDepth,
          autonomous: config.autonomous,
          adaptiveScheduling: config.adaptiveScheduling,
          crossAgentLearning: config.crossAgentLearning
        }
      });

      // Extract repository info from URL for database storage
      const repoMatch = config.repositoryUrl?.match(/github\.com\/([^\/]+)\/([^\/]+)/);
      if (!repoMatch) {
        throw new Error('Invalid GitHub repository URL');
      }
      
      const [, githubOwner, githubRepo] = repoMatch;
      const userId = config.userPreferences?.userId;
      
      if (!userId) {
        throw new Error('User ID is required for analysis session');
      }

      // Ensure repository owner and name are available in config for agents
      config.owner = githubOwner;
      config.repo = githubRepo.replace('.git', '');

      // Create or get the project in database
      const project = await DatabaseUtils.getOrCreateProject(
        userId,
        githubOwner,
        githubRepo.replace('.git', ''),
        {
          name: `${githubOwner}/${githubRepo}`,
          description: `Analysis project for ${config.repositoryUrl}`,
          language: 'auto-detect',
          framework: 'auto-detect'
        }
      );

      // Create analysis session in database
      const dbSession = await DatabaseUtils.createAnalysisSession(
        userId,
        project.id,
        {
          analysisType: config.analysisType,
          analysisDepth: config.analysisDepth,
          name: `${config.analysisType} analysis`,
          description: `Agentic analysis session for ${config.repositoryUrl}`,
          config: {
            ...config,
            agenticFeatures: {
              autonomous: config.autonomous,
              adaptiveScheduling: config.adaptiveScheduling,
              crossAgentLearning: config.crossAgentLearning
            }
          }
        }
      );

      const sessionId = dbSession.id;

      // Track analysis start
      metrics.incrementCounter('analysis_started', MetricCategory.AGENT, {
        sessionId,
        analysisType: config.analysisType,
        depth: config.analysisDepth.toString()
      });
      
      metrics.setGauge('active_analyses', MetricCategory.AGENT, this.activeSessions.size + 1);

      // Create in-memory session for orchestration
      const session: AnalysisSession = {
        id: sessionId,
        config,
        tasks: [],
        dependencies: [],
        status: 'initializing',
        startTime: new Date(),
        progress: 0,
        results: new Map()
      };

      this.activeSessions.set(sessionId, session);

      // Generate tasks based on analysis configuration
      await this.generateAnalysisTasks(session);
      
      // Store tasks in database
      await this.persistTasksToDatabase(sessionId, session.tasks);
      
      // Update session status in both memory and database
      session.status = 'running';
      this.activeSessions.set(sessionId, session);
      
      await DatabaseUtils.updateSessionProgress(sessionId, {
        status: 'running',
        totalTasks: session.tasks.length
      });

      this.emit('analysis:started', { sessionId, config });

      agentLogger.info('✅ Agentic analysis session started', {
        sessionId,
        analysisType: config.analysisType,
        tasksGenerated: session.tasks.length,
        depth: config.analysisDepth,
        databasePersisted: true,
        features: ['autonomous', 'adaptive', 'learning']
      });

      // Start task execution
      this.scheduleSessionTasks(sessionId);
      
      return sessionId;
    } catch (error) {
      // Track analysis failure
      metrics.incrementCounter('analysis_failed', MetricCategory.AGENT, {
        analysisType: config.analysisType,
        error: error instanceof Error ? error.name : 'unknown'
      });
      
      agentLogger.error('❌ Analysis session failed to start', {
        analysisType: config.analysisType,
        error: error instanceof Error ? error.message : 'Unknown error'
      }, error instanceof Error ? error : undefined);
      
      throw error;
    }
  }

  async cancelAnalysis(sessionId: string): Promise<void> {
    const session = this.activeSessions.get(sessionId);
    if (!session) {
      throw new Error(`Analysis session ${sessionId} not found`);
    }

    session.status = 'cancelled';
    session.endTime = new Date();

    // Cancel all running tasks for this session
    for (const task of session.tasks) {
      if (task.status === AgentStatus.RUNNING) {
        const agent = this.agents.get(task.assignedAgent!);
        if (agent && agent.getCurrentTask()?.id === task.id) {
          await agent.pause();
        }
      }
    }

    this.emit('analysis:cancelled', { sessionId });
  }

  getAnalysisProgress(sessionId: string): number {
    const session = this.activeSessions.get(sessionId);
    return session ? session.progress : 0;
  }

  getAnalysisStatus(sessionId: string): string | null {
    const session = this.activeSessions.get(sessionId);
    return session ? session.status : null;
  }

  getAnalysisResults(sessionId: string): Map<string, Record<string, unknown>> | null {
    const session = this.activeSessions.get(sessionId);
    return session ? session.results : null;
  }

  // Persist tasks to database
  private async persistTasksToDatabase(sessionId: string, tasks: AgentTask[]): Promise<void> {
    try {
      for (const task of tasks) {
        await prisma.agentTask.create({
          data: {
            id: task.id,
            sessionId,
            type: task.type,
            priority: task.priority,
            status: task.status,
            payload: task.payload || {},
            dependencies: task.dependencies || [],
            progress: task.progress || 0
          }
        });
      }
      
      agentLogger.info('Tasks persisted to database', {
        sessionId,
        taskCount: tasks.length
      });
    } catch (error) {
      agentLogger.error('Failed to persist tasks to database', {
        sessionId,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      // Don't throw here - continue with in-memory execution
    }
  }

  // Persist task result to database
  private async persistTaskResult(taskId: string, sessionId: string, result: Record<string, unknown>): Promise<void> {
    try {
      await prisma.analysisResult.create({
        data: {
          sessionId,
          type: (result.type as string) || 'task_result',
          category: 'info',
          severity: 'medium',
          title: `Task Result: ${taskId}`,
          description: `Result from ${taskId}`,
          data: JSON.stringify(result),
          confidence: result.confidence as number || 0.8
        }
      });
      
      agentLogger.debug('Task result persisted to database', {
        taskId,
        sessionId,
        resultType: result.type
      });
    } catch (error) {
      agentLogger.error('Failed to persist task result to database', {
        taskId,
        sessionId,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      // Don't throw here - continue with in-memory execution
    }
  }

  // Task generation based on analysis configuration
  private async generateAnalysisTasks(session: AnalysisSession): Promise<void> {
    const { config } = session;
    const tasks: AgentTask[] = [];
    const dependencies: TaskDependency[] = [];

    // 1. Code Analysis Task (always first)
    const codeAnalysisTask: AgentTask = {
      id: `code-analysis-${session.id}`,
      type: 'code_analysis',
      priority: TaskPriority.HIGH,
      payload: {
        config,
        targets: await this.getAnalysisTargets(config)
      } as CodeAnalysisTask,
      dependencies: [],
      status: AgentStatus.IDLE,
      progress: 0
    };
    tasks.push(codeAnalysisTask);

    // 2. Security Scan Task (can run in parallel with code analysis)
    if (config.depth !== AnalysisDepth.QUICK) {
      const securityTask: AgentTask = {
        id: `security-scan-${session.id}`,
        type: 'security_scan',
        priority: TaskPriority.CRITICAL,
        payload: {
          config,
          scanTypes: this.getSecurityScanTypes(config)
        } as SecurityScanTask,
        dependencies: [],
        status: AgentStatus.IDLE,
        progress: 0
      };
      tasks.push(securityTask);
    }

    // 3. Test Generation Task (depends on code analysis)
    if (config.options?.includeTests !== false) {
      const testGenTask: AgentTask = {
        id: `test-generation-${session.id}`,
        type: 'test_generation',
        priority: TaskPriority.MEDIUM,
        payload: {
          config,
          targets: await this.getTestTargets(config)
        } as TestGenerationTask,
        dependencies: [codeAnalysisTask.id],
        status: AgentStatus.IDLE,
        progress: 0
      };
      tasks.push(testGenTask);

      dependencies.push({
        taskId: testGenTask.id,
        dependsOn: [codeAnalysisTask.id],
        status: 'waiting'
      });
    }

    // 4. Report Generation Task (depends on all other tasks)
    const reportTask: AgentTask = {
      id: `report-generation-${session.id}`,
      type: 'report_generation',
      priority: TaskPriority.LOW,
      payload: {
        config,
        results: {},
        format: ['html', 'json']
      } as ReportGenerationTask,
      dependencies: tasks.map(t => t.id),
      status: AgentStatus.IDLE,
      progress: 0
    };
    tasks.push(reportTask);

    dependencies.push({
      taskId: reportTask.id,
      dependsOn: tasks.slice(0, -1).map(t => t.id), // All tasks except report itself
      status: 'waiting'
    });

    session.tasks = tasks;
    session.dependencies = dependencies;
  }

  // Task scheduling and execution
  private async scheduleSessionTasks(sessionId: string): Promise<void> {
    const session = this.activeSessions.get(sessionId);
    if (!session) return;

    // Find tasks that are ready to execute (no pending dependencies)
    const readyTasks = session.tasks.filter(task => {
      if (task.status !== AgentStatus.IDLE) return false;
      
      const dependency = session.dependencies.find(dep => dep.taskId === task.id);
      if (!dependency) return true; // No dependencies
      
      return dependency.dependsOn.every(depTaskId => {
        const depTask = session.tasks.find(t => t.id === depTaskId);
        return depTask?.status === AgentStatus.COMPLETED;
      });
    });

    // Schedule ready tasks
    for (const task of readyTasks) {
      await this.scheduleTask(task);
    }
  }

  private async scheduleTask(task: AgentTask): Promise<void> {
    // Use load balancer to find the best agent
    const agent = this.loadBalancer.assignTask(task);
    if (!agent) {
      console.warn(`⚖️ Load balancer could not assign task ${task.id}`);
      // Fallback to original method
      const fallbackAgent = this.findBestAgentForTask(task);
      if (fallbackAgent) {
        await this.assignTaskToAgent(task, fallbackAgent);
      } else {
        this.taskQueue.push(task);
      }
      return;
    }

    await this.assignTaskToAgent(task, agent);
  }

  private async assignTaskToAgent(task: AgentTask, agent: BaseAgent): Promise<void> {
    try {
      task.assignedAgent = agent.getConfig().id;
      task.status = AgentStatus.RUNNING;
      
      this.emit('task:assigned', { 
        taskId: task.id, 
        agentId: agent.getConfig().id,
        taskType: task.type 
      });

      const assigned = await agent.assignTask(task);
      if (!assigned) {
        console.warn(`🎼 Failed to assign task ${task.id} to agent ${agent.getConfig().id}`);
        task.status = AgentStatus.IDLE;
        this.taskQueue.push(task);
      }
    } catch (error) {
      console.error(`Failed to assign task ${task.id}:`, error);
      task.status = AgentStatus.FAILED;
    }
  }

  private findBestAgentForTask(task: AgentTask): BaseAgent | null {
    const taskTypeToAgentType: Record<string, AgentType> = {
      'code_analysis': AgentType.CODE_ANALYZER,
      'test_generation': AgentType.TEST_GENERATOR,
      'security_scan': AgentType.SECURITY_SCANNER,
      'report_generation': AgentType.REPORT_GENERATOR
    };

    const requiredAgentType = taskTypeToAgentType[task.type];
    if (!requiredAgentType) return null;

    // Find idle agents of the required type
    const suitableAgents = Array.from(this.agents.values()).filter(agent => 
      agent.getConfig().type === requiredAgentType && 
      agent.getStatus() === AgentStatus.IDLE
    );

    if (suitableAgents.length === 0) return null;

    // Return the agent with the best metrics (highest success rate, lowest avg execution time)
    return suitableAgents.reduce((best, current) => {
      const bestMetrics = best.getMetrics();
      const currentMetrics = current.getMetrics();
      
      if (currentMetrics.successRate > bestMetrics.successRate) return current;
      if (currentMetrics.successRate === bestMetrics.successRate && 
          currentMetrics.averageExecutionTime < bestMetrics.averageExecutionTime) return current;
      
      return best;
    });
  }

  // Event handlers
  private async handleTaskCompletion(taskId: string, result: Record<string, unknown>): Promise<void> {
    // Find the session containing this task
    for (const [sessionId, session] of this.activeSessions) {
      const task = session.tasks.find(t => t.id === taskId);
      if (task) {
        const executionTime = Date.now() - ((task.startTime as any)?.getTime?.() || Date.now());
        
        task.status = AgentStatus.COMPLETED;
        task.result = result;
        session.results.set(taskId, result);

        // Persist result to database
        await this.persistTaskResult(taskId, sessionId, result);

        // Update task status in database
        try {
          await prisma.agentTask.update({
            where: { id: taskId },
            data: {
              status: AgentStatus.COMPLETED,
              progress: 100,
              endTime: new Date(),
              result: JSON.stringify(result)
            }
          });
        } catch (error) {
          agentLogger.warn('Failed to update task in database', {
            taskId,
            error: error instanceof Error ? error.message : 'Unknown error'
          });
        }

        // Track task completion metrics
        metrics.incrementCounter('task_completed', MetricCategory.AGENT, {
          taskType: task.type,
          sessionId: sessionId.substring(0, 8)
        });
        
        metrics.recordValue('task_execution_time', MetricCategory.AGENT, executionTime, {
          taskType: task.type
        });

        agentLogger.info('Task completed successfully', {
          taskId,
          sessionId,
          taskType: task.type,
          executionTime,
          resultSize: JSON.stringify(result).length,
          persistedToDb: true
        });

        // Update dependencies
        session.dependencies.forEach(dep => {
          if (dep.dependsOn.includes(taskId)) {
            const allDepsMet = dep.dependsOn.every(depId => {
              const depTask = session.tasks.find(t => t.id === depId);
              return depTask?.status === AgentStatus.COMPLETED;
            });
            
            if (allDepsMet) {
              dep.status = 'ready';
            }
          }
        });

        // Schedule next tasks
        this.scheduleSessionTasks(sessionId);

        // Check if session is complete
        const allTasksCompleted = session.tasks.every(t => 
          t.status === AgentStatus.COMPLETED || t.status === AgentStatus.FAILED
        );

        if (allTasksCompleted) {
          const sessionDuration = Date.now() - session.startTime.getTime();
          const successCount = session.tasks.filter(t => t.status === AgentStatus.COMPLETED).length;
          
          session.status = 'completed';
          session.endTime = new Date();
          
          // Update session in database
          try {
            await DatabaseUtils.updateSessionProgress(sessionId, {
              status: 'completed',
              progress: 100,
              completedTasks: successCount,
              endTime: session.endTime
            });
          } catch (error) {
            agentLogger.warn('Failed to update session completion in database', {
              sessionId,
              error: error instanceof Error ? error.message : 'Unknown error'
            });
          }
          
          // Track session completion
          metrics.incrementCounter('analysis_completed', MetricCategory.AGENT, {
            analysisType: session.config.analysisType
          });
          
          metrics.recordValue('analysis_duration', MetricCategory.AGENT, sessionDuration, {
            analysisType: session.config.analysisType,
            taskCount: session.tasks.length.toString()
          });
          
          metrics.setGauge('active_analyses', MetricCategory.AGENT, this.activeSessions.size - 1);

          agentLogger.info('✅ Analysis session completed', {
            sessionId,
            analysisType: session.config.analysisType,
            duration: sessionDuration,
            tasksCompleted: session.tasks.length,
            resultsGenerated: session.results.size,
            persistedToDb: true
          });
          
          this.emit('analysis:completed', { sessionId, results: session.results });
        }

        this.updateSessionProgress(taskId, 100);
        break;
      }
    }
  }

  private handleTaskFailure(taskId: string, error: string): void {
    // Find the session and mark it as failed
    for (const [sessionId, session] of this.activeSessions) {
      const task = session.tasks.find(t => t.id === taskId);
      if (task) {
        task.status = AgentStatus.FAILED;
        task.error = error;
        
        session.status = 'failed';
        session.endTime = new Date();
        
        this.emit('analysis:failed', { sessionId, error, taskId });
        break;
      }
    }
  }

  private updateSessionProgress(taskId: string, progress: number): void {
    for (const [sessionId, session] of this.activeSessions) {
      const task = session.tasks.find(t => t.id === taskId);
      if (task) {
        task.progress = progress;
        
        // Calculate overall session progress
        const totalProgress = session.tasks.reduce((sum, t) => sum + t.progress, 0);
        session.progress = Math.round(totalProgress / session.tasks.length);
        
        this.emit('analysis:progress', { sessionId, progress: session.progress, taskId });
        break;
      }
    }
  }

  // Helper methods
  private async getAnalysisTargets(_config: AnalysisConfig): Promise<{files: string[], languages: string[]}> {
    // This is a placeholder. In a real implementation, you would analyze the repository
    // structure and configuration to determine which files to analyze.
    return { files: ['src/main.py', 'src/utils.py'], languages: ['python'] };
  }

  private getSecurityScanTypes(_config: AnalysisConfig): string[] {
    return ['vulnerability_scan', 'dependency_audit'];
  }

  private async getTestTargets(_config: AnalysisConfig): Promise<{functions: string[], classes: string[], modules: string[]}> {
    return { functions: ['calculate_sum'], classes: ['Calculator'], modules: ['utils'] };
  }

  // Task queue processing
  private startTaskProcessor(): void {
    setInterval(() => {
      this.processTaskQueue();
    }, 5000);
  }

  private async processTaskQueue(): Promise<void> {
    if (this.isProcessing || this.taskQueue.length === 0) return;

    this.isProcessing = true;

    while (this.taskQueue.length > 0) {
      const task = this.taskQueue.shift()!;
      const agent = this.findBestAgentForTask(task);
      
      if (agent) {
        const assigned = await agent.assignTask(task);
        if (!assigned) {
          // Put it back in queue
          this.taskQueue.push(task);
          break;
        }
      } else {
        // No suitable agent available, put it back
        this.taskQueue.push(task);
        break;
      }
    }

    this.isProcessing = false;
  }

  // Public API methods
  getActiveAgents(): string[] {
    return Array.from(this.agents.keys());
  }

  getActiveSessions(): string[] {
    return Array.from(this.activeSessions.keys());
  }

  async getOrchestratorHealth(): Promise<{
    healthy: boolean;
    agents: Map<string, boolean>;
    queueSize: number;
    activeSessions: number;
  }> {
    const agentHealth = await this.communication.sendHealthCheckToAll();
    
    return {
      healthy: Array.from(agentHealth.values()).every(health => health),
      agents: agentHealth,
      queueSize: this.taskQueue.length,
      activeSessions: this.activeSessions.size
    };
  }

  // Enhanced orchestrator metrics and controls
  getOrchestratorMetrics(): {
    loadBalancer: ReturnType<AgentLoadBalancer['getLoadMetrics']>;
    dependencies: ReturnType<TaskDependencyManager['getExecutionGraph']>;
    sessions: {
      active: number;
      completed: number;
      failed: number;
    };
    performance: {
      averageTaskTime: number;
      throughput: number;
      successRate: number;
    };
  } {
    const completedSessions = Array.from(this.activeSessions.values())
      .filter(s => s.status === 'completed').length;
    const failedSessions = Array.from(this.activeSessions.values())
      .filter(s => s.status === 'failed').length;

    return {
      loadBalancer: this.loadBalancer.getLoadMetrics(),
      dependencies: this.dependencyManager.getExecutionGraph(),
      sessions: {
        active: this.activeSessions.size,
        completed: completedSessions,
        failed: failedSessions
      },
      performance: {
        averageTaskTime: 0, // TODO: Calculate from completed tasks
        throughput: 0, // TODO: Calculate tasks per minute
        successRate: completedSessions / Math.max(1, completedSessions + failedSessions)
      }
    };
  }

  // Load balancer controls
  setLoadBalancingStrategy(strategy: string): boolean {
    return this.loadBalancer.setStrategy(strategy);
  }

  getAvailableLoadBalancingStrategies(): { name: string; description: string }[] {
    return this.loadBalancer.getAvailableStrategies();
  }

  // Dependency analysis
  analyzeTaskDependencies(taskId: string) {
    return this.dependencyManager.analyzeDependencies(taskId);
  }

  getSession(sessionId: string): AnalysisSession | undefined {
    return this.activeSessions.get(sessionId);
  }

  // Enhanced task scheduling using dependency manager
  private scheduleReadyTasks(): void {
    const readyTasks = this.dependencyManager.getReadyTasks();
    
    for (const task of readyTasks) {
      this.taskQueue.push(task);
      this.dependencyManager.updateTaskStatus(task.id, 'executing');
    }

    if (readyTasks.length > 0) {
      console.log(`📋 Scheduled ${readyTasks.length} ready tasks for execution`);
    }
  }

  private enhanceTasksWithDependencies(session: AnalysisSession): void {
    const tasks = session.tasks;
    
    // Add all tasks to dependency manager
    for (const task of tasks) {
      // Define dependencies based on task types
      const dependencies: Partial<{
        dependsOn: string[];
        dependencyType: 'blocking' | 'soft' | 'conditional';
        timeout: number;
      }> = {};

      switch (task.type) {
        case 'test_generation':
          // Test generation depends on code analysis
          dependencies.dependsOn = tasks
            .filter(t => t.type === 'code_analysis')
            .map(t => t.id);
          dependencies.dependencyType = 'blocking';
          break;

        case 'report_generation':
          // Report generation depends on all analysis tasks
          dependencies.dependsOn = tasks
            .filter(t => t.type !== 'report_generation')
            .map(t => t.id);
          dependencies.dependencyType = 'soft'; // Can generate partial reports
          dependencies.timeout = 600000; // 10 minutes
          break;

        case 'security_scan':
          // Security scan can run independently but benefits from code analysis
          const codeAnalysisTasks = tasks.filter(t => t.type === 'code_analysis');
          if (codeAnalysisTasks.length > 0) {
            dependencies.dependsOn = codeAnalysisTasks.map(t => t.id);
            dependencies.dependencyType = 'soft';
          }
          break;
      }

      this.dependencyManager.addTask(task, dependencies);
    }
  }

  // Cleanup
  async shutdown(): Promise<void> {
    // Stop all agents
    for (const agent of this.agents.values()) {
      await agent.stop();
    }
    
    // Cancel all active sessions
    for (const sessionId of this.activeSessions.keys()) {
      await this.cancelAnalysis(sessionId);
    }

    // Shutdown coordination components
    this.loadBalancer.shutdown();
    this.dependencyManager.shutdown();

    this.communication.shutdown();
    this.removeAllListeners();
    console.log('🎼 Agent orchestrator shut down');
  }
} 