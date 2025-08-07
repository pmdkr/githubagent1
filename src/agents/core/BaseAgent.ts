import { EventEmitter } from 'events';
import { 
  AgentConfig, 
  AgentStatus, 
  AgentTask, 
  AgentMessage, 
  MessageType, 
  AgentMetrics,
  CoordinationResult
} from '../types/AgentTypes';
import { AIProvider, ProviderType } from '../providers/AIProvider.interface';
import { AgentProviderFactory } from '../providers/ProviderFactory';

export abstract class BaseAgent extends EventEmitter {
  protected config: AgentConfig;
  protected status: AgentStatus = AgentStatus.IDLE;
  protected currentTask: AgentTask | null = null;
  protected provider: AIProvider;
  protected metrics: AgentMetrics;
  private heartbeatInterval: NodeJS.Timeout | null = null;
  private optimizedProviders?: Map<string, AIProvider>; // P1 OPTIMIZATION: Cache for model-specific providers

  constructor(config: AgentConfig) {
    super();
    this.config = config;
    this.metrics = this.initializeMetrics();
    
    // Initialize AI provider
    const factory = AgentProviderFactory.getInstance();
    
    // Map provider types to correct environment variable names
    const getApiKeyEnvVar = (provider: string): string => {
      const providerMap: Record<string, string> = {
        'claude': 'ANTHROPIC_API_KEY',
        'openai': 'OPENAI_API_KEY', 
        'gemini': 'GOOGLE_API_KEY',
        'openrouter': 'OPENROUTER_API_KEY',
        'groq': 'GROQ_API_KEY'
      };
      return providerMap[provider.toLowerCase()] || `${provider.toUpperCase()}_API_KEY`;
    };
    
    const apiKeyEnvVar = getApiKeyEnvVar(config.provider);
    const apiKey = process.env[apiKeyEnvVar] || '';
    
    if (!apiKey) {
      console.warn(`⚠️  No API key found for ${config.provider} in environment variable ${apiKeyEnvVar}`);
    }
    
    this.provider = factory.createProvider(
      config.provider as ProviderType, 
      {
        apiKey,
        model: config.model,
        timeout: config.timeout || 30000,
        retries: config.retries || 3
      }
    );

    this.startHeartbeat();
  }

  // Abstract methods that must be implemented by specific agents
  abstract executeTask(task: AgentTask): Promise<CoordinationResult>;
  abstract validateTask(task: AgentTask): boolean;
  protected abstract getSystemPrompt(): string;

  // Core agent lifecycle methods
  async start(): Promise<void> {
    this.status = AgentStatus.IDLE;
    this.emit('agent:started', { agentId: this.config.id });
    console.log(`🤖 Agent ${this.config.name} started`);
  }

  async stop(): Promise<void> {
    this.status = AgentStatus.IDLE;
    this.currentTask = null;
    
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }

