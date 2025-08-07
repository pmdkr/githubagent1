import { EventEmitter } from 'events';
import { AgentTask, AgentStatus, TaskPriority } from '../types/AgentTypes';

interface TaskDependency {
  taskId: string;
  dependsOn: string[];
  dependencyType: 'blocking' | 'soft' | 'conditional';
  condition?: (results: Map<string, unknown>) => boolean;
  timeout?: number; // ms to wait for dependencies
}

interface DependencyNode {
  task: AgentTask;
  dependencies: TaskDependency;
  dependents: string[]; // Tasks that depend on this one
  status: 'waiting' | 'ready' | 'executing' | 'completed' | 'failed' | 'timeout';
  startTime?: Date;
  completionTime?: Date;
  blockingTasks: string[];
}

interface ExecutionGraph {
  nodes: Map<string, DependencyNode>;
  rootTasks: string[]; // Tasks with no dependencies
  leafTasks: string[]; // Tasks with no dependents
  levels: string[][]; // Tasks grouped by execution level
}

export class TaskDependencyManager extends EventEmitter {
  private executionGraph: ExecutionGraph;
  private taskResults: Map<string, unknown> = new Map();
  private dependencyTimeouts: Map<string, NodeJS.Timeout> = new Map();
  private maxRetries: number = 3;
  private retryDelays: number[] = [1000, 2000, 5000]; // Progressive delay

  constructor() {
    super();
    this.executionGraph = {
      nodes: new Map(),
      rootTasks: [],
      leafTasks: [],
      levels: []
    };
  }

  // Add task with dependencies
  addTask(task: AgentTask, dependencies: Partial<TaskDependency> = {}): void {
    const taskDependency: TaskDependency = {
      taskId: task.id,
      dependsOn: dependencies.dependsOn || [],
      dependencyType: dependencies.dependencyType || 'blocking',
      condition: dependencies.condition,
      timeout: dependencies.timeout || 300000 // 5 minutes default
    };

    const node: DependencyNode = {
      task,
      dependencies: taskDependency,
      dependents: [],
      status: taskDependency.dependsOn.length === 0 ? 'ready' : 'waiting',
      blockingTasks: [...taskDependency.dependsOn]
    };

    this.executionGraph.nodes.set(task.id, node);

    // Update dependent relationships
    for (const depTaskId of taskDependency.dependsOn) {
      const depNode = this.executionGraph.nodes.get(depTaskId);
      if (depNode) {
        depNode.dependents.push(task.id);
      }
    }

    // Set up timeout for waiting tasks
    if (node.status === 'waiting' && taskDependency.timeout) {
      this.setDependencyTimeout(task.id, taskDependency.timeout);
    }

    this.rebuildExecutionLevels();
    
    console.log(`📋 Task ${task.id} added with ${taskDependency.dependsOn.length} dependencies`);
    this.emit('task:added', { taskId: task.id, dependencies: taskDependency });
  }

  // Remove task and update dependencies
  removeTask(taskId: string): boolean {
    const node = this.executionGraph.nodes.get(taskId);
    if (!node) return false;

    // Clear any pending timeouts
    this.clearDependencyTimeout(taskId);

    // Update dependent tasks
    for (const dependentId of node.dependents) {
      const dependentNode = this.executionGraph.nodes.get(dependentId);
      if (dependentNode) {
        dependentNode.blockingTasks = dependentNode.blockingTasks.filter(id => id !== taskId);
        dependentNode.dependencies.dependsOn = dependentNode.dependencies.dependsOn.filter(id => id !== taskId);
        
        // Check if dependent becomes ready
        if (dependentNode.blockingTasks.length === 0 && dependentNode.status === 'waiting') {
          this.updateTaskStatus(dependentId, 'ready');
        }
      }
    }

    // Remove from nodes
    this.executionGraph.nodes.delete(taskId);
    this.taskResults.delete(taskId);

    this.rebuildExecutionLevels();
    
    console.log(`📋 Task ${taskId} removed from dependency graph`);
    this.emit('task:removed', { taskId });
    
    return true;
  }

