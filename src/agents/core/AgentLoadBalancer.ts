import { EventEmitter } from 'events';
import { BaseAgent } from './BaseAgent';
import { AgentTask, AgentStatus, AgentType } from '../types/AgentTypes';

interface LoadBalancingConfig {
  maxConcurrentTasks: number;
  priorityWeights: {
    performance: number;    // 0.4 - Agent success rate and speed
    availability: number;   // 0.3 - Current workload
    suitability: number;   // 0.3 - Agent type match and capabilities
  };
  rebalanceInterval: number; // ms
  healthCheckWeight: number;
}

interface AgentLoad {
  agentId: string;
  currentTasks: number;
  maxCapacity: number;
  utilizationRate: number; // 0-1
  averageTaskTime: number; // ms
  successRate: number; // 0-1
  lastAssignment: Date;
  healthScore: number; // 0-1
}

interface LoadBalancingStrategy {
  name: string;
  selectAgent(candidates: BaseAgent[], task: AgentTask): BaseAgent | null;
  description: string;
}

export class AgentLoadBalancer extends EventEmitter {
  private agents: Map<string, BaseAgent> = new Map();
  private agentLoads: Map<string, AgentLoad> = new Map();
  private config: LoadBalancingConfig;
  private strategies: Map<string, LoadBalancingStrategy> = new Map();
  private currentStrategy: string = 'adaptive';
  private rebalanceTimer: NodeJS.Timeout | null = null;

  constructor(config: Partial<LoadBalancingConfig> = {}) {
    super();
    
    this.config = {
      maxConcurrentTasks: 3,
      priorityWeights: {
        performance: 0.4,
        availability: 0.3,
        suitability: 0.3
      },
      rebalanceInterval: 30000, // 30 seconds
      healthCheckWeight: 0.2,
      ...config
    };

    this.initializeStrategies();
    this.startRebalancer();
  }

  // Agent registration and management
  registerAgent(agent: BaseAgent): void {
    const agentId = agent.getConfig().id;
    this.agents.set(agentId, agent);
    
    // Initialize load tracking
    this.agentLoads.set(agentId, {
      agentId,
      currentTasks: 0,
      maxCapacity: this.config.maxConcurrentTasks,
      utilizationRate: 0,
      averageTaskTime: 0,
      successRate: 1.0,
      lastAssignment: new Date(),
      healthScore: 1.0
    });

    // Listen to agent events for load tracking
    agent.on('task:assigned', () => this.updateAgentLoad(agentId, 'task_assigned'));
    agent.on('task:completed', (data) => this.updateAgentLoad(agentId, 'task_completed', data));
    agent.on('task:failed', (data) => this.updateAgentLoad(agentId, 'task_failed', data));

    console.log(`⚖️ Agent ${agentId} registered with load balancer`);
  }

  unregisterAgent(agentId: string): void {
    this.agents.delete(agentId);
    this.agentLoads.delete(agentId);
    console.log(`⚖️ Agent ${agentId} unregistered from load balancer`);
  }

  // Core load balancing - assign task to best available agent
  assignTask(task: AgentTask): BaseAgent | null {
    const strategy = this.strategies.get(this.currentStrategy);
    if (!strategy) {
      console.error(`❌ Load balancing strategy '${this.currentStrategy}' not found`);
      return null;
    }

    // Get candidates based on task requirements
    const candidates = this.getCandidateAgents(task);
    if (candidates.length === 0) {
      console.warn(`⚠️ No suitable agents available for task ${task.id}`);
      return null;
    }

    // Apply load balancing strategy
    const selectedAgent = strategy.selectAgent(candidates, task);
    
    if (selectedAgent) {
      this.emit('task:assigned', {
        taskId: task.id,
        agentId: selectedAgent.getConfig().id,
        strategy: this.currentStrategy,
        candidateCount: candidates.length
      });
    }

    return selectedAgent;
  }

  // Get agents suitable for the task type
  private getCandidateAgents(task: AgentTask): BaseAgent[] {
    const taskTypeMapping: Record<string, AgentType[]> = {
      'code_analysis': [AgentType.CODE_ANALYZER],
      'test_generation': [AgentType.TEST_GENERATOR],
      'security_scan': [AgentType.SECURITY_SCANNER],
      'report_generation': [AgentType.REPORT_GENERATOR]
    };

    const requiredTypes = taskTypeMapping[task.type] || [];
    if (requiredTypes.length === 0) return [];

    return Array.from(this.agents.values()).filter(agent => {
      const agentType = agent.getConfig().type;
      const load = this.agentLoads.get(agent.getConfig().id);
      
      return requiredTypes.includes(agentType) &&
             agent.getStatus() === AgentStatus.IDLE &&
             load && load.utilizationRate < 1.0 &&
             load.healthScore > 0.5;
    });
  }

