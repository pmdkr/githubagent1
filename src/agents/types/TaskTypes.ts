import { TaskPriority } from './AgentTypes';

// Analysis Task Definitions
export interface AnalysisConfig {
  // Repository information
  repositoryId?: string;
  repositoryUrl?: string; // Added for direct URL support
  owner?: string;
  repo?: string;
  branch?: string;
  
  // Analysis settings
  scope?: AnalysisScope;
  depth?: AnalysisDepth;
  analysisType: string;
  analysisDepth: AnalysisDepth; // Added for consistency with API
  options?: AnalysisOptions;
  
  // Focus areas for targeted analysis
  focusAreas?: ('security' | 'performance' | 'bugs' | 'style' | 'tests' | 'documentation')[];
  customRules?: string[];
  
  // Agentic behavior configuration
  autonomous?: boolean; // Enable autonomous decision making
  adaptiveScheduling?: boolean; // Let agents adapt their scheduling
  crossAgentLearning?: boolean; // Enable agents to learn from each other
  
  // User preferences and AI configuration
  userPreferences?: {
    userId: string;
    aiProvider?: 'openai' | 'claude' | 'gemini' | 'groq';
    aiModel?: string;
    userApiKey?: string; // User-provided API key for privacy
    temperature?: number;
    maxTokens?: number;
  };
  
  // Advanced agentic features
  agenticFeatures?: {
    enableCollaboration?: boolean; // Agents can collaborate on complex tasks
    enableLearning?: boolean; // Agents learn from previous analyses
    enableOptimization?: boolean; // Agents optimize their own performance
    enableFailover?: boolean; // Automatic failover between providers
  };
}

export enum AnalysisScope {
  FULL_REPOSITORY = 'full_repository',
  CHANGED_FILES = 'changed_files',
  SPECIFIC_FILES = 'specific_files',
  PULL_REQUEST = 'pull_request'
}

export enum AnalysisDepth {
  QUICK = 'quick',        // Fast analysis, basic checks
  STANDARD = 'standard',  // Comprehensive analysis
  THOROUGH = 'thorough'   // Deep analysis with extensive checks
}

export interface AnalysisOptions {
  includeTests?: boolean;
  includeDependencies?: boolean;
  includeDocumentation?: boolean;
  excludePatterns?: string[];
  customRules?: string[];
}

// Code Analysis Task
export interface CodeAnalysisTask {
  type: 'code_analysis';
  priority: TaskPriority;
  config: AnalysisConfig;
  targets: {
    files: string[];
    languages: string[];
  };
}

export interface CodeQualityResult {
  score: number;
  issues: CodeIssue[];
  metrics: CodeMetrics;
  suggestions: string[];
}

export interface CodeIssue {
  id: string;
  type: 'error' | 'warning' | 'info';
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  message: string;
  file: string;
  line: number;
  column?: number;
  rule: string;
  fixable: boolean;
  suggestion?: string;
}

export interface CodeMetrics {
  linesOfCode: number;
  complexity: number;
  maintainability: number;
  testCoverage: number;
  duplication: number;
}

// Test Generation Task
export interface TestGenerationTask {
  type: 'test_generation';
  priority: TaskPriority;
  config: AnalysisConfig;
  targets: {
    functions: string[];
    classes: string[];
    modules: string[];
  };
}

export interface TestGenerationResult {
  testsGenerated: number;
  coverageImprovement: number;
  testFiles: GeneratedTestFile[];
  executionResults?: TestExecutionResult;
}

export interface GeneratedTestFile {
  path: string;
  content: string;
  testCount: number;
  framework: string;
}

export interface TestExecutionResult {
  passed: number;
  failed: number;
  skipped: number;
  coverage: number;
  duration: number;
}

// Security Scanning Task
export interface SecurityScanTask {
  type: 'security_scan';
  priority: TaskPriority;
  config: AnalysisConfig;
  scanTypes: SecurityScanType[];
}

export enum SecurityScanType {
  VULNERABILITY_SCAN = 'vulnerability_scan',
  DEPENDENCY_AUDIT = 'dependency_audit',
  SECRET_DETECTION = 'secret_detection',
  COMPLIANCE_CHECK = 'compliance_check'
}

export interface SecurityScanResult {
  score: number;
  vulnerabilities: SecurityVulnerability[];
  dependencies: DependencyIssue[];
  secrets: SecretDetection[];
  compliance: ComplianceResult[];
}

export interface SecurityVulnerability {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  description: string;
  file: string;
  line?: number;
  cwe?: string;
  cvss?: number;
  recommendation: string;
}

export interface DependencyIssue {
  package: string;
  version: string;
  vulnerability: string;
  severity: string;
  patchAvailable: boolean;
  recommendation: string;
}

export interface SecretDetection {
  type: string;
  file: string;
  line: number;
  confidence: number;
  masked: string;
}

export interface ComplianceResult {
  standard: string;
  passed: boolean;
  issues: string[];
}

// Report Generation Task
export interface ReportGenerationTask {
  type: 'report_generation';
  priority: TaskPriority;
  config: AnalysisConfig;
  results: {
    codeQuality?: CodeQualityResult;
    testGeneration?: TestGenerationResult;
    security?: SecurityScanResult;
  };
  format: ReportFormat[];
}

export enum ReportFormat {
  HTML = 'html',
  PDF = 'pdf',
  JSON = 'json',
  MARKDOWN = 'markdown'
}

export interface ReportResult {
  summary: AnalysisSummary;
  reports: GeneratedReport[];
  actionItems: ActionItem[];
}

export interface AnalysisSummary {
  overallScore: number;
  issuesFound: number;
  criticalIssues: number;
  testsGenerated: number;
  vulnerabilities: number;
  recommendations: number;
  analysisTime: number;
}

export interface GeneratedReport {
  format: ReportFormat;
  filename: string;
  content: string | Buffer;
  size: number;
}

export interface ActionItem {
  id: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  title: string;
  description: string;
  effort: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  files?: string[];
} 