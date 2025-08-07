import { EventEmitter } from 'events';
import { AgentMessage, MessageType, AgentStatus } from '../types/AgentTypes';
import { BaseAgent } from './BaseAgent';

interface MessageRoute {
  from: string;
  to: string | string[];
  messageType: MessageType;
  handler?: (message: AgentMessage) => Promise<void>;
}

interface QueuedMessage {
  message: AgentMessage;
  timestamp: Date;
  retries: number;
  maxRetries: number;
}

export class AgentCommunication extends EventEmitter {
  private static instance: AgentCommunication;
  private agents: Map<string, BaseAgent> = new Map();
  private messageQueue: QueuedMessage[] = [];
  private routes: MessageRoute[] = [];
  private isProcessingQueue = false;

  private constructor() {
    super();
    this.startMessageProcessor();
  }

  static getInstance(): AgentCommunication {
    if (!AgentCommunication.instance) {
      AgentCommunication.instance = new AgentCommunication();
    }
    return AgentCommunication.instance;
  }

  // Agent registration
  registerAgent(agent: BaseAgent): void {
    const agentId = agent.getConfig().id;
    this.agents.set(agentId, agent);

    // Listen to agent events
    agent.on('message:sent', (message: AgentMessage) => {
      this.routeMessage(message);
    });

    agent.on('agent:started', (data) => {
      this.emit('agent:registered', { agentId: data.agentId });
    });

    agent.on('agent:stopped', (data) => {
      this.emit('agent:unregistered', { agentId: data.agentId });
    });

    console.log(`📡 Agent ${agentId} registered for communication`);
  }

  unregisterAgent(agentId: string): void {
    const agent = this.agents.get(agentId);
    if (agent) {
      agent.removeAllListeners();
      this.agents.delete(agentId);
      console.log(`📡 Agent ${agentId} unregistered from communication`);
    }
  }

  // Message routing
  async routeMessage(message: AgentMessage): Promise<void> {
    this.emit('message:routing', message);

    // Handle broadcast messages
    if (Array.isArray(message.to)) {
      for (const recipientId of message.to) {
        const individualMessage: AgentMessage = {
          ...message,
          to: recipientId
        };
        await this.deliverMessage(individualMessage);
      }
    } else if (message.to === '*') {
      // Broadcast to all agents except sender
      for (const [agentId] of this.agents) {
        if (agentId !== message.from) {
          const broadcastMessage: AgentMessage = {
            ...message,
            to: agentId
          };
          await this.deliverMessage(broadcastMessage);
        }
      }
    } else {
      // Direct message
      await this.deliverMessage(message);
    }
  }

  private async deliverMessage(message: AgentMessage): Promise<void> {
    const recipient = this.agents.get(message.to as string);
    
    if (!recipient) {
      console.warn(`📡 Recipient ${message.to} not found for message ${message.id}`);
      this.emit('message:failed', { message, reason: 'recipient_not_found' });
      return;
    }

    try {
      await recipient.receiveMessage(message);
      this.emit('message:delivered', message);
    } catch (error) {
      console.error(`📡 Failed to deliver message ${message.id}:`, error);
      
      // Queue for retry
      this.queueMessage(message, 3);
      this.emit('message:queued', { message, error });
    }
  }

  // Message queuing for reliability
  private queueMessage(message: AgentMessage, maxRetries: number = 3): void {
    const queuedMessage: QueuedMessage = {
      message,
      timestamp: new Date(),
      retries: 0,
      maxRetries
    };

    this.messageQueue.push(queuedMessage);
  }

  private async processMessageQueue(): Promise<void> {
    if (this.isProcessingQueue || this.messageQueue.length === 0) {
      return;
    }

    this.isProcessingQueue = true;

    while (this.messageQueue.length > 0) {
      const queuedMessage = this.messageQueue.shift()!;
      
      try {
        await this.deliverMessage(queuedMessage.message);
        this.emit('message:retry_success', queuedMessage.message);
      } catch (_error) {
        queuedMessage.retries++;
        
        if (queuedMessage.retries < queuedMessage.maxRetries) {
          // Exponential backoff
          const delay = Math.min(1000 * Math.pow(2, queuedMessage.retries), 10000);
          setTimeout(() => {
            this.messageQueue.push(queuedMessage);
          }, delay);
        } else {
          console.error(`📡 Message ${queuedMessage.message.id} failed after ${queuedMessage.maxRetries} retries`);
          this.emit('message:retry_failed', queuedMessage.message);
        }
      }
    }

    this.isProcessingQueue = false;
  }

  // Route management for custom message handling
  addRoute(route: MessageRoute): void {
    this.routes.push(route);
  }

  removeRoute(from: string, to: string, messageType: MessageType): void {
    this.routes = this.routes.filter(route => 
      !(route.from === from && route.to === to && route.messageType === messageType)
    );
  }

  // Coordination helpers
  async broadcastToType(agentType: string, message: Omit<AgentMessage, 'to'>): Promise<void> {
    const recipients = Array.from(this.agents.values())
      .filter(agent => agent.getConfig().type === agentType)
      .map(agent => agent.getConfig().id);

    if (recipients.length === 0) {
      console.warn(`📡 No agents of type ${agentType} found for broadcast`);
      return;
    }

    const broadcastMessage: AgentMessage = {
      ...message,
      to: recipients
    };

    await this.routeMessage(broadcastMessage);
  }

