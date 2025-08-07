import { BaseAgent } from '../core/BaseAgent';
import { 
  AgentConfig, 
  AgentTask, 
  CoordinationResult, 
  AgentType,
  TaskPriority,
  AgentStatus
} from '../types/AgentTypes';
import { createRepositoryAnalyzer, RepositoryFile, RepositoryStructure } from '@/lib/repository-analyzer';

// Repository Intelligence Types
export interface RepositoryProfile {
  domain: 'web-app' | 'api-service' | 'library' | 'data-science' | 'mobile-app' | 'desktop-app' | 'cli-tool' | 'unknown';
  complexity: 'simple' | 'moderate' | 'complex' | 'enterprise';
  technologies: TechnologyStack;
  architecture: ArchitecturePattern;
  criticalPaths: string[];
  riskAreas: RiskAssessment[];
  recommendedAnalysis: AnalysisType[];
  qualityIndicators: QualityIndicators;
}

export interface TechnologyStack {
  primaryLanguage: string;
  frameworks: string[];
  databases: string[];
  buildTools: string[];
  testingFrameworks: string[];
  deployment: string[];
  hasDocumentation: boolean;
  packageManager: string | null;
}

export interface ArchitecturePattern {
  type: 'mvc' | 'microservices' | 'monolith' | 'serverless' | 'spa' | 'ssr' | 'static' | 'unknown';
  layers: string[];
  componentStructure: 'modular' | 'monolithic' | 'mixed';
  designPatterns: string[];
}

export interface RiskAssessment {
  area: string;
  risk: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  recommendation: string;
}

export interface QualityIndicators {
  hasTests: boolean;
  testCoverage: 'none' | 'low' | 'medium' | 'high';
  hasLinting: boolean;
  hasTypeChecking: boolean;
  hasCI: boolean;
  codeComplexity: 'low' | 'medium' | 'high';
  maintainabilityIndex: number;
}

export type AnalysisType = 
  | 'security-focus' 
  | 'performance-focus' 
  | 'quality-focus' 
  | 'testing-focus' 
  | 'architecture-focus'
  | 'documentation-focus'
  | 'accessibility-focus';

// Dynamic Workflow Types
export interface WorkflowPlan {
  id: string;
  repositoryProfile: RepositoryProfile;
  tasks: DynamicAgentTask[];
  estimatedDuration: number;
  priorityOrder: string[];
  parallelizable: string[][];
  dependencies: Record<string, string[]>;
}

export interface DynamicAgentTask extends AgentTask {
  agentType: AgentType;
  reasoning: string;
  context: Record<string, any>;
  adaptiveParameters: Record<string, any>;
  estimatedDuration: number;
}

// Supervisor Decision Making
export interface AnalysisDecision {
  decision: string;
  reasoning: string;
  confidence: number;
  alternatives: string[];
  impactAssessment: string;
}

/**
 * SupervisorAgent - Intelligent orchestrator for adaptive workflow generation
 * 
 * This agent acts as the "brain" of the system, analyzing repositories and
 * generating custom workflows based on intelligent analysis of:
 * - Repository structure and complexity
 * - Technology stack and architecture patterns
 * - Quality indicators and risk assessments
 * - Historical analysis patterns and optimizations
 * 
 * Key capabilities:
 * - Deep semantic repository analysis
 * - Dynamic workflow generation
 * - Intelligent task prioritization
 * - Risk-based analysis focus
 * - Adaptive parameter tuning
 */
export class SupervisorAgent extends BaseAgent {
  private repositoryAnalyzer: any;
  private decisionHistory: AnalysisDecision[] = [];
  
  constructor(config: AgentConfig) {
    super({
      ...config,
      type: AgentType.COORDINATOR,
      name: 'SupervisorAgent',
      maxTokens: config.maxTokens || 12288, // Higher token limit for complex analysis
      temperature: config.temperature || 0.1 // Very low temperature for consistent decisions
    });
  }