  // Update task status and propagate changes
  updateTaskStatus(taskId: string, status: DependencyNode['status'], result?: unknown): void {
    const node = this.executionGraph.nodes.get(taskId);
    if (!node) return;

    const oldStatus = node.status;
    node.status = status;

    switch (status) {
      case 'executing':
        node.startTime = new Date();
        this.clearDependencyTimeout(taskId);
        break;

      case 'completed':
        node.completionTime = new Date();
        if (result !== undefined) {
          this.taskResults.set(taskId, result);
        }
        this.processDependentTasks(taskId);
        break;

      case 'failed':
        node.completionTime = new Date();
        this.handleTaskFailure(taskId);
        break;

      case 'timeout':
        this.handleTaskTimeout(taskId);
        break;
    }

    console.log(`📋 Task ${taskId} status: ${oldStatus} → ${status}`);
    this.emit('task:status_changed', { taskId, oldStatus, newStatus: status, result });
  }

  // Get ready tasks for execution
  getReadyTasks(): AgentTask[] {
    const readyTasks: AgentTask[] = [];
    
    for (const [taskId, node] of this.executionGraph.nodes) {
      if (node.status === 'ready') {
        // Double-check dependencies for conditional tasks
        if (this.validateTaskDependencies(taskId)) {
          readyTasks.push(node.task);
        }
      }
    }

    // Sort by priority
    return readyTasks.sort((a, b) => {
      const priorityOrder = {
        [TaskPriority.CRITICAL]: 0,
        [TaskPriority.HIGH]: 1,
        [TaskPriority.MEDIUM]: 2,
        [TaskPriority.LOW]: 3
      };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }

  // Validate task dependencies
  private validateTaskDependencies(taskId: string): boolean {
    const node = this.executionGraph.nodes.get(taskId);
    if (!node) return false;

    // Check blocking dependencies
    for (const depTaskId of node.dependencies.dependsOn) {
      const depNode = this.executionGraph.nodes.get(depTaskId);
      if (!depNode || depNode.status !== 'completed') {
        return false;
      }
    }

    // Check conditional dependencies
    if (node.dependencies.condition) {
      const dependencyResults = new Map<string, unknown>();
      for (const depTaskId of node.dependencies.dependsOn) {
        const result = this.taskResults.get(depTaskId);
        dependencyResults.set(depTaskId, result);
      }
      
      return node.dependencies.condition(dependencyResults);
    }

    return true;
  }

  // Process tasks that depend on the completed task
  private processDependentTasks(completedTaskId: string): void {
    const completedNode = this.executionGraph.nodes.get(completedTaskId);
    if (!completedNode) return;

    for (const dependentId of completedNode.dependents) {
      const dependentNode = this.executionGraph.nodes.get(dependentId);
      if (!dependentNode || dependentNode.status !== 'waiting') continue;

      // Remove from blocking tasks
      dependentNode.blockingTasks = dependentNode.blockingTasks.filter(id => id !== completedTaskId);

      // Check if all dependencies are satisfied
      if (dependentNode.blockingTasks.length === 0) {
        if (this.validateTaskDependencies(dependentId)) {
          this.updateTaskStatus(dependentId, 'ready');
        }
      }
    }
  }

  // Handle task failure and propagate to dependents
  private handleTaskFailure(failedTaskId: string): void {
    const failedNode = this.executionGraph.nodes.get(failedTaskId);
    if (!failedNode) return;

    // Handle based on dependency type
    for (const dependentId of failedNode.dependents) {
      const dependentNode = this.executionGraph.nodes.get(dependentId);
      if (!dependentNode) continue;

      switch (dependentNode.dependencies.dependencyType) {
        case 'blocking':
          // Fail dependent tasks
          this.updateTaskStatus(dependentId, 'failed');
          this.emit('dependency:cascade_failure', { 
            failedTask: failedTaskId, 
            affectedTask: dependentId 
          });
          break;

        case 'soft':
          // Continue with soft dependencies, just remove blocking
          dependentNode.blockingTasks = dependentNode.blockingTasks.filter(id => id !== failedTaskId);
          if (dependentNode.blockingTasks.length === 0 && dependentNode.status === 'waiting') {
            this.updateTaskStatus(dependentId, 'ready');
          }
          break;

        case 'conditional':
          // Let conditional logic handle the failure
          if (this.validateTaskDependencies(dependentId)) {
            this.updateTaskStatus(dependentId, 'ready');
          }
          break;
      }
    }
  }

  // Handle task timeout
  private handleTaskTimeout(timedOutTaskId: string): void {
    console.warn(`⏰ Task ${timedOutTaskId} timed out waiting for dependencies`);
    
    const node = this.executionGraph.nodes.get(timedOutTaskId);
    if (!node) return;

    // For soft dependencies, proceed anyway
    if (node.dependencies.dependencyType === 'soft') {
      this.updateTaskStatus(timedOutTaskId, 'ready');
      this.emit('dependency:timeout_recovered', { taskId: timedOutTaskId });
    } else {
      this.emit('dependency:timeout_failed', { taskId: timedOutTaskId });
    }
  }

  // Set dependency timeout
  private setDependencyTimeout(taskId: string, timeout: number): void {
    this.clearDependencyTimeout(taskId);
    
    const timer = setTimeout(() => {
      this.updateTaskStatus(taskId, 'timeout');
    }, timeout);
    
    this.dependencyTimeouts.set(taskId, timer);
  }

  // Clear dependency timeout
  private clearDependencyTimeout(taskId: string): void {
    const timer = this.dependencyTimeouts.get(taskId);
    if (timer) {
      clearTimeout(timer);
      this.dependencyTimeouts.delete(taskId);
    }
  }

  // Rebuild execution levels for visualization and optimization
  private rebuildExecutionLevels(): void {
    const levels: string[][] = [];
    const visited = new Set<string>();
    const inProgress = new Set<string>();

    // Find root tasks (no dependencies)
    this.executionGraph.rootTasks = Array.from(this.executionGraph.nodes.keys()).filter(taskId => {
      const node = this.executionGraph.nodes.get(taskId);
      return node && node.dependencies.dependsOn.length === 0;
    });

    // Find leaf tasks (no dependents)
    this.executionGraph.leafTasks = Array.from(this.executionGraph.nodes.keys()).filter(taskId => {
      const node = this.executionGraph.nodes.get(taskId);
      return node && node.dependents.length === 0;
    });

    // Build levels using topological sort
    const buildLevel = (taskIds: string[], level: number) => {
      if (taskIds.length === 0) return;
      
      if (!levels[level]) levels[level] = [];
      
      const nextLevelTasks = new Set<string>();
      
      for (const taskId of taskIds) {
        if (visited.has(taskId)) continue;
        
        const node = this.executionGraph.nodes.get(taskId);
        if (!node) continue;
        
        // Check if all dependencies are in previous levels
        const canAddToLevel = node.dependencies.dependsOn.every(depId => visited.has(depId));
        
        if (canAddToLevel) {
          levels[level].push(taskId);
          visited.add(taskId);
          
          // Add dependents to next level candidates
          for (const dependentId of node.dependents) {
            nextLevelTasks.add(dependentId);
          }
        }
      }
      
      // Recursively build next level
      if (nextLevelTasks.size > 0) {
        buildLevel(Array.from(nextLevelTasks), level + 1);
      }
    };

    buildLevel(this.executionGraph.rootTasks, 0);
    this.executionGraph.levels = levels;
    
    console.log(`📋 Execution graph rebuilt: ${levels.length} levels, ${this.executionGraph.nodes.size} tasks`);
  }

  // Get execution graph for visualization
  getExecutionGraph(): {
    nodes: Array<{
      taskId: string;
      task: AgentTask;
      status: string;
      dependencies: string[];
      dependents: string[];
      level: number;
    }>;
    levels: string[][];
    rootTasks: string[];
    leafTasks: string[];
    metrics: {
      totalTasks: number;
      readyTasks: number;
      executingTasks: number;
      completedTasks: number;
      failedTasks: number;
      waitingTasks: number;
    };
  } {
    const nodes = Array.from(this.executionGraph.nodes.entries()).map(([taskId, node]) => {
      // Find level
      let level = -1;
      for (let i = 0; i < this.executionGraph.levels.length; i++) {
        if (this.executionGraph.levels[i].includes(taskId)) {
          level = i;
          break;
        }
      }

      return {
        taskId,
        task: node.task,
        status: node.status,
        dependencies: node.dependencies.dependsOn,
        dependents: node.dependents,
        level
      };
    });

    // Calculate metrics
    const statusCounts = nodes.reduce((acc, node) => {
      acc[node.status] = (acc[node.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      nodes,
      levels: this.executionGraph.levels,
      rootTasks: this.executionGraph.rootTasks,
      leafTasks: this.executionGraph.leafTasks,
      metrics: {
        totalTasks: nodes.length,
        readyTasks: statusCounts.ready || 0,
        executingTasks: statusCounts.executing || 0,
        completedTasks: statusCounts.completed || 0,
        failedTasks: statusCounts.failed || 0,
        waitingTasks: statusCounts.waiting || 0
      }
    };
  }

  // Get task results
  getTaskResult(taskId: string): unknown {
    return this.taskResults.get(taskId);
  }

  getTaskResults(): Map<string, unknown> {
    return new Map(this.taskResults);
  }

  // Dependency analysis
  analyzeDependencies(taskId: string): {
    criticalPath: string[];
    estimatedCompletionTime: number;
    blockedBy: string[];
    blocking: string[];
    riskLevel: 'low' | 'medium' | 'high';
  } {
    const node = this.executionGraph.nodes.get(taskId);
    if (!node) {
      throw new Error(`Task ${taskId} not found in dependency graph`);
    }

    // Find critical path (longest dependency chain)
    const criticalPath = this.findCriticalPath(taskId);
    
    // Estimate completion time based on average task duration
    const avgTaskDuration = 60000; // 1 minute default
    const estimatedCompletionTime = criticalPath.length * avgTaskDuration;
    
    // Find blocking and blocked tasks
    const blockedBy = [...node.dependencies.dependsOn];
    const blocking = [...node.dependents];
    
    // Calculate risk level
    const riskLevel = this.calculateRiskLevel(taskId);

    return {
      criticalPath,
      estimatedCompletionTime,
      blockedBy,
      blocking,
      riskLevel
    };
  }

  private findCriticalPath(taskId: string): string[] {
    const visited = new Set<string>();
    const path: string[] = [];
    
    const dfs = (currentTaskId: string): number => {
      if (visited.has(currentTaskId)) return 0;
      visited.add(currentTaskId);
      
      const node = this.executionGraph.nodes.get(currentTaskId);
      if (!node) return 0;
      
      let maxDepth = 0;
      let criticalDep = '';
      
      for (const depId of node.dependencies.dependsOn) {
        const depth = dfs(depId);
        if (depth > maxDepth) {
          maxDepth = depth;
          criticalDep = depId;
        }
      }
      
      if (criticalDep) {
        path.unshift(criticalDep);
      }
      
      return maxDepth + 1;
    };
    
    dfs(taskId);
    path.push(taskId);
    
    return path;
  }

  private calculateRiskLevel(taskId: string): 'low' | 'medium' | 'high' {
    const node = this.executionGraph.nodes.get(taskId);
    if (!node) return 'low';
    
    const dependencyCount = node.dependencies.dependsOn.length;
    const dependentCount = node.dependents.length;
    const hasComplexDependencies = node.dependencies.dependencyType === 'conditional';
    
    if (dependencyCount > 3 || dependentCount > 5 || hasComplexDependencies) {
      return 'high';
    } else if (dependencyCount > 1 || dependentCount > 2) {
      return 'medium';
    }
    
    return 'low';
  }

  // Cleanup
  shutdown(): void {
    // Clear all timeouts
    for (const timer of this.dependencyTimeouts.values()) {
      clearTimeout(timer);
    }
    this.dependencyTimeouts.clear();
    
    this.removeAllListeners();
    this.executionGraph.nodes.clear();
    this.taskResults.clear();
    
    console.log('📋 Task dependency manager shut down');
  }
} 