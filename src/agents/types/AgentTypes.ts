// Core Agent System Types
export interface AgentConfig {
  id: string;
  name: string;
  type: AgentType;
  provider: string;
  model: string;
  maxTokens?: number;
  temperature?: number;
  timeout?: number;
  retries?: number;
  // Advanced agentic capabilities
  agenticCapabilities?: {
    autonomous?: boolean; // Can make decisions independently
    collaborative?: boolean; // Can work with other agents
    adaptive?: boolean; // Can adapt behavior based on feedback
    learning?: boolean; // Can learn from experience
  };
}

export enum AgentType {
  COORDINATOR = 'coordinator',
  CODE_ANALYZER = 'code_analyzer', 
  TEST_GENERATOR = 'test_generator',
  SECURITY_SCANNER = 'security_scanner',
  REPORT_GENERATOR = 'report_generator'
}

export enum AgentStatus {
  IDLE = 'idle',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
  PAUSED = 'paused'
}

export enum TaskPriority {
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3,
  CRITICAL = 4
}

export interface AgentTask {
  id: string;
  type: string;
  priority: TaskPriority;
  payload: Record<string, any>;
  dependencies?: string[];
  assignedAgent?: string;
  status: AgentStatus;
  progress: number;
  startTime?: Date;
  endTime?: Date;
  result?: any;
  error?: string;
}

export interface AgentMessage {
  id: string;
  from: string;
  to: string | string[];
  type: MessageType;
  payload: any;
  timestamp: Date;
}

export enum MessageType {
  TASK_ASSIGNMENT = 'task_assignment',
  TASK_COMPLETION = 'task_completion',
  TASK_RESULT = 'task_result', // For sharing results between agents
  STATUS_UPDATE = 'status_update',
  ERROR_REPORT = 'error_report',
  HEALTH_CHECK = 'health_check',
  COORDINATION = 'coordination'
}

export interface AgentMetrics {
  agentId: string;
  tasksCompleted: number;
  averageExecutionTime: number;
  successRate: number;
  lastActive: Date;
  memoryUsage: number;
  cpuUsage: number;
}

export interface CoordinationResult {
  success: boolean;
  data?: any;
  error?: string;
  metrics: AgentMetrics;
} 