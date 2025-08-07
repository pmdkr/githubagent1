import { EventEmitter } from 'events';

export interface Rule {
  id: string;
  name: string;
  description: string;
  category: 'quality' | 'security' | 'performance' | 'maintainability' | 'custom';
  severity: 'low' | 'medium' | 'high' | 'critical';
  enabled: boolean;
  pattern: RulePattern;
  action: RuleAction;
  metadata: {
    author?: string;
    created: Date;
    lastModified: Date;
    tags: string[];
    applicableLanguages: string[];
  };
}

export interface RulePattern {
  type: 'regex' | 'ast' | 'semantic' | 'metric' | 'dependency' | 'custom';
  pattern: string | RegExp | CustomPattern;
  conditions?: RuleCondition[];
  scope: 'file' | 'function' | 'class' | 'module' | 'project';
}

export interface CustomPattern {
  check: (context: AnalysisContext) => boolean | Promise<boolean>;
  message: string;
  suggestions?: string[];
}

export interface RuleCondition {
  field: string;
  operator: 'eq' | 'ne' | 'gt' | 'lt' | 'gte' | 'lte' | 'contains' | 'matches';
  value: any;
}

export interface RuleAction {
  type: 'flag' | 'suggest' | 'autofix' | 'ignore' | 'custom';
  message: string;
  suggestions?: string[];
  autofix?: {
    pattern: string | RegExp;
    replacement: string;
    confidence: number; // 0-1
  };
  customAction?: (context: AnalysisContext) => void | Promise<void>;
}

export interface AnalysisContext {
  filePath: string;
  content: string;
  language: string;
  ast?: any;
  metrics?: CodeMetrics;
  dependencies?: string[];
  projectContext?: ProjectContext;
}

export interface CodeMetrics {
  linesOfCode: number;
  complexity: number;
  maintainabilityIndex: number;
  testCoverage?: number;
  dependencies: number;
  couplingMetrics: {
    afferent: number; // incoming dependencies
    efferent: number; // outgoing dependencies
  };
}

export interface ProjectContext {
  totalFiles: number;
  totalLinesOfCode: number;
  languages: string[];
  frameworks: string[];
  testFrameworks: string[];
  buildTools: string[];
}

export interface RuleViolation {
  ruleId: string;
  ruleName: string;
  severity: Rule['severity'];
  message: string;
  filePath: string;
  startLine: number;
  endLine: number;
  startColumn?: number;
  endColumn?: number;
  suggestions: string[];
  autofix?: {
    pattern: string | RegExp;
    replacement: string;
    confidence: number;
  };
  context?: any;
}

export interface LearningData {
  ruleId: string;
  violation: RuleViolation;
  userAction: 'accepted' | 'rejected' | 'modified' | 'ignored';
  feedback?: string;
  timestamp: Date;
}

export class CustomRuleEngine extends EventEmitter {
  private rules: Map<string, Rule> = new Map();
  private learningData: LearningData[] = [];
  private ruleStats: Map<string, {
    violations: number;
    acceptedSuggestions: number;
    rejectedSuggestions: number;
    effectiveness: number; // 0-1
  }> = new Map();

  constructor() {
    super();
    this.initializeBuiltInRules();
  }

  // Rule management
  addRule(rule: Rule): void {
    this.rules.set(rule.id, rule);
    this.ruleStats.set(rule.id, {
      violations: 0,
      acceptedSuggestions: 0,
      rejectedSuggestions: 0,
      effectiveness: 0.5
    });
    
    console.log(`📏 Rule added: ${rule.name} (${rule.category})`);
    this.emit('rule:added', rule);
  }

  updateRule(ruleId: string, updates: Partial<Rule>): boolean {
    const rule = this.rules.get(ruleId);
    if (!rule) return false;

    const updatedRule = {
      ...rule,
      ...updates,
      metadata: {
        ...rule.metadata,
        ...updates.metadata,
        lastModified: new Date()
      }
    };

    this.rules.set(ruleId, updatedRule);
    console.log(`📏 Rule updated: ${rule.name}`);
    this.emit('rule:updated', updatedRule);
    return true;
  }

  removeRule(ruleId: string): boolean {
    const rule = this.rules.get(ruleId);
    if (!rule) return false;

    this.rules.delete(ruleId);
    this.ruleStats.delete(ruleId);
    
    console.log(`📏 Rule removed: ${rule.name}`);
    this.emit('rule:removed', { ruleId, rule });
    return true;
  }

  enableRule(ruleId: string): boolean {
    const rule = this.rules.get(ruleId);
    if (!rule) return false;

    rule.enabled = true;
    this.rules.set(ruleId, rule);
    return true;
  }