    this.emit('agent:stopped', { agentId: this.config.id });
    console.log(`🛑 Agent ${this.config.name} stopped`);
  }

  async pause(): Promise<void> {
    if (this.status === AgentStatus.RUNNING) {
      this.status = AgentStatus.PAUSED;
      this.emit('agent:paused', { agentId: this.config.id });
    }
  }

  async resume(): Promise<void> {
    if (this.status === AgentStatus.PAUSED) {
      this.status = AgentStatus.RUNNING;
      this.emit('agent:resumed', { agentId: this.config.id });
    }
  }

  // Task management
  async assignTask(task: AgentTask): Promise<boolean> {
    if (this.status !== AgentStatus.IDLE) {
      return false;
    }

    if (!this.validateTask(task)) {
      this.emit('task:validation_failed', { agentId: this.config.id, taskId: task.id });
      return false;
    }

    this.currentTask = task;
    this.status = AgentStatus.RUNNING;
    task.assignedAgent = this.config.id;
    task.status = AgentStatus.RUNNING;
    task.startTime = new Date();

    this.emit('task:assigned', { agentId: this.config.id, taskId: task.id });

    // Execute task asynchronously
    this.executeTaskSafely(task);

    return true;
  }

  private async executeTaskSafely(task: AgentTask): Promise<void> {
    try {
      this.emit('task:started', { agentId: this.config.id, taskId: task.id });
      
      const result = await this.executeTask(task);
      
      task.result = result.data;
      task.status = AgentStatus.COMPLETED;
      task.endTime = new Date();
      task.progress = 100;

      this.status = AgentStatus.IDLE;
      this.currentTask = null;
      this.updateMetrics(true, task.startTime!, task.endTime!);

      this.emit('task:completed', { 
        agentId: this.config.id, 
        taskId: task.id, 
        result: result.data 
      });

    } catch (error) {
      task.error = error instanceof Error ? error.message : 'Unknown error';
      task.status = AgentStatus.FAILED;
      task.endTime = new Date();

      this.status = AgentStatus.IDLE;
      this.currentTask = null;
      this.updateMetrics(false, task.startTime!, task.endTime!);

      this.emit('task:failed', { 
        agentId: this.config.id, 
        taskId: task.id, 
        error: task.error 
      });

      console.error(`❌ Task ${task.id} failed for agent ${this.config.name}:`, error);
    }
  }

  // Communication with other agents
  async sendMessage(message: AgentMessage): Promise<void> {
    this.emit('message:sent', message);
  }

  async receiveMessage(message: AgentMessage): Promise<void> {
    this.emit('message:received', message);
    
    switch (message.type) {
      case MessageType.HEALTH_CHECK:
        await this.respondToHealthCheck(message);
        break;
      case MessageType.COORDINATION:
        await this.handleCoordination(message);
        break;
      default:
        console.log(`📨 Agent ${this.config.name} received message:`, message.type);
    }
  }

  // Health monitoring
  async healthCheck(): Promise<boolean> {
    try {
      const providerHealthy = await this.provider.healthCheck();
      const agentHealthy = this.status !== AgentStatus.FAILED;
      
      return providerHealthy && agentHealthy;
    } catch (error) {
      console.error(`❌ Health check failed for agent ${this.config.name}:`, error);
      return false;
    }
  }

  // Progress tracking for reactive responses
  updateProgress(progress: number): void {
    if (this.currentTask) {
      this.currentTask.progress = Math.min(100, Math.max(0, progress));
      this.emit('task:progress', { 
        agentId: this.config.id, 
        taskId: this.currentTask.id, 
        progress: this.currentTask.progress 
      });
    }
  }

  // **P1 OPTIMIZATION: AI Model Routing** - Route tasks to optimal models for 30-40% speed improvement
  protected async processWithAI(prompt: string, options?: Record<string, unknown> & {
    taskType?: 'syntax_check' | 'security_scan' | 'logic_analysis' | 'test_generation' | 'general';
    complexity?: 'simple' | 'complex';
  }): Promise<string> {
    try {
      const systemPrompt = this.getSystemPrompt();
      const fullPrompt = `${systemPrompt}\n\nUser Request: ${prompt}`;
      
      // **P1 OPTIMIZATION: Select optimal model based on task type and complexity**
      const optimalModel = this.selectOptimalModel(
        options?.taskType || 'general',
        options?.complexity || 'complex'
      );
      
      // Use optimized model if different from config
      const provider = optimalModel !== this.config.model ? 
        await this.getOptimizedProvider(optimalModel) : 
        this.provider;
      
      const startTime = Date.now();
      
      const response = await provider.generate(fullPrompt, {
        maxTokens: this.config.maxTokens || 4096,
        temperature: this.config.temperature || 0.7,
        ...options
      });
      
      const duration = Date.now() - startTime;
      
      if (optimalModel !== this.config.model) {
        console.log(`⚡ P1 Model Optimization: Used ${optimalModel} instead of ${this.config.model} (${duration}ms)`);
      }

      return response.content;
    } catch (error) {
      console.error(`❌ AI processing failed for agent ${this.config.name}:`, error);
      throw error;
    }
  }
  
  /**
   * P1 OPTIMIZATION: Select optimal AI model based on task type and complexity
   */
  private selectOptimalModel(
    taskType: 'syntax_check' | 'security_scan' | 'logic_analysis' | 'test_generation' | 'general',
    complexity: 'simple' | 'complex'
  ): string {
    
    // **Model Matrix for Performance Optimization**
    const modelMatrix: Record<string, Record<string, string>> = {
      'syntax_check': {
        'simple': 'gpt-4o-mini',      // Fast for simple syntax checks
        'complex': 'gpt-4.1-mini'     // More thorough for complex syntax
      },
      'security_scan': {
        'simple': 'gpt-4.1-mini',     // Always use capable model for security
        'complex': 'gpt-4.1-mini'     // Security requires thoroughness
      },
      'logic_analysis': {
        'simple': 'gpt-4o-mini',      // Fast for simple logic checks
        'complex': 'gpt-4.1-mini'     // Better reasoning for complex logic
      },
      'test_generation': {
        'simple': 'gpt-4o-mini',      // Fast test generation
        'complex': 'gpt-4o-mini'      // Test generation can use faster model
      },
      'general': {
        'simple': 'gpt-4o-mini',      // Default fast model
        'complex': 'gpt-4.1-mini'     // Default capable model
      }
    };
    
    const selectedModel = modelMatrix[taskType]?.[complexity] || this.config.model;
    
    if (selectedModel !== this.config.model) {
      console.log(`🎯 P1 Model Routing: ${taskType}(${complexity}) → ${selectedModel}`);
    }
    
    return selectedModel;
  }
  
  /**
   * Get optimized provider for different model (cache for performance)
   */
  private async getOptimizedProvider(model: string) {
    // Cache optimized providers to avoid recreating them
    const cacheKey = `${this.config.provider}-${model}`;
    
    if (!this.optimizedProviders) {
      this.optimizedProviders = new Map();
    }
    
    if (this.optimizedProviders.has(cacheKey)) {
      return this.optimizedProviders.get(cacheKey);
    }
    
    // Create optimized provider with different model
    const factory = AgentProviderFactory.getInstance();
    const apiKeyEnvVar = this.getApiKeyEnvVar(this.config.provider);
    const apiKey = process.env[apiKeyEnvVar] || '';
    
    const optimizedProvider = factory.createProvider(
      this.config.provider as ProviderType,
      {
        apiKey,
        model,
        timeout: this.config.timeout || 30000,
        retries: this.config.retries || 3
      }
    );
    
    this.optimizedProviders.set(cacheKey, optimizedProvider);
    return optimizedProvider;
  }
  
  /**
   * Helper to get API key environment variable name
   */
  private getApiKeyEnvVar(provider: string): string {
    const providerMap: Record<string, string> = {
      'claude': 'ANTHROPIC_API_KEY',
      'openai': 'OPENAI_API_KEY', 
      'gemini': 'GOOGLE_API_KEY',
      'openrouter': 'OPENROUTER_API_KEY',
      'groq': 'GROQ_API_KEY'
    };
    return providerMap[provider.toLowerCase()] || `${provider.toUpperCase()}_API_KEY`;
  }

  // Streaming AI responses for real-time updates
  protected async *streamProcessWithAI(prompt: string, options?: Record<string, unknown>): AsyncIterable<string> {
    try {
      const systemPrompt = this.getSystemPrompt();
      const fullPrompt = `${systemPrompt}\n\nUser Request: ${prompt}`;

      for await (const chunk of this.provider.stream(fullPrompt, {
        maxTokens: this.config.maxTokens || 4096,
        temperature: this.config.temperature || 0.7,
        ...options
      })) {
        yield chunk.delta;
      }
    } catch (error) {
      console.error(`❌ AI streaming failed for agent ${this.config.name}:`, error);
      throw error;
    }
  }

  // Getters
  getConfig(): AgentConfig {
    return { ...this.config };
  }

  getStatus(): AgentStatus {
    return this.status;
  }

  getCurrentTask(): AgentTask | null {
    return this.currentTask ? { ...this.currentTask } : null;
  }

  getMetrics(): AgentMetrics {
    return { ...this.metrics };
  }

  // Private helper methods
  private initializeMetrics(): AgentMetrics {
    return {
      agentId: this.config.id,
      tasksCompleted: 0,
      averageExecutionTime: 0,
      successRate: 100,
      lastActive: new Date(),
      memoryUsage: process.memoryUsage().heapUsed,
      cpuUsage: 0
    };
  }

  private updateMetrics(success: boolean, startTime: Date, endTime: Date): void {
    const executionTime = endTime.getTime() - startTime.getTime();
    
    this.metrics.tasksCompleted++;
    this.metrics.lastActive = new Date();
    
    // Update average execution time
    this.metrics.averageExecutionTime = 
      (this.metrics.averageExecutionTime * (this.metrics.tasksCompleted - 1) + executionTime) / 
      this.metrics.tasksCompleted;
    
    // Update success rate
    const totalTasks = this.metrics.tasksCompleted;
    const successfulTasks = success ? totalTasks : totalTasks - 1;
    this.metrics.successRate = (successfulTasks / totalTasks) * 100;

    // Update system metrics
    this.metrics.memoryUsage = process.memoryUsage().heapUsed;
  }

  private startHeartbeat(): void {
    this.heartbeatInterval = setInterval(() => {
      this.emit('agent:heartbeat', {
        agentId: this.config.id,
        status: this.status,
        metrics: this.metrics
      });
    }, 10000); // Every 10 seconds
  }

  private async respondToHealthCheck(message: AgentMessage): Promise<void> {
    const isHealthy = await this.healthCheck();
    
    const response: AgentMessage = {
      id: `${Date.now()}-${Math.random()}`,
      from: this.config.id,
      to: message.from,
      type: MessageType.STATUS_UPDATE,
      payload: {
        healthy: isHealthy,
        status: this.status,
        metrics: this.metrics
      },
      timestamp: new Date()
    };

    await this.sendMessage(response);
  }

  private async handleCoordination(message: AgentMessage): Promise<void> {
    // Handle coordination messages between agents
    console.log(`🤝 Agent ${this.config.name} handling coordination:`, message.payload);
  }
} 