  // Load balancing strategies
  private initializeStrategies(): void {
    // 1. Round Robin Strategy
    this.strategies.set('round_robin', {
      name: 'Round Robin',
      description: 'Distributes tasks evenly across all available agents',
      selectAgent: (candidates: BaseAgent[]) => {
        if (candidates.length === 0) return null;
        
        // Find agent with lowest recent assignment count
        let minAssignments = Infinity;
        let selectedAgent: BaseAgent | null = null;
        
        for (const agent of candidates) {
          const load = this.agentLoads.get(agent.getConfig().id);
          if (load && load.currentTasks < minAssignments) {
            minAssignments = load.currentTasks;
            selectedAgent = agent;
          }
        }
        
        return selectedAgent;
      }
    });

    // 2. Performance-Based Strategy
    this.strategies.set('performance', {
      name: 'Performance Based',
      description: 'Prioritizes agents with best performance metrics',
      selectAgent: (candidates: BaseAgent[]) => {
        if (candidates.length === 0) return null;
        
        let bestScore = -1;
        let selectedAgent: BaseAgent | null = null;
        
        for (const agent of candidates) {
          const load = this.agentLoads.get(agent.getConfig().id);
          if (!load) continue;
          
          // Calculate performance score
          const performanceScore = (load.successRate * 0.6) + 
                                 ((10000 - Math.min(load.averageTaskTime, 10000)) / 10000 * 0.4);
          
          if (performanceScore > bestScore) {
            bestScore = performanceScore;
            selectedAgent = agent;
          }
        }
        
        return selectedAgent;
      }
    });

    // 3. Adaptive Strategy (Combines multiple factors)
    this.strategies.set('adaptive', {
      name: 'Adaptive',
      description: 'Balances performance, availability, and suitability factors',
      selectAgent: (candidates: BaseAgent[], task: AgentTask) => {
        if (candidates.length === 0) return null;
        
        let bestScore = -1;
        let selectedAgent: BaseAgent | null = null;
        
        for (const agent of candidates) {
          const load = this.agentLoads.get(agent.getConfig().id);
          if (!load) continue;
          
          // Calculate composite score
          const performanceScore = (load.successRate * 0.7) + 
                                 ((10000 - Math.min(load.averageTaskTime, 10000)) / 10000 * 0.3);
          
          const availabilityScore = 1 - load.utilizationRate;
          
          const suitabilityScore = this.calculateSuitabilityScore(agent, task);
          
          const compositeScore = 
            (performanceScore * this.config.priorityWeights.performance) +
            (availabilityScore * this.config.priorityWeights.availability) +
            (suitabilityScore * this.config.priorityWeights.suitability) +
            (load.healthScore * this.config.healthCheckWeight);
            
          if (compositeScore > bestScore) {
            bestScore = compositeScore;
            selectedAgent = agent;
          }
        }
        
        return selectedAgent;
      }
    });

    // 4. Least Loaded Strategy
    this.strategies.set('least_loaded', {
      name: 'Least Loaded',
      description: 'Assigns tasks to agents with lowest current workload',
      selectAgent: (candidates: BaseAgent[]) => {
        if (candidates.length === 0) return null;
        
        let lowestUtilization = Infinity;
        let selectedAgent: BaseAgent | null = null;
        
        for (const agent of candidates) {
          const load = this.agentLoads.get(agent.getConfig().id);
          if (load && load.utilizationRate < lowestUtilization) {
            lowestUtilization = load.utilizationRate;
            selectedAgent = agent;
          }
        }
        
        return selectedAgent;
      }
    });
  }

  private calculateSuitabilityScore(agent: BaseAgent, _task: AgentTask): number {
    // In a more advanced system, this could check for specific model capabilities,
    // data locality, or other fine-grained suitability factors.
    // For now, we assume if the agent type matches, it's 100% suitable.
    return agent.getConfig().type ? 1.0 : 0.0;
  }