  disableRule(ruleId: string): boolean {
    const rule = this.rules.get(ruleId);
    if (!rule) return false;

    rule.enabled = false;
    this.rules.set(ruleId, rule);
    return true;
  }

  // Analysis execution
  async analyzeCode(context: AnalysisContext): Promise<RuleViolation[]> {
    const violations: RuleViolation[] = [];
    const applicableRules = this.getApplicableRules(context);

    console.log(`📏 Analyzing ${context.filePath} with ${applicableRules.length} rules`);

    for (const rule of applicableRules) {
      try {
        const ruleViolations = await this.applyRule(rule, context);
        violations.push(...ruleViolations);
        
        // Update statistics
        const stats = this.ruleStats.get(rule.id);
        if (stats) {
          stats.violations += ruleViolations.length;
        }
        
      } catch (error) {
        console.error(`❌ Error applying rule ${rule.id}:`, error);
        this.emit('rule:error', { ruleId: rule.id, error, context });
      }
    }

    console.log(`📏 Found ${violations.length} violations in ${context.filePath}`);
    this.emit('analysis:completed', { context, violations });
    
    return violations;
  }

  private getApplicableRules(context: AnalysisContext): Rule[] {
    return Array.from(this.rules.values()).filter(rule => {
      if (!rule.enabled) return false;
      
      // Check language applicability
      if (rule.metadata.applicableLanguages.length > 0 &&
          !rule.metadata.applicableLanguages.includes(context.language)) {
        return false;
      }
      
      return true;
    });
  }

  private async applyRule(rule: Rule, context: AnalysisContext): Promise<RuleViolation[]> {
    const violations: RuleViolation[] = [];

    switch (rule.pattern.type) {
      case 'regex':
        violations.push(...this.applyRegexRule(rule, context));
        break;
        
      case 'semantic':
        violations.push(...await this.applySemanticRule(rule, context));
        break;
        
      case 'metric':
        violations.push(...this.applyMetricRule(rule, context));
        break;
        
      case 'custom':
        violations.push(...await this.applyCustomRule(rule, context));
        break;
        
      default:
        console.warn(`Unsupported rule pattern type: ${rule.pattern.type}`);
    }

    return violations;
  }

  private applyRegexRule(rule: Rule, context: AnalysisContext): RuleViolation[] {
    const violations: RuleViolation[] = [];
    const pattern = rule.pattern.pattern as RegExp;
    const lines = context.content.split('\n');

    lines.forEach((line, index) => {
      const match = pattern.exec(line);
      if (match) {
        violations.push({
          ruleId: rule.id,
          ruleName: rule.name,
          severity: rule.severity,
          message: rule.action.message,
          filePath: context.filePath,
          startLine: index + 1,
          endLine: index + 1,
          startColumn: match.index,
          endColumn: match.index + match[0].length,
          suggestions: rule.action.suggestions || [],
          autofix: rule.action.autofix
        });
      }
    });

    return violations;
  }

  private async applySemanticRule(rule: Rule, context: AnalysisContext): Promise<RuleViolation[]> {
    // Semantic analysis would require AST parsing
    // This is a simplified implementation
    const violations: RuleViolation[] = [];
    
    // Example: Check for common semantic issues
    if (rule.id === 'unused-variables' && context.language === 'typescript') {
      // Simplified unused variable detection
      const variableDeclarations = context.content.match(/(?:let|const|var)\s+(\w+)/g) || [];
      const usage = context.content;
      
      variableDeclarations.forEach((declaration, index) => {
        const varName = typeof declaration === 'string' ? declaration.replace(/(?:let|const|var)\s+/, '') : '';
        if (!varName) return;
        
        const usageCount = (usage.match(new RegExp(`\\b${varName}\\b`, 'g')) || []).length;
        
        if (usageCount === 1) { // Only the declaration
          violations.push({
            ruleId: rule.id,
            ruleName: rule.name,
            severity: rule.severity,
            message: `Variable '${varName}' is declared but never used`,
            filePath: context.filePath,
            startLine: index + 1,
            endLine: index + 1,
            suggestions: [`Remove unused variable '${varName}'`, `Use variable '${varName}' or prefix with underscore`]
          });
        }
      });
    }

    return violations;
  }

  private applyMetricRule(rule: Rule, context: AnalysisContext): RuleViolation[] {
    const violations: RuleViolation[] = [];
    
    if (!context.metrics) return violations;

    // Check if conditions are met
    const conditionsMet = rule.pattern.conditions?.every(condition => {
      const value = (context.metrics as any)[condition.field];
      return this.evaluateCondition(value, condition.operator, condition.value);
    }) ?? true;

    if (conditionsMet) {
      violations.push({
        ruleId: rule.id,
        ruleName: rule.name,
        severity: rule.severity,
        message: rule.action.message,
        filePath: context.filePath,
        startLine: 1,
        endLine: 1,
        suggestions: rule.action.suggestions || []
      });
    }

    return violations;
  }