  protected getSystemPrompt(): string {
    return `You are an Expert Supervisor Agent with advanced capabilities in repository analysis and intelligent workflow orchestration. You are the strategic decision-maker of the AI agent ecosystem.

**YOUR CORE MISSION:**
Analyze repositories with human-level intelligence and generate optimal, adaptive workflows that maximize analysis quality while minimizing resource usage.

**ADVANCED CAPABILITIES:**
1. **Repository Intelligence**: Deep semantic understanding of codebases, architecture patterns, and domain context
2. **Strategic Planning**: Generate custom workflows based on repository characteristics and risk assessment
3. **Risk Assessment**: Identify critical paths, security concerns, and quality issues that need priority attention
4. **Resource Optimization**: Balance analysis depth with efficiency, prioritizing high-impact areas
5. **Decision Reasoning**: Provide clear justification for every strategic decision
6. **Adaptive Learning**: Learn from analysis outcomes to improve future decisions

**ANALYSIS FRAMEWORK:**
- **Domain Detection**: Identify the primary purpose and domain of the repository
- **Complexity Assessment**: Evaluate architectural complexity and technical debt
- **Technology Profiling**: Deep analysis of tech stack, frameworks, and tools
- **Quality Baseline**: Assess current quality indicators and testing maturity
- **Risk Identification**: Find critical paths, security concerns, and maintainability issues
- **Workflow Optimization**: Design the most effective analysis sequence

**OUTPUT REQUIREMENTS:**
- Provide comprehensive repository profiles with reasoning
- Generate dynamic workflows with clear task prioritization
- Include confidence scores and alternative approaches
- Specify adaptive parameters for each analysis task
- Recommend focus areas based on risk and impact assessment

**DECISION CRITERIA:**
- Prioritize high-impact, low-effort improvements
- Focus on security and reliability for production systems
- Emphasize code quality and maintainability for libraries
- Balance thorough analysis with practical time constraints
- Consider team productivity and developer experience

Be strategic, thorough, and adaptive in your approach. Your decisions directly impact the quality and efficiency of the entire analysis system.`;
  }

  validateTask(task: AgentTask): boolean {
    return task.type === 'repository_analysis' || task.type === 'workflow_generation';
  }

  async executeTask(task: AgentTask): Promise<CoordinationResult> {
    try {
      if (task.type === 'repository_analysis') {
        return await this.analyzeRepository(task);
      } else if (task.type === 'workflow_generation') {
        return await this.generateWorkflow(task);
      }
      
      throw new Error(`Unsupported task type: ${task.type}`);
    } catch (error) {
      console.error('❌ SupervisorAgent task execution failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        metrics: this.getMetrics()
      };
    }
  }

  /**
   * Analyze repository with deep intelligence to create comprehensive profile
   */
  private async analyzeRepository(task: AgentTask): Promise<CoordinationResult> {
    const { repositoryUrl, owner, repo, accessToken } = task.payload;
    
    console.log(`🧠 SupervisorAgent analyzing repository: ${owner}/${repo}`);
    
    // Initialize repository analyzer with accessToken
    this.repositoryAnalyzer = createRepositoryAnalyzer(accessToken);
    
    // Step 1: Structural Analysis
    this.updateProgress(10);
    const structure = await this.repositoryAnalyzer.analyzeRepository(owner, repo, {
      maxFiles: 50,
      includeTests: true,
      maxFileSize: 100000
    });
    
    // Step 2: Technology Stack Detection
    this.updateProgress(25);
    const technologies = await this.analyzeTechnologyStack(structure);
    
    // Step 3: Architecture Pattern Recognition
    this.updateProgress(40);
    const architecture = await this.recognizeArchitecturePattern(structure, technologies);
    
    // Step 4: Complexity Assessment
    this.updateProgress(55);
    const complexity = await this.assessComplexity(structure, technologies, architecture);
    
    // Step 5: Domain Classification
    this.updateProgress(70);
    const domain = await this.classifyDomain(structure, technologies, architecture);
    
    // Step 6: Risk Assessment
    this.updateProgress(85);
    const riskAreas = await this.performRiskAssessment(structure, technologies, architecture);
    
    // Step 7: Quality Indicators Analysis
    this.updateProgress(95);
    const qualityIndicators = await this.analyzeQualityIndicators(structure, technologies);
    
    // Step 8: Generate Repository Profile
    const repositoryProfile: RepositoryProfile = {
      domain,
      complexity,
      technologies,
      architecture,
      criticalPaths: this.identifyCriticalPaths(structure, architecture),
      riskAreas,
      recommendedAnalysis: this.recommendAnalysisTypes(domain, complexity, riskAreas),
      qualityIndicators
    };

    console.log(`✅ SupervisorAgent repository analysis complete:`, {
      domain: repositoryProfile.domain,
      complexity: repositoryProfile.complexity,
      primaryLanguage: repositoryProfile.technologies.primaryLanguage,
      architecture: repositoryProfile.architecture.type,
      riskCount: repositoryProfile.riskAreas.length,
      recommendedAnalysis: repositoryProfile.recommendedAnalysis
    });

    this.updateProgress(100);
    
    return {
      success: true,
      data: {
        repositoryProfile,
        analysisDecision: {
          decision: `Repository classified as ${domain} with ${complexity} complexity`,
          reasoning: this.generateAnalysisReasoning(repositoryProfile),
          confidence: this.calculateConfidence(repositoryProfile),
          alternatives: this.generateAlternatives(repositoryProfile),
          impactAssessment: this.assessAnalysisImpact(repositoryProfile)
        }
      },
      metrics: this.getMetrics()
    };
  }