  // Update agent load tracking
  private updateAgentLoad(agentId: string, event: string, data?: Record<string, unknown>): void {
    const load = this.agentLoads.get(agentId);
    if (!load) return;

    switch (event) {
      case 'task_assigned':
        load.currentTasks++;
        load.lastAssignment = new Date();
        load.utilizationRate = load.currentTasks / load.maxCapacity;
        break;
        
      case 'task_completed':
        load.currentTasks = Math.max(0, load.currentTasks - 1);
        load.utilizationRate = load.currentTasks / load.maxCapacity;
        
        // Update performance metrics
        if (data?.startTime && data?.endTime) {
          const startTime = data.startTime as Date;
          const endTime = data.endTime as Date;
          const taskDuration = endTime.getTime() - startTime.getTime();
          load.averageTaskTime = (load.averageTaskTime + taskDuration) / 2;
        }
        
        // Update success rate (moving average)
        load.successRate = (load.successRate * 0.8) + (1.0 * 0.2);
        break;
        
      case 'task_failed':
        load.currentTasks = Math.max(0, load.currentTasks - 1);
        load.utilizationRate = load.currentTasks / load.maxCapacity;
        
        // Update success rate (moving average)
        load.successRate = (load.successRate * 0.8) + (0.0 * 0.2);
        break;
    }

    this.emit('load:updated', { agentId, load: { ...load } });
  }

  // Periodic rebalancing
  private startRebalancer(): void {
    this.rebalanceTimer = setInterval(() => {
      this.performRebalancing();
    }, this.config.rebalanceInterval);
  }

  private async performRebalancing(): Promise<void> {
    // Check for overloaded agents and rebalance if needed
    const overloadedAgents = Array.from(this.agentLoads.values())
      .filter(load => load.utilizationRate > 0.8);
      
    const underloadedAgents = Array.from(this.agentLoads.values())
      .filter(load => load.utilizationRate < 0.3);
      
    if (overloadedAgents.length > 0 && underloadedAgents.length > 0) {
      console.log(`⚖️ Rebalancing: ${overloadedAgents.length} overloaded, ${underloadedAgents.length} underloaded agents`);
      
      this.emit('rebalance:started', {
        overloaded: overloadedAgents.map(a => a.agentId),
        underloaded: underloadedAgents.map(a => a.agentId)
      });
      
      // Note: Actual task migration would be implemented based on orchestrator integration
      // For now, this serves as monitoring and alerting
    }

    // Update health scores based on recent performance
    await this.updateHealthScores();
  }

  private async updateHealthScores(): Promise<void> {
    for (const [agentId, load] of this.agentLoads) {
      const agent = this.agents.get(agentId);
      if (!agent) continue;
      
      try {
        const isHealthy = await agent.healthCheck();
        const healthScore = isHealthy ? 1.0 : 0.0;
        
        // Smooth health score updates
        load.healthScore = (load.healthScore * 0.7) + (healthScore * 0.3);
        
      } catch (error) {
        console.error(`❌ Health check failed for agent ${agentId}:`, error);
        load.healthScore = (load.healthScore * 0.7) + (0.0 * 0.3);
      }
    }
  }

  // Strategy management
  setStrategy(strategyName: string): boolean {
    if (this.strategies.has(strategyName)) {
      this.currentStrategy = strategyName;
      console.log(`⚖️ Load balancing strategy changed to: ${strategyName}`);
      this.emit('strategy:changed', { strategy: strategyName });
      return true;
    }
    return false;
  }

  getAvailableStrategies(): { name: string; description: string }[] {
    return Array.from(this.strategies.values()).map(strategy => ({
      name: strategy.name,
      description: strategy.description
    }));
  }

  // Monitoring and metrics
  getLoadMetrics(): {
    totalAgents: number;
    activeAgents: number;
    averageUtilization: number;
    agentLoads: AgentLoad[];
    currentStrategy: string;
  } {
    const loads = Array.from(this.agentLoads.values());
    const activeAgents = loads.filter(load => load.currentTasks > 0).length;
    const averageUtilization = loads.length > 0 
      ? loads.reduce((sum, load) => sum + load.utilizationRate, 0) / loads.length 
      : 0;

    return {
      totalAgents: this.agents.size,
      activeAgents,
      averageUtilization,
      agentLoads: loads,
      currentStrategy: this.currentStrategy
    };
  }

  // Cleanup
  shutdown(): void {
    if (this.rebalanceTimer) {
      clearInterval(this.rebalanceTimer);
      this.rebalanceTimer = null;
    }
    
    this.removeAllListeners();
    this.agents.clear();
    this.agentLoads.clear();
    
    console.log('⚖️ Load balancer shut down');
  }
} 