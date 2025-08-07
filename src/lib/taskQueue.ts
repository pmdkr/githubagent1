// Production-grade Task Queue System
// Handles priority queuing, rate limiting, retries, and concurrency control

import { EventEmitter } from 'events';
import { analysisCache, CacheKeys, CacheUtils } from './cache';
import { memoizeQuick } from './memoization';

// Task priority levels
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

// Task status
export type TaskStatus = 'pending' | 'running' | 'completed' | 'failed' | 'cancelled' | 'retrying';

// Task interface
export interface Task<T = any, R = any> {
  id: string;
  type: string;
  priority: TaskPriority;
  data: T;
  created: Date;
  started?: Date;
  completed?: Date;
  retryCount: number;
  maxRetries: number;
  timeout: number; // milliseconds
  dependencies: string[]; // Task IDs this task depends on
  tags: string[];
  metadata: Record<string, any>;
  execute: (data: T) => Promise<R>;
  onProgress?: (progress: number, message?: string) => void;
  onComplete?: (result: R) => void;
  onError?: (error: Error) => void;
}

// Task result interface
export interface TaskResult<R = any> {
  taskId: string;
  status: TaskStatus;
  result?: R;
  error?: Error;
  duration: number;
  startedAt: Date;
  completedAt?: Date;
  retryCount: number;
}

// Queue configuration
interface QueueConfig {
  maxConcurrency: number;
  defaultTimeout: number;
  defaultMaxRetries: number;
  retryDelay: number;
  priorityWeights: Record<TaskPriority, number>;
  enableMetrics: boolean;
  cleanupInterval: number;
}

// Queue metrics
interface QueueMetrics {
  totalTasks: number;
  completedTasks: number;
  failedTasks: number;
  currentlyRunning: number;
  queueSize: number;
  byPriority: Record<TaskPriority, number>;
  byStatus: Record<TaskStatus, number>;
}

// Worker function type
type WorkerFunction<T, R> = (data: T, task: Task<T, R>) => Promise<R>;

export class TaskQueue extends EventEmitter {
  private tasks = new Map<string, Task>();
  private runningTasks = new Map<string, Promise<any>>();
  private completedTasks = new Map<string, TaskResult>();
  private workers = new Map<string, WorkerFunction<any, any>>();
  private config: QueueConfig;
  private metrics: QueueMetrics;
  private cleanupTimer?: NodeJS.Timeout;

  // Memoized queue operations
  private memoizedSortTasks: typeof this.sortTasksByPriority;
  private memoizedCheckDependencies: typeof this.checkTaskDependencies;

  constructor(config: Partial<QueueConfig> = {}) {
    super();
    
    this.config = {
      maxConcurrency: 5,
      defaultTimeout: 30000, // 30 seconds
      defaultMaxRetries: 3,
      retryDelay: 2000, // 2 seconds
      priorityWeights: { critical: 10, high: 5, medium: 2, low: 1 },
      enableMetrics: true,
      cleanupInterval: 60000, // 1 minute
      ...config
    };

    this.metrics = {
      totalTasks: 0,
      completedTasks: 0,
      failedTasks: 0,
      currentlyRunning: 0,
      queueSize: 0,
      byPriority: { low: 0, medium: 0, high: 0, critical: 0 },
      byStatus: { pending: 0, running: 0, completed: 0, failed: 0, cancelled: 0, retrying: 0 }
    };

    // Initialize memoized functions
    this.memoizedSortTasks = memoizeQuick(this.sortTasksByPriority.bind(this));
    this.memoizedCheckDependencies = memoizeQuick(this.checkTaskDependencies.bind(this));

    this.startCleanup();
  }

  // Register a worker function for a specific task type
  registerWorker<T, R>(taskType: string, worker: WorkerFunction<T, R>): void {
    this.workers.set(taskType, worker);
    console.log(`🔧 Worker registered for task type: ${taskType}`);
    this.emit('worker:registered', { taskType });
  }