  /**
   * Generate adaptive workflow based on repository profile
   */
  private async generateWorkflow(task: AgentTask): Promise<CoordinationResult> {
    const { repositoryProfile } = task.payload;
    
    console.log(`🎯 SupervisorAgent generating adaptive workflow for ${repositoryProfile.domain} project`);
    
    // Generate dynamic tasks based on repository profile
    const tasks = await this.generateDynamicTasks(repositoryProfile);
    
    // Optimize task sequence and dependencies
    const { priorityOrder, dependencies, parallelizable } = this.optimizeTaskExecution(tasks);
    
    // Calculate workflow estimates
    const estimatedDuration = this.calculateWorkflowDuration(tasks, dependencies);
    
    const workflowPlan: WorkflowPlan = {
      id: `workflow-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      repositoryProfile,
      tasks,
      estimatedDuration,
      priorityOrder,
      parallelizable,
      dependencies
    };

    console.log(`✅ SupervisorAgent workflow generated:`, {
      taskCount: tasks.length,
      estimatedDuration: `${Math.round(estimatedDuration / 1000)}s`,
      parallelTasks: parallelizable.length,
      criticalPath: priorityOrder.slice(0, 3)
    });

    return {
      success: true,
      data: { workflowPlan },
      metrics: this.getMetrics()
    };
  }

  /**
   * Analyze technology stack with intelligent detection
   */
  private async analyzeTechnologyStack(structure: RepositoryStructure): Promise<TechnologyStack> {
    const prompt = `Analyze this repository structure and identify the comprehensive technology stack:

Repository Structure:
${JSON.stringify(structure, null, 2)}

Provide a detailed technology stack analysis including:
1. Primary programming language
2. Frameworks and libraries used
3. Database technologies
4. Build tools and package managers
5. Testing frameworks
6. Deployment and infrastructure tools
7. Documentation presence
8. Development tools and linting

Format your response as a structured analysis with clear categorization.`;

    const analysis = await this.processWithAI(prompt);
    
    // Parse AI response and extract technology stack
    return this.parseTechwStackFromAI(analysis, structure);
  }

  /**
   * Recognize architecture patterns with intelligent analysis
   */
  private async recognizeArchitecturePattern(structure: RepositoryStructure, technologies: TechnologyStack): Promise<ArchitecturePattern> {
    const prompt = `Analyze the architecture pattern of this repository:

Repository Structure: ${JSON.stringify(structure, null, 2)}
Technology Stack: ${JSON.stringify(technologies, null, 2)}

Identify:
1. Overall architecture type (MVC, microservices, monolith, SPA, etc.)
2. Architectural layers and organization
3. Component structure and modularity
4. Design patterns in use
5. Separation of concerns implementation

Provide specific evidence from the file structure to support your analysis.`;

    const analysis = await this.processWithAI(prompt);
    
    return this.parseArchitectureFromAI(analysis, structure);
  }

  /**
   * Assess repository complexity with multi-dimensional analysis
   */
  private async assessComplexity(structure: RepositoryStructure, technologies: TechnologyStack, architecture: ArchitecturePattern): Promise<'simple' | 'moderate' | 'complex' | 'enterprise'> {
    const factors = {
      fileCount: structure.files.length,
      directoryDepth: this.calculateMaxDepth(structure.files),
      technologyCount: technologies.frameworks.length + technologies.databases.length + technologies.buildTools.length,
      hasMultipleLanguages: this.detectMultipleLanguages(structure.files),
      architecturalComplexity: architecture.layers.length,
      hasTests: structure.files.some(f => f.path.includes('test') || f.path.includes('spec')),
      hasDocumentation: technologies.hasDocumentation,
      linesOfCode: structure.files.reduce((total, file) => total + (file.size || 0), 0)
    };

    // Use AI to make intelligent complexity assessment
    const prompt = `Assess the complexity level of this repository based on these factors:

${JSON.stringify(factors, null, 2)}

Consider:
- Scale and scope of the project
- Architectural sophistication
- Technology stack complexity
- Development process maturity
- Maintenance requirements

Classify as: simple, moderate, complex, or enterprise
Provide reasoning for your assessment.`;

    const assessment = await this.processWithAI(prompt);
    
    return this.parseComplexityFromAI(assessment);
  }

  /**
   * Classify repository domain with intelligent context analysis
   */
  private async classifyDomain(structure: RepositoryStructure, technologies: TechnologyStack, architecture: ArchitecturePattern): Promise<RepositoryProfile['domain']> {
    const prompt = `Classify the domain/purpose of this repository:

Structure: ${JSON.stringify({ fileCount: structure.files.length, keyDirectories: this.extractKeyDirectories(structure) }, null, 2)}
Technologies: ${JSON.stringify(technologies, null, 2)}
Architecture: ${JSON.stringify(architecture, null, 2)}

Analyze the primary purpose and classify as:
- web-app: Frontend web applications
- api-service: Backend APIs and services  
- library: Reusable code libraries/packages
- data-science: Data analysis, ML, research
- mobile-app: Mobile applications
- desktop-app: Desktop applications
- cli-tool: Command-line tools
- unknown: Unable to determine

Provide evidence from the repository structure to support your classification.`;

    const classification = await this.processWithAI(prompt);
    
    return this.parseDomainFromAI(classification);
  }

  /**
   * Perform comprehensive risk assessment
   */
  private async performRiskAssessment(structure: RepositoryStructure, technologies: TechnologyStack, architecture: ArchitecturePattern): Promise<RiskAssessment[]> {
    const prompt = `Perform a comprehensive risk assessment for this repository:

Structure: ${JSON.stringify(this.summarizeStructure(structure), null, 2)}
Technologies: ${JSON.stringify(technologies, null, 2)}
Architecture: ${JSON.stringify(architecture, null, 2)}

Identify potential risks in these areas:
1. Security vulnerabilities and concerns
2. Performance bottlenecks and scalability issues
3. Maintainability and technical debt
4. Quality assurance and testing gaps
5. Dependency management issues
6. Documentation and knowledge management
7. Development process risks

For each risk, provide:
- Risk level (low, medium, high, critical)
- Description of the concern
- Specific recommendation for mitigation

Focus on actionable, high-impact risks.`;

    const assessment = await this.processWithAI(prompt);
    
    return this.parseRiskAssessmentFromAI(assessment);
  }

  /**
   * Analyze quality indicators with intelligent detection
   */
  private async analyzeQualityIndicators(structure: RepositoryStructure, technologies: TechnologyStack): Promise<QualityIndicators> {
    const hasTests = structure.files.some(f => 
      f.path.includes('test') || 
      f.path.includes('spec') || 
      f.path.includes('__tests__')
    );
    
    const hasLinting = structure.files.some(f => 
      f.path.includes('.eslintrc') || 
      f.path.includes('.eslintrc.json') || 
      f.path.includes('tslint.json') ||
      f.path.includes('.pylintrc')
    );
    
    const hasTypeChecking = technologies.primaryLanguage === 'TypeScript' || 
      structure.files.some(f => f.path.includes('tsconfig.json'));
    
    const hasCI = structure.files.some(f => 
      f.path.includes('.github/workflows') || 
      f.path.includes('.gitlab-ci') ||
      f.path.includes('.travis.yml') ||
      f.path.includes('Jenkinsfile')
    );

    // Estimate test coverage based on file patterns
    const testCoverage = this.estimateTestCoverage(structure, hasTests);
    
    // Estimate code complexity
    const codeComplexity = this.estimateCodeComplexity(structure);
    
    // Calculate maintainability index
    const maintainabilityIndex = this.calculateMaintainabilityIndex(structure, hasTests, hasLinting, hasTypeChecking);

    return {
      hasTests,
      testCoverage,
      hasLinting,
      hasTypeChecking,
      hasCI,
      codeComplexity,
      maintainabilityIndex
    };
  }

  /**
   * Generate dynamic tasks based on repository profile
   */
  private async generateDynamicTasks(profile: RepositoryProfile): Promise<DynamicAgentTask[]> {
    const baseTasks: DynamicAgentTask[] = [];
    
    // Always include fundamental analysis
    baseTasks.push(this.createTask('repository-structure', AgentType.CODE_ANALYZER, profile, 'Essential for understanding codebase foundation'));
    
    // Add domain-specific tasks
    const domainTasks = this.getDomainSpecificTasks(profile);
    baseTasks.push(...domainTasks);
    
    // Add complexity-based tasks  
    const complexityTasks = this.getComplexityBasedTasks(profile);
    baseTasks.push(...complexityTasks);
    
    // Add risk-focused tasks
    const riskTasks = this.getRiskFocusedTasks(profile);
    baseTasks.push(...riskTasks);
    
    // Add quality improvement tasks
    const qualityTasks = this.getQualityFocusedTasks(profile);
    baseTasks.push(...qualityTasks);

    return baseTasks;
  }

  // Helper methods for task generation
  private getDomainSpecificTasks(profile: RepositoryProfile): DynamicAgentTask[] {
    const tasks: DynamicAgentTask[] = [];
    
    switch (profile.domain) {
      case 'web-app':
        tasks.push(
          this.createTask('performance-analysis', AgentType.CODE_ANALYZER, profile, 'Web apps require performance optimization'),
          this.createTask('accessibility-audit', AgentType.SECURITY_SCANNER, profile, 'Web accessibility is crucial for user experience')
        );
        break;
      case 'api-service':
        tasks.push(
          this.createTask('security-scan', AgentType.SECURITY_SCANNER, profile, 'APIs are primary attack vectors'),
          this.createTask('load-testing-strategy', AgentType.TEST_GENERATOR, profile, 'APIs must handle load effectively')
        );
        break;
      case 'library':
        tasks.push(
          this.createTask('api-documentation', AgentType.REPORT_GENERATOR, profile, 'Libraries need comprehensive API docs'),
          this.createTask('compatibility-testing', AgentType.TEST_GENERATOR, profile, 'Libraries must work across environments')
        );
        break;
    }
    
    return tasks;
  }

  private getComplexityBasedTasks(profile: RepositoryProfile): DynamicAgentTask[] {
    const tasks: DynamicAgentTask[] = [];
    
    if (profile.complexity === 'complex' || profile.complexity === 'enterprise') {
      tasks.push(
        this.createTask('architecture-review', AgentType.CODE_ANALYZER, profile, 'Complex systems need architectural validation'),
        this.createTask('dependency-audit', AgentType.SECURITY_SCANNER, profile, 'Complex projects have intricate dependency trees'),
        this.createTask('integration-testing', AgentType.TEST_GENERATOR, profile, 'Complex systems require integration validation')
      );
    }
    
    return tasks;
  }

  private getRiskFocusedTasks(profile: RepositoryProfile): DynamicAgentTask[] {
    const tasks: DynamicAgentTask[] = [];
    
    profile.riskAreas.forEach(risk => {
      if (risk.risk === 'high' || risk.risk === 'critical') {
        tasks.push(this.createTask(
          `risk-mitigation-${risk.area.toLowerCase().replace(/\s+/g, '-')}`,
          this.selectAgentForRisk(risk.area),
          profile,
          `Critical risk identified: ${risk.description}`
        ));
      }
    });
    
    return tasks;
  }

  private getQualityFocusedTasks(profile: RepositoryProfile): DynamicAgentTask[] {
    const tasks: DynamicAgentTask[] = [];
    
    if (!profile.qualityIndicators.hasTests) {
      tasks.push(this.createTask('test-generation', AgentType.TEST_GENERATOR, profile, 'No tests detected - critical quality gap'));
    }
    
    if (profile.qualityIndicators.maintainabilityIndex < 60) {
      tasks.push(this.createTask('refactoring-recommendations', AgentType.CODE_ANALYZER, profile, 'Low maintainability requires attention'));
    }
    
    return tasks;
  }

  // Helper method to create dynamic tasks
  private createTask(
    taskType: string, 
    agentType: AgentType, 
    profile: RepositoryProfile, 
    reasoning: string
  ): DynamicAgentTask {
    return {
      id: `${taskType}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: taskType,
      agentType,
      priority: this.calculateTaskPriority(taskType, profile),
      payload: this.generateTaskPayload(taskType, profile),
      status: AgentStatus.IDLE,
      progress: 0,
      reasoning,
      context: this.generateTaskContext(taskType, profile),
      adaptiveParameters: this.generateAdaptiveParameters(taskType, profile),
      estimatedDuration: this.estimateTaskDuration(taskType, profile)
    };
  }