  async sendHealthCheckToAll(): Promise<Map<string, boolean>> {
    const healthResults = new Map<string, boolean>();
    
    for (const [agentId, agent] of this.agents) {
      try {
        const isHealthy = await agent.healthCheck();
        healthResults.set(agentId, isHealthy);
      } catch (error) {
        console.error(`📡 Health check failed for agent ${agentId}:`, error);
        healthResults.set(agentId, false);
      }
    }

    return healthResults;
  }

  // Status monitoring
  getActiveAgents(): string[] {
    return Array.from(this.agents.keys());
  }

  getAgentStatus(agentId: string): AgentStatus | null {
    const agent = this.agents.get(agentId);
    return agent ? agent.getStatus() : null;
  }

  getAllAgentStatuses(): Map<string, AgentStatus> {
    const statuses = new Map<string, AgentStatus>();
    
    for (const [agentId, agent] of this.agents) {
      statuses.set(agentId, agent.getStatus());
    }

    return statuses;
  }

  // Coordination patterns
  async coordinateTaskExecution(
    coordinatorId: string, 
    workerIds: string[], 
    taskData: Record<string, unknown>
  ): Promise<Map<string, Record<string, unknown>>> {
    const results = new Map<string, Record<string, unknown>>();
    
    // Send coordination message to all workers
    const coordinationMessage: AgentMessage = {
      id: `coord-${Date.now()}`,
      from: coordinatorId,
      to: workerIds,
      type: MessageType.COORDINATION,
      payload: {
        action: 'prepare_execution',
        taskData,
        coordinatorId
      },
      timestamp: new Date()
    };

    await this.routeMessage(coordinationMessage);

    // Wait for acknowledgments (simplified implementation)
    return new Promise((resolve) => {
      let acknowledgedWorkers = 0;
      
      const handleAcknowledgment = (message: AgentMessage) => {
        if (message.type === MessageType.COORDINATION && 
            message.payload.action === 'execution_ready') {
          acknowledgedWorkers++;
          results.set(message.from, message.payload.data);
          
          if (acknowledgedWorkers === workerIds.length) {
            this.off('message:delivered', handleAcknowledgment);
            resolve(results);
          }
        }
      };

      this.on('message:delivered', handleAcknowledgment);
      
      // Timeout after 30 seconds
      setTimeout(() => {
        this.off('message:delivered', handleAcknowledgment);
        resolve(results);
      }, 30000);
    });
  }

  // Metrics and monitoring
  getQueueSize(): number {
    return this.messageQueue.length;
  }

  getMessageStats(): {
    totalSent: number;
    totalDelivered: number;
    totalFailed: number;
    queueSize: number;
  } {
    // This would be implemented with actual metrics collection
    return {
      totalSent: 0,
      totalDelivered: 0,
      totalFailed: 0,
      queueSize: this.messageQueue.length
    };
  }

  // Private methods
  private startMessageProcessor(): void {
    // Process message queue every 5 seconds
    setInterval(() => {
      this.processMessageQueue();
    }, 5000);
  }

  // Cleanup
  shutdown(): void {
    this.removeAllListeners();
    this.agents.clear();
    this.messageQueue = [];
    this.routes = [];
    console.log('📡 Agent communication system shut down');
  }

  // Health check and monitoring
  async ping(agentId: string, timeout = 5000): Promise<boolean> {
    try {
      const agent = this.agents.get(agentId);
      if (!agent) return false;
      
      // Send ping message and wait for response
      const pingMessage: AgentMessage = {
        id: `ping-${Date.now()}`,
        from: 'orchestrator',
        to: agentId,
        type: MessageType.HEALTH_CHECK,
        payload: { ping: true },
        timestamp: new Date()
      };
      
      this.emit('message', pingMessage);
      
      // Wait for response with timeout
      return new Promise((resolve) => {
        const timer = setTimeout(() => resolve(false), timeout);
        const handler = (response: AgentMessage) => {
          if (response.from === agentId && response.type === MessageType.HEALTH_CHECK) {
            clearTimeout(timer);
            this.off('message', handler);
            resolve(true);
          }
        };
        this.on('message', handler);
      });
    } catch (error) {
      return false;
    }
  }

  private handleHealthCheck(message: AgentMessage): void {
    const response: AgentMessage = {
      id: `health-response-${Date.now()}`,
      from: 'orchestrator', // Central communication hub
      to: message.from,
      type: MessageType.HEALTH_CHECK,
      payload: { status: 'ok', timestamp: new Date() },
      timestamp: new Date()
    };
    this.emit('message', response);
  }

  // Utility to find an agent's specific channel
  private getAgentChannel(agentId: string): EventEmitter | undefined {
    const agent = this.agents.get(agentId);
    return agent ? this : undefined;
  }

  private setupGlobalEvents(): void {
    this.on('error', (_error: Error) => {
      // Global error handling for the communication channel itself
      console.error('Global communication channel error:', _error);
    });
  }
} 