  // Add a task to the queue
  async addTask<T, R>(
    taskType: string,
    data: T,
    options: {
      id?: string;
      priority?: TaskPriority;
      timeout?: number;
      maxRetries?: number;
      dependencies?: string[];
      tags?: string[];
      metadata?: Record<string, any>;
      onProgress?: (progress: number, message?: string) => void;
      onComplete?: (result: R) => void;
      onError?: (error: Error) => void;
    } = {}
  ): Promise<string> {
    const taskId = options.id || this.generateTaskId();
    
    const worker = this.workers.get(taskType);
    if (!worker) {
      throw new Error(`No worker registered for task type: ${taskType}`);
    }

    const task: Task<T, R> = {
      id: taskId,
      type: taskType,
      priority: options.priority || 'medium',
      data,
      created: new Date(),
      retryCount: 0,
      maxRetries: options.maxRetries || this.config.defaultMaxRetries,
      timeout: options.timeout || this.config.defaultTimeout,
      dependencies: options.dependencies || [],
      tags: options.tags || [],
      metadata: options.metadata || {},
      execute: worker as (data: T) => Promise<R>,
      onProgress: options.onProgress,
      onComplete: options.onComplete,
      onError: options.onError
    };

    this.tasks.set(taskId, task);
    this.updateMetrics();

    console.log(`📋 Task added: ${taskId} (${taskType}) with priority ${task.priority}`);
    this.emit('task:added', { taskId, taskType, priority: task.priority });

    // Start processing if not at capacity
    this.processQueue();

    return taskId;
  }

  // Get task status and result
  getTask(taskId: string): { task?: Task; result?: TaskResult; status: TaskStatus } {
    const task = this.tasks.get(taskId);
    const result = this.completedTasks.get(taskId);
    
    if (result) {
      return { task, result, status: result.status };
    }
    
    if (task) {
      if (this.runningTasks.has(taskId)) {
        return { task, status: 'running' };
      }
      return { task, status: 'pending' };
    }

    return { status: 'failed' }; // Task not found
  }

  // Get queue metrics
  getMetrics(): QueueMetrics {
    this.updateMetrics();
    return { ...this.metrics };
  }

  // Process the queue - main execution loop
  private async processQueue(): Promise<void> {
    if (this.runningTasks.size >= this.config.maxConcurrency) {
      return; // At capacity
    }

    const readyTasks = this.getReadyTasks();
    if (readyTasks.length === 0) {
      return; // No tasks ready to run
    }

    const sortedTasks = this.memoizedSortTasks(readyTasks);
    const tasksToStart = sortedTasks.slice(0, this.config.maxConcurrency - this.runningTasks.size);

    for (const task of tasksToStart) {
      this.executeTask(task);
    }
  }

  // Get tasks that are ready to run (dependencies satisfied)
  private getReadyTasks(): Task[] {
    return Array.from(this.tasks.values()).filter(task => {
      if (this.runningTasks.has(task.id)) return false;
      return this.memoizedCheckDependencies(task);
    });
  }