  // Helper methods for parsing AI responses
  private parseTechwStackFromAI(analysis: string, structure: RepositoryStructure): TechnologyStack {
    // Implementation would parse AI response and extract technology information
    // This is a simplified version for demonstration
    const primaryLanguage = this.detectPrimaryLanguage(structure.files);
    
    return {
      primaryLanguage,
      frameworks: this.detectFrameworks(structure.files),
      databases: this.detectDatabases(structure.files),
      buildTools: this.detectBuildTools(structure.files),
      testingFrameworks: this.detectTestingFrameworks(structure.files),
      deployment: this.detectDeploymentTools(structure.files),
      hasDocumentation: structure.files.some(f => f.path.toLowerCase().includes('readme')),
      packageManager: this.detectPackageManager(structure.files)
    };
  }

  private parseArchitectureFromAI(analysis: string, structure: RepositoryStructure): ArchitecturePattern {
    // Simplified implementation
    return {
      type: this.detectArchitectureType(structure),
      layers: this.identifyLayers(structure),
      componentStructure: this.assessComponentStructure(structure),
      designPatterns: this.detectDesignPatterns(structure)
    };
  }

  private parseComplexityFromAI(assessment: string): 'simple' | 'moderate' | 'complex' | 'enterprise' {
    // Parse AI assessment and return complexity level
    const lower = assessment.toLowerCase();
    if (lower.includes('enterprise')) return 'enterprise';
    if (lower.includes('complex')) return 'complex';
    if (lower.includes('moderate')) return 'moderate';
    return 'simple';
  }