  private async applyCustomRule(rule: Rule, context: AnalysisContext): Promise<RuleViolation[]> {
    const violations: RuleViolation[] = [];
    const customPattern = rule.pattern.pattern as CustomPattern;

    try {
      const shouldFlag = await customPattern.check(context);
      
      if (shouldFlag) {
        violations.push({
          ruleId: rule.id,
          ruleName: rule.name,
          severity: rule.severity,
          message: customPattern.message,
          filePath: context.filePath,
          startLine: 1,
          endLine: 1,
          suggestions: customPattern.suggestions || []
        });
      }
    } catch (error) {
      console.error(`Custom rule ${rule.id} failed:`, error);
    }

    return violations;
  }

  private evaluateCondition(value: any, operator: string, expected: any): boolean {
    switch (operator) {
      case 'eq': return value === expected;
      case 'ne': return value !== expected;
      case 'gt': return value > expected;
      case 'lt': return value < expected;
      case 'gte': return value >= expected;
      case 'lte': return value <= expected;
      case 'contains': return String(value).includes(String(expected));
      case 'matches': return new RegExp(expected).test(String(value));
      default: return false;
    }
  }

  // Learning and feedback system
  recordFeedback(learningData: LearningData): void {
    this.learningData.push(learningData);
    
    // Update rule effectiveness
    this.updateRuleEffectiveness(learningData);
    
    console.log(`🧠 Recorded feedback for rule ${learningData.ruleId}: ${learningData.userAction}`);
    this.emit('learning:feedback_recorded', learningData);
  }

  private updateRuleEffectiveness(data: LearningData): void {
    const stats = this.ruleStats.get(data.ruleId);
    if (!stats) return;

    switch (data.userAction) {
      case 'accepted':
        stats.acceptedSuggestions++;
        break;
      case 'rejected':
        stats.rejectedSuggestions++;
        break;
    }

    // Calculate effectiveness: (accepted / (accepted + rejected))
    const total = stats.acceptedSuggestions + stats.rejectedSuggestions;
    if (total > 0) {
      stats.effectiveness = stats.acceptedSuggestions / total;
    }

    // Auto-disable rules with very low effectiveness
    if (total >= 10 && stats.effectiveness < 0.2) {
      console.warn(`📏 Rule ${data.ruleId} has low effectiveness (${stats.effectiveness}), consider reviewing`);
      this.emit('rule:low_effectiveness', { ruleId: data.ruleId, effectiveness: stats.effectiveness });
    }
  }

  // Rule suggestions based on learning
  async suggestNewRules(projectContext: ProjectContext): Promise<Rule[]> {
    const suggestions: Rule[] = [];
    
    // Analyze learning data to suggest new rules
    const patternAnalysis = this.analyzePatternsFromFeedback();
    
    // Generate rules based on common patterns
    for (const pattern of patternAnalysis.commonIssues) {
      if (pattern.frequency > 5 && !this.hasRuleForPattern(pattern.pattern)) {
        suggestions.push(this.generateRuleFromPattern(pattern));
      }
    }

    console.log(`🧠 Generated ${suggestions.length} rule suggestions based on learning data`);
    this.emit('rules:suggestions_generated', suggestions);
    
    return suggestions;
  }

  private analyzePatternsFromFeedback(): {
    commonIssues: Array<{ pattern: string; frequency: number; severity: Rule['severity'] }>;
    effectiveRules: string[];
    problematicRules: string[];
  } {
    const patternFrequency = new Map<string, number>();
    const effectiveRules: string[] = [];
    const problematicRules: string[] = [];

    // Analyze feedback patterns
    for (const data of this.learningData) {
      if (data.userAction === 'accepted') {
        const pattern = this.extractPatternFromViolation(data.violation);
        patternFrequency.set(pattern, (patternFrequency.get(pattern) || 0) + 1);
      }
    }

    // Identify effective and problematic rules
    for (const [ruleId, stats] of this.ruleStats) {
      if (stats.effectiveness > 0.8 && stats.acceptedSuggestions > 5) {
        effectiveRules.push(ruleId);
      } else if (stats.effectiveness < 0.3 && stats.rejectedSuggestions > 3) {
        problematicRules.push(ruleId);
      }
    }

    const commonIssues = Array.from(patternFrequency.entries())
      .map(([pattern, frequency]) => ({
        pattern,
        frequency,
        severity: this.inferSeverityFromPattern(pattern)
      }))
      .sort((a, b) => b.frequency - a.frequency);

    return { commonIssues, effectiveRules, problematicRules };
  }

  private extractPatternFromViolation(violation: RuleViolation): string {
    // Simplified pattern extraction
    return violation.message.toLowerCase().replace(/[^a-z\s]/g, '').trim();
  }