  // Sort tasks by priority and creation time
  private sortTasksByPriority(tasks: Task[]): Task[] {
    return tasks.sort((a, b) => {
      const priorityDiff = this.config.priorityWeights[b.priority] - this.config.priorityWeights[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      
      // If same priority, sort by creation time (FIFO)
      return a.created.getTime() - b.created.getTime();
    });
  }

  // Check if task dependencies are satisfied
  private checkTaskDependencies(task: Task): boolean {
    if (task.dependencies.length === 0) return true;

    return task.dependencies.every(depId => {
      const depResult = this.completedTasks.get(depId);
      return depResult && depResult.status === 'completed';
    });
  }

  // Execute a single task
  private async executeTask(task: Task): Promise<void> {
    const startTime = Date.now();
    task.started = new Date();
    
    console.log(`🚀 Starting task: ${task.id} (${task.type})`);
    this.emit('task:started', { taskId: task.id, type: task.type });

    // Create timeout promise
    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error('Task timeout')), task.timeout);
    });

    // Create execution promise
    const executionPromise = task.execute(task.data);
    this.runningTasks.set(task.id, executionPromise);

    try {
      // Race between execution and timeout
      const result = await Promise.race([executionPromise, timeoutPromise]);
      
      task.completed = new Date();
      const duration = Date.now() - startTime;

      // Store result
      const taskResult: TaskResult = {
        taskId: task.id,
        status: 'completed',
        result,
        duration,
        startedAt: task.started,
        completedAt: task.completed,
        retryCount: task.retryCount
      };

      this.completedTasks.set(task.id, taskResult);
      this.tasks.delete(task.id);
      this.runningTasks.delete(task.id);

      console.log(`✅ Task completed: ${task.id} in ${duration}ms`);
      this.emit('task:completed', { taskId: task.id, result, duration });
      
      if (task.onComplete) {
        task.onComplete(result);
      }

    } catch (error) {
      await this.handleTaskError(task, error as Error, startTime);
    } finally {
      this.updateMetrics();
      // Continue processing queue
      setTimeout(() => this.processQueue(), 100);
    }
  }

  // Handle task execution errors with retry logic
  private async handleTaskError(task: Task, error: Error, startTime: number): Promise<void> {
    const duration = Date.now() - startTime;
    task.retryCount++;

    console.error(`❌ Task failed: ${task.id} (attempt ${task.retryCount}/${task.maxRetries + 1})`, error);

    if (task.retryCount <= task.maxRetries) {
      // Retry the task
      console.log(`🔄 Retrying task: ${task.id} in ${this.config.retryDelay}ms`);
      
      this.runningTasks.delete(task.id);
      this.emit('task:retrying', { taskId: task.id, retryCount: task.retryCount, error });

      setTimeout(() => {
        this.processQueue();
      }, this.config.retryDelay);

    } else {
      // Max retries exceeded
      const taskResult: TaskResult = {
        taskId: task.id,
        status: 'failed',
        error,
        duration,
        startedAt: task.started!,
        retryCount: task.retryCount
      };

      this.completedTasks.set(task.id, taskResult);
      this.tasks.delete(task.id);
      this.runningTasks.delete(task.id);

      this.emit('task:failed', { taskId: task.id, error, retryCount: task.retryCount });
      
      if (task.onError) {
        task.onError(error);
      }
    }
  }

  // Generate unique task ID
  private generateTaskId(): string {
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Update queue metrics
  private updateMetrics(): void {
    if (!this.config.enableMetrics) return;

    this.metrics.queueSize = this.tasks.size;
    this.metrics.currentlyRunning = this.runningTasks.size;
    this.metrics.totalTasks = this.metrics.completedTasks + this.metrics.failedTasks + this.tasks.size;

    // Reset counters
    this.metrics.byPriority = { low: 0, medium: 0, high: 0, critical: 0 };
    this.metrics.byStatus = { pending: 0, running: 0, completed: 0, failed: 0, cancelled: 0, retrying: 0 };

    // Count by priority and status
    for (const task of this.tasks.values()) {
      this.metrics.byPriority[task.priority]++;
      
      if (this.runningTasks.has(task.id)) {
        this.metrics.byStatus.running++;
      } else {
        this.metrics.byStatus.pending++;
      }
    }

    // Count completed/failed from results
    for (const result of this.completedTasks.values()) {
      this.metrics.byStatus[result.status]++;
    }
  }

  // Start periodic cleanup
  private startCleanup(): void {
    this.cleanupTimer = setInterval(() => {
      const cutoff = Date.now() - 24 * 60 * 60 * 1000; // 24 hours
      let clearedCount = 0;

      for (const [taskId, result] of this.completedTasks.entries()) {
        if (result.completedAt && result.completedAt.getTime() < cutoff) {
          this.completedTasks.delete(taskId);
          clearedCount++;
        }
      }

      if (clearedCount > 0) {
        console.log(`🧹 Cleared ${clearedCount} completed tasks`);
      }
    }, this.config.cleanupInterval);
  }

  // Shutdown the queue
  async shutdown(): Promise<void> {
    console.log('🔄 Shutting down task queue...');

    if (this.cleanupTimer) clearInterval(this.cleanupTimer);

    // Wait for running tasks to complete (with timeout)
    const runningTaskIds = Array.from(this.runningTasks.keys());
    if (runningTaskIds.length > 0) {
      console.log(`⏳ Waiting for ${runningTaskIds} running tasks to complete...`);
      
      const timeout = new Promise(resolve => setTimeout(resolve, 30000)); // 30 second timeout
      const allTasks = Promise.all(Array.from(this.runningTasks.values()));
      
      await Promise.race([allTasks, timeout]);
    }

    // Clear all data
    this.tasks.clear();
    this.runningTasks.clear();
    this.completedTasks.clear();
    this.workers.clear();
    this.removeAllListeners();

    console.log('🔌 Task queue shutdown complete');
  }
}

// Global task queue instance
export const globalTaskQueue = new TaskQueue({
  maxConcurrency: 3,
  defaultTimeout: 60000, // 1 minute
  defaultMaxRetries: 2,
  enableMetrics: true
});

// Convenience functions for common task operations
export async function queueAnalysisTask(
  owner: string,
  repo: string,
  config: any,
  priority: TaskPriority = 'medium'
): Promise<string> {
  return globalTaskQueue.addTask('analysis', { owner, repo, config }, {
    priority,
    timeout: 5 * 60 * 1000, // 5 minutes
    tags: ['analysis', owner, repo],
    metadata: { repository: `${owner}/${repo}` }
  });
} 