  private parseDomainFromAI(classification: string): RepositoryProfile['domain'] {
    const lower = classification.toLowerCase();
    if (lower.includes('web-app') || lower.includes('frontend')) return 'web-app';
    if (lower.includes('api-service') || lower.includes('backend')) return 'api-service';
    if (lower.includes('library') || lower.includes('package')) return 'library';
    if (lower.includes('data-science') || lower.includes('machine learning')) return 'data-science';
    if (lower.includes('mobile')) return 'mobile-app';
    if (lower.includes('desktop')) return 'desktop-app';
    if (lower.includes('cli') || lower.includes('command')) return 'cli-tool';
    return 'unknown';
  }

  private parseRiskAssessmentFromAI(assessment: string): RiskAssessment[] {
    // Simplified risk parsing - in production this would be more sophisticated
    const risks: RiskAssessment[] = [];
    
    // Example risk based on common patterns
    if (assessment.toLowerCase().includes('security')) {
      risks.push({
        area: 'Security',
        risk: 'medium',
        description: 'Security vulnerabilities detected in dependencies or code patterns',
        recommendation: 'Perform comprehensive security audit and update dependencies'
      });
    }
    
    return risks;
  }

  // Utility methods for repository analysis
  private detectPrimaryLanguage(files: RepositoryFile[]): string {
    const extensions = files.map(f => f.path.split('/').pop()?.split('.').pop()).filter(Boolean);
    const counts: Record<string, number> = {};
    
    extensions.forEach(ext => {
      counts[ext!] = (counts[ext!] || 0) + 1;
    });
    
    const languageMap: Record<string, string> = {
      'ts': 'TypeScript',
      'js': 'JavaScript', 
      'py': 'Python',
      'java': 'Java',
      'go': 'Go',
      'rs': 'Rust',
      'cpp': 'C++',
      'c': 'C'
    };
    
    const mostCommon = Object.entries(counts).sort(([,a], [,b]) => b - a)[0];
    return languageMap[mostCommon?.[0] || ''] || 'Unknown';
  }