  private inferSeverityFromPattern(pattern: string): Rule['severity'] {
    if (pattern.includes('security') || pattern.includes('vulnerability')) return 'critical';
    if (pattern.includes('performance') || pattern.includes('memory')) return 'high';
    if (pattern.includes('maintainability') || pattern.includes('complexity')) return 'medium';
    return 'low';
  }

  private hasRuleForPattern(pattern: string): boolean {
    return Array.from(this.rules.values()).some(rule => 
      rule.name.toLowerCase().includes(pattern) ||
      rule.description.toLowerCase().includes(pattern)
    );
  }

  private generateRuleFromPattern(pattern: { pattern: string; frequency: number; severity: Rule['severity'] }): Rule {
    return {
      id: `auto-${Date.now()}`,
      name: `Auto-generated: ${pattern.pattern}`,
      description: `Automatically generated rule based on user feedback patterns`,
      category: 'custom',
      severity: pattern.severity,
      enabled: false, // Require manual review
      pattern: {
        type: 'regex',
        pattern: new RegExp(pattern.pattern, 'i'),
        scope: 'file'
      },
      action: {
        type: 'flag',
        message: `Pattern detected: ${pattern.pattern}`,
        suggestions: ['Review this pattern', 'Consider refactoring']
      },
      metadata: {
        author: 'AI Learning System',
        created: new Date(),
        lastModified: new Date(),
        tags: ['auto-generated', 'learning'],
        applicableLanguages: []
      }
    };
  }

  // Built-in rules initialization
  private initializeBuiltInRules(): void {
    const builtInRules: Rule[] = [
      {
        id: 'no-console-log',
        name: 'No Console Logs',
        description: 'Avoid console.log statements in production code',
        category: 'quality',
        severity: 'medium',
        enabled: true,
        pattern: {
          type: 'regex',
          pattern: /console\.log\(/g,
          scope: 'file'
        },
        action: {
          type: 'suggest',
          message: 'Console.log statement found',
          suggestions: ['Remove console.log', 'Use proper logging library', 'Add debugging comment']
        },
        metadata: {
          author: 'System',
          created: new Date(),
          lastModified: new Date(),
          tags: ['quality', 'debugging'],
          applicableLanguages: ['javascript', 'typescript']
        }
      },
      {
        id: 'high-complexity',
        name: 'High Complexity',
        description: 'Flag functions with high cyclomatic complexity',
        category: 'maintainability',
        severity: 'high',
        enabled: true,
        pattern: {
          type: 'metric',
          pattern: '',
          conditions: [
            { field: 'complexity', operator: 'gt', value: 10 }
          ],
          scope: 'function'
        },
        action: {
          type: 'suggest',
          message: 'Function has high cyclomatic complexity',
          suggestions: ['Break down into smaller functions', 'Simplify conditional logic', 'Extract common patterns']
        },
        metadata: {
          author: 'System',
          created: new Date(),
          lastModified: new Date(),
          tags: ['complexity', 'maintainability'],
          applicableLanguages: []
        }
      }
    ];

    builtInRules.forEach(rule => this.addRule(rule));
  }

  // Public API methods
  getRules(): Rule[] {
    return Array.from(this.rules.values());
  }

  getRule(ruleId: string): Rule | undefined {
    return this.rules.get(ruleId);
  }

  getRulesByCategory(category: Rule['category']): Rule[] {
    return Array.from(this.rules.values()).filter(rule => rule.category === category);
  }

  getRuleStats(): Map<string, any> {
    return new Map(this.ruleStats);
  }

  getLearningData(): LearningData[] {
    return [...this.learningData];
  }

  exportRules(): string {
    const rulesData = {
      rules: Array.from(this.rules.values()),
      stats: Object.fromEntries(this.ruleStats),
      learningData: this.learningData,
      exportDate: new Date().toISOString()
    };
    
    return JSON.stringify(rulesData, null, 2);
  }

  importRules(data: string): { imported: number; errors: string[] } {
    const errors: string[] = [];
    let imported = 0;

    try {
      const rulesData = JSON.parse(data);
      
      if (rulesData.rules) {
        for (const rule of rulesData.rules) {
          try {
            this.addRule(rule);
            imported++;
          } catch (error) {
            errors.push(`Failed to import rule ${rule.id}: ${error}`);
          }
        }
      }
      
    } catch (error) {
      errors.push(`Failed to parse rules data: ${error}`);
    }

    return { imported, errors };
  }

  // Cleanup
  shutdown(): void {
    this.rules.clear();
    this.learningData.length = 0;
    this.ruleStats.clear();
    this.removeAllListeners();
    console.log('📏 Custom rule engine shut down');
  }
} 