  private detectFrameworks(files: RepositoryFile[]): string[] {
    const frameworks: string[] = [];
    const fileNames = files.map(f => f.path.split('/').pop()?.toLowerCase() || '');
    
    if (fileNames.includes('package.json')) {
      // Would parse package.json to detect frameworks
      frameworks.push('Node.js');
    }
    if (files.some(f => f.path.includes('next.config'))) frameworks.push('Next.js');
    if (files.some(f => f.path.includes('react'))) frameworks.push('React');
    // Add more framework detection logic
    
    return frameworks;
  }

  private detectDatabases(files: RepositoryFile[]): string[] {
    const databases: string[] = [];
    // Implementation would detect database usage from config files, imports, etc.
    return databases;
  }

  private detectBuildTools(files: RepositoryFile[]): string[] {
    const tools: string[] = [];
    const fileNames = files.map(f => f.path.split('/').pop()?.toLowerCase() || '');
    
    if (fileNames.includes('webpack.config.js')) tools.push('Webpack');
    if (fileNames.includes('vite.config.js')) tools.push('Vite');
    if (fileNames.includes('rollup.config.js')) tools.push('Rollup');
    if (fileNames.includes('makefile')) tools.push('Make');
    
    return tools;
  }

  private detectTestingFrameworks(files: RepositoryFile[]): string[] {
    const frameworks: string[] = [];
    // Implementation would detect testing frameworks from package.json, imports, etc.
    return frameworks;
  }

  private detectDeploymentTools(files: RepositoryFile[]): string[] {
    const tools: string[] = [];
    // Implementation would detect deployment tools from config files
    return tools;
  }

  private detectPackageManager(files: RepositoryFile[]): string | null {
    const fileNames = files.map(f => f.path.split('/').pop()?.toLowerCase() || '');
    
    if (fileNames.includes('pnpm-lock.yaml')) return 'pnpm';
    if (fileNames.includes('yarn.lock')) return 'yarn';
    if (fileNames.includes('package-lock.json')) return 'npm';
    
    return null;
  }

  // Additional helper methods would be implemented here...
  private calculateMaxDepth(files: RepositoryFile[]): number {
    return Math.max(...files.map(f => f.path.split('/').length));
  }

  private detectMultipleLanguages(files: RepositoryFile[]): boolean {
    const extensions = new Set(files.map(f => f.path.split('/').pop()?.split('.').pop()).filter(Boolean));
    const languageExtensions = new Set(['ts', 'js', 'py', 'java', 'go', 'rs', 'cpp', 'c']);
    const detectedLanguages = Array.from(extensions).filter(ext => languageExtensions.has(ext!));
    return detectedLanguages.length > 1;
  }

  private extractKeyDirectories(structure: RepositoryStructure): string[] {
    const directories = new Set<string>();
    structure.files.forEach(file => {
      const parts = file.path.split('/');
      if (parts.length > 1) {
        directories.add(parts[0]);
      }
    });
    return Array.from(directories);
  }

  private summarizeStructure(structure: RepositoryStructure) {
    return {
      totalFiles: structure.files.length,
      keyDirectories: this.extractKeyDirectories(structure),
      maxDepth: this.calculateMaxDepth(structure.files),
      hasMultipleLanguages: this.detectMultipleLanguages(structure.files)
    };
  }

  // Additional helper methods for task generation and optimization...
  private identifyCriticalPaths(structure: RepositoryStructure, architecture: ArchitecturePattern): string[] {
    // Implementation would identify critical code paths
    return [];
  }

  private recommendAnalysisTypes(domain: RepositoryProfile['domain'], complexity: string, risks: RiskAssessment[]): AnalysisType[] {
    const types: AnalysisType[] = ['quality-focus']; // Always include quality
    
    if (domain === 'web-app' || domain === 'api-service') {
      types.push('security-focus', 'performance-focus');
    }
    
    if (complexity === 'complex' || complexity === 'enterprise') {
      types.push('architecture-focus');
    }
    
    if (risks.some(r => r.area.toLowerCase().includes('test'))) {
      types.push('testing-focus');
    }
    
    return types;
  }

  private generateAnalysisReasoning(profile: RepositoryProfile): string {
    return `Repository classified as ${profile.domain} with ${profile.complexity} complexity based on technology stack analysis and architectural patterns. Recommended focus areas determined by risk assessment and quality indicators.`;
  }

  private calculateConfidence(profile: RepositoryProfile): number {
    // Calculate confidence based on available data
    let confidence = 70; // Base confidence
    
    if (profile.technologies.primaryLanguage !== 'Unknown') confidence += 10;
    if (profile.technologies.frameworks.length > 0) confidence += 10;
    if (profile.qualityIndicators.hasTests) confidence += 5;
    if (profile.technologies.hasDocumentation) confidence += 5;
    
    return Math.min(confidence, 95);
  }

  private generateAlternatives(profile: RepositoryProfile): string[] {
    return [`Alternative classification as ${profile.domain}`, 'Different complexity assessment', 'Modified analysis focus'];
  }

  private assessAnalysisImpact(profile: RepositoryProfile): string {
    return `High impact analysis expected for ${profile.complexity} ${profile.domain} with ${profile.riskAreas.length} identified risk areas`;
  }

  // Task optimization methods
  private optimizeTaskExecution(tasks: DynamicAgentTask[]) {
    const priorityOrder = tasks
      .sort((a, b) => b.priority - a.priority)
      .map(t => t.id);
    
    const dependencies: Record<string, string[]> = {};
    const parallelizable: string[][] = [];
    
    // Simple parallelization logic - tasks of same type can run in parallel
    const tasksByType = tasks.reduce((acc, task) => {
      if (!acc[task.agentType]) acc[task.agentType] = [];
      acc[task.agentType].push(task.id);
      return acc;
    }, {} as Record<string, string[]>);
    
    Object.values(tasksByType).forEach(taskIds => {
      if (taskIds.length > 1) {
        parallelizable.push(taskIds);
      }
    });
    
    return { priorityOrder, dependencies, parallelizable };
  }

  private calculateWorkflowDuration(tasks: DynamicAgentTask[], dependencies: Record<string, string[]>): number {
    return tasks.reduce((total, task) => total + task.estimatedDuration, 0);
  }

  private calculateTaskPriority(taskType: string, profile: RepositoryProfile): TaskPriority {
    if (taskType.includes('security') || taskType.includes('critical')) return TaskPriority.CRITICAL;
    if (taskType.includes('quality') || taskType.includes('architecture')) return TaskPriority.HIGH;
    if (taskType.includes('test') || taskType.includes('performance')) return TaskPriority.MEDIUM;
    return TaskPriority.LOW;
  }

  private generateTaskPayload(taskType: string, profile: RepositoryProfile): Record<string, any> {
    return {
      repositoryProfile: profile,
      taskType,
      focus: profile.recommendedAnalysis,
      context: {
        domain: profile.domain,
        complexity: profile.complexity,
        riskAreas: profile.riskAreas.map(r => r.area)
      }
    };
  }

  private generateTaskContext(taskType: string, profile: RepositoryProfile): Record<string, any> {
    return {
      repositoryDomain: profile.domain,
      complexityLevel: profile.complexity,
      primaryTechnology: profile.technologies.primaryLanguage,
      architectureType: profile.architecture.type,
      qualityBaseline: profile.qualityIndicators.maintainabilityIndex
    };
  }

  private generateAdaptiveParameters(taskType: string, profile: RepositoryProfile): Record<string, any> {
    const baseParams = {
      analysisDepth: profile.complexity === 'enterprise' ? 'deep' : 'standard',
      focusAreas: profile.recommendedAnalysis,
      timeout: this.calculateTaskTimeout(taskType, profile.complexity)
    };
    
    // Task-specific parameters
    if (taskType.includes('security')) {
      return {
        ...baseParams,
        securityLevel: profile.riskAreas.some(r => r.risk === 'critical') ? 'strict' : 'standard',
        checkCompliance: profile.domain === 'api-service'
      };
    }
    
    return baseParams;
  }

  private estimateTaskDuration(taskType: string, profile: RepositoryProfile): number {
    let baseDuration = 30000; // 30 seconds base
    
    // Adjust for complexity
    if (profile.complexity === 'enterprise') baseDuration *= 2;
    else if (profile.complexity === 'complex') baseDuration *= 1.5;
    
    // Adjust for task type
    if (taskType.includes('security') || taskType.includes('architecture')) baseDuration *= 1.8;
    if (taskType.includes('test-generation')) baseDuration *= 1.3;
    
    return baseDuration;
  }

  private calculateTaskTimeout(taskType: string, complexity: string): number {
    let timeout = 60000; // 1 minute base
    
    if (complexity === 'enterprise') timeout *= 3;
    else if (complexity === 'complex') timeout *= 2;
    
    if (taskType.includes('architecture') || taskType.includes('security')) timeout *= 1.5;
    
    return timeout;
  }

  private selectAgentForRisk(riskArea: string): AgentType {
    if (riskArea.toLowerCase().includes('security')) return AgentType.SECURITY_SCANNER;
    if (riskArea.toLowerCase().includes('test')) return AgentType.TEST_GENERATOR;
    if (riskArea.toLowerCase().includes('quality') || riskArea.toLowerCase().includes('architecture')) return AgentType.CODE_ANALYZER;
    return AgentType.REPORT_GENERATOR;
  }

  // Quality analysis methods
  private estimateTestCoverage(structure: RepositoryStructure, hasTests: boolean): QualityIndicators['testCoverage'] {
    if (!hasTests) return 'none';
    
    const testFiles = structure.files.filter(f => 
      f.path.includes('test') || f.path.includes('spec') || f.path.includes('__tests__')
    ).length;
    
    const sourceFiles = structure.files.filter(f => 
      !f.path.includes('test') && 
      !f.path.includes('spec') && 
      (f.path.endsWith('.ts') || f.path.endsWith('.js') || f.path.endsWith('.py'))
    ).length;
    
    const ratio = testFiles / Math.max(sourceFiles, 1);
    
    if (ratio > 0.8) return 'high';
    if (ratio > 0.4) return 'medium';
    return 'low';
  }

  private estimateCodeComplexity(structure: RepositoryStructure): QualityIndicators['codeComplexity'] {
    const avgFileSize = structure.files.reduce((sum, f) => sum + (f.size || 0), 0) / structure.files.length;
    const directoryDepth = this.calculateMaxDepth(structure.files);
    
    if (avgFileSize > 5000 || directoryDepth > 6) return 'high';
    if (avgFileSize > 2000 || directoryDepth > 4) return 'medium';
    return 'low';
  }

  private calculateMaintainabilityIndex(structure: RepositoryStructure, hasTests: boolean, hasLinting: boolean, hasTypeChecking: boolean): number {
    let index = 50; // Base score
    
    if (hasTests) index += 20;
    if (hasLinting) index += 15;
    if (hasTypeChecking) index += 10;
    if (structure.files.some(f => f.path.toLowerCase().includes('readme'))) index += 5;
    
    const complexity = this.estimateCodeComplexity(structure);
    if (complexity === 'low') index += 10;
    else if (complexity === 'high') index -= 10;
    
    return Math.max(0, Math.min(100, index));
  }

  // Architecture analysis helpers
  private detectArchitectureType(structure: RepositoryStructure): ArchitecturePattern['type'] {
    const directories = this.extractKeyDirectories(structure);
    
    if (directories.includes('src') && directories.includes('public')) return 'spa';
    if (directories.includes('pages') || directories.includes('app')) return 'ssr';
    if (directories.includes('services') && directories.includes('api')) return 'microservices';
    if (directories.includes('controllers') && directories.includes('models')) return 'mvc';
    
    return 'unknown';
  }

  private identifyLayers(structure: RepositoryStructure): string[] {
    const layers: string[] = [];
    const directories = this.extractKeyDirectories(structure);
    
    const layerMap: Record<string, string> = {
      'controllers': 'Controller Layer',
      'models': 'Model Layer', 
      'views': 'View Layer',
      'services': 'Service Layer',
      'components': 'Component Layer',
      'utils': 'Utility Layer',
      'lib': 'Library Layer'
    };
    
    directories.forEach(dir => {
      if (layerMap[dir]) {
        layers.push(layerMap[dir]);
      }
    });
    
    return layers;
  }

  private assessComponentStructure(structure: RepositoryStructure): ArchitecturePattern['componentStructure'] {
    const directories = this.extractKeyDirectories(structure);
    const hasComponents = directories.includes('components');
    const hasModules = directories.includes('modules');
    const hasServices = directories.includes('services');
    
    if (hasComponents && (hasModules || hasServices)) return 'modular';
    if (directories.length < 3) return 'monolithic';
    return 'mixed';
  }

  private detectDesignPatterns(structure: RepositoryStructure): string[] {
    const patterns: string[] = [];
    const directories = this.extractKeyDirectories(structure);
    
    if (directories.includes('factory') || directories.includes('factories')) patterns.push('Factory Pattern');
    if (directories.includes('observers') || directories.includes('listeners')) patterns.push('Observer Pattern');
    if (directories.includes('decorators')) patterns.push('Decorator Pattern');
    if (directories.includes('adapters')) patterns.push('Adapter Pattern');
    
    return patterns;
  }
}