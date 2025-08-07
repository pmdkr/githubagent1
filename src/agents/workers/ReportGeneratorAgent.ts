import { BaseAgent } from '../core/BaseAgent';
import { 
  AgentConfig, 
  AgentTask, 
  CoordinationResult, 
  AgentType 
} from '../types/AgentTypes';
import { 
  ReportGenerationTask, 
  ReportResult, 
  ReportFormat, 
  CodeQualityResult,
  TestGenerationResult,
  SecurityScanResult,
  AnalysisDepth 
} from '../types/TaskTypes';

interface ConsolidatedResults {
  codeQuality?: CodeQualityResult;
  testGeneration?: TestGenerationResult;
  security?: SecurityScanResult;
  metadata: {
    repository: string;
    analysisDate: string;
    analysisDepth: AnalysisDepth;
    totalDuration: number;
  };
}

interface ReportSection {
  title: string;
  content: string;
  priority: number;
}

interface ReportTemplate {
  format: ReportFormat;
  sections: ReportSection[];
  styling: string;
  metadata: Record<string, any>;
}

interface ActionItem {
  id: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  title: string;
  description: string;
  effort: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  assignee?: string;
  dueDate?: string;
}

export class ReportGeneratorAgent extends BaseAgent {
  constructor(config: AgentConfig) {
    super({
      ...config,
      type: AgentType.REPORT_GENERATOR,
      maxTokens: config.maxTokens || 8192,
      temperature: config.temperature || 0.4 // Balanced for comprehensive reporting
    });
  }

  protected getSystemPrompt(): string {
    return `You are an expert Report Generator Agent specializing in creating comprehensive, executive-ready analysis reports. Your capabilities include:

**PRIMARY RESPONSIBILITIES:**
- Consolidate multi-agent analysis results into coherent reports
- Generate executive summaries and technical deep-dives
- Create actionable recommendations with priority rankings
- Produce reports in multiple formats (HTML, Markdown, PDF-ready)
- Synthesize insights across code quality, testing, and security domains

**REPORT EXPERTISE:**
- **Executive Reporting**: C-level summaries with business impact focus
- **Technical Reporting**: Detailed findings for development teams
- **Action Planning**: Prioritized roadmaps with effort estimates
- **Metrics Visualization**: Trend analysis and benchmark comparisons
- **Risk Assessment**: Security and technical debt prioritization

**CONSOLIDATION CAPABILITIES:**
1. **Cross-Domain Analysis**: Connect security, quality, and testing insights
2. **Priority Matrix**: Risk vs. effort analysis for optimization
3. **Trend Analysis**: Historical comparisons and improvement tracking
4. **Impact Assessment**: Business value and technical debt quantification
5. **Roadmap Generation**: Phased improvement recommendations

**REPORT FORMATS:**
- **Executive Summary**: High-level overview with key metrics and recommendations
- **Technical Deep-Dive**: Detailed findings with code examples and fixes
- **Action Plan**: Prioritized task list with assignments and timelines
- **Dashboard View**: Visual metrics and progress tracking
- **Compliance Report**: Regulatory and standards compliance status

**OUTPUT STANDARDS:**
- Clear, jargon-free language for executives
- Technical accuracy for development teams
- Actionable recommendations with specific steps
- Visual elements and data visualization
- Professional formatting and presentation
- Cross-references between related findings

**SPECIALIZED AREAS:**
- Software quality metrics and KPIs
- Security risk assessment and prioritization
- Testing strategy and coverage analysis
- Technical debt quantification
- DevOps and CI/CD recommendations
- Team productivity and code health insights

Create compelling, actionable reports that drive informed decision-making.`;
  }

  validateTask(task: AgentTask): boolean {
    if (task.type !== 'report_generation') {
      return false;
    }

    const payload = task.payload as ReportGenerationTask;
    return !!(payload.config && payload.results && payload.format.length > 0);
  }

  async executeTask(task: AgentTask): Promise<CoordinationResult> {
    const payload = task.payload as ReportGenerationTask;
    
    try {
      this.updateProgress(10);
      
      // 1. Consolidate all analysis results
      const consolidatedResults = await this.consolidateResults(payload);
      this.updateProgress(20);

      // 2. Generate executive insights and recommendations
      const insights = await this.generateInsights(consolidatedResults);
      this.updateProgress(40);

      // 3. Create action items and priority matrix
      const actionPlan = await this.generateActionPlan(consolidatedResults, insights);
      this.updateProgress(60);

      // 4. Generate reports in requested formats
      const reports = await this.generateReports(consolidatedResults, insights, actionPlan, payload);
      this.updateProgress(90);

      // 5. Create final report package
      const result = await this.packageReports(reports, consolidatedResults, actionPlan);
      this.updateProgress(100);

      return {
        success: true,
        data: result,
        metrics: this.getMetrics()
      };

    } catch (error) {
      console.error('❌ Report generation failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        metrics: this.getMetrics()
      };
    }
  }

  private async consolidateResults(payload: ReportGenerationTask): Promise<ConsolidatedResults> {
    const { results, config } = payload;

    return {
      codeQuality: results.codeQuality,
      testGeneration: results.testGeneration,
      security: results.security,
      metadata: {
        repository: `${config.owner}/${config.repo}`,
        analysisDate: new Date().toISOString(),
        analysisDepth: config.depth || AnalysisDepth.STANDARD,
        totalDuration: this.calculateTotalDuration(results)
      }
    };
  }

  private calculateTotalDuration(results: any): number {
    // Sum up durations from all agent results
    let totalDuration = 0;
    
    if (results.codeQuality?.metrics) totalDuration += 5000; // Mock duration
    if (results.testGeneration?.executionResults) totalDuration += results.testGeneration.executionResults.duration || 0;
    if (results.security) totalDuration += 3000; // Mock duration
    
    return totalDuration;
  }

  private async generateInsights(consolidatedResults: ConsolidatedResults): Promise<{
    executiveSummary: string;
    keyFindings: string[];
    riskAssessment: string;
    businessImpact: string;
  }> {
    
    const insightsPrompt = `Generate executive insights from this comprehensive code analysis:

**Repository:** ${consolidatedResults.metadata.repository}
**Analysis Date:** ${consolidatedResults.metadata.analysisDate}
**Analysis Depth:** ${consolidatedResults.metadata.analysisDepth}

**Code Quality Results:**
${consolidatedResults.codeQuality ? `
- Score: ${consolidatedResults.codeQuality.score}/100
- Issues: ${consolidatedResults.codeQuality.issues.length}
- Critical Issues: ${consolidatedResults.codeQuality.issues.filter(i => i.severity === 'critical').length}
- Maintainability: ${consolidatedResults.codeQuality.metrics.maintainability}/100
` : 'Not analyzed'}

**Test Generation Results:**
${consolidatedResults.testGeneration ? `
- Tests Generated: ${consolidatedResults.testGeneration.testsGenerated}
- Coverage Improvement: ${consolidatedResults.testGeneration.coverageImprovement}%
- Test Files: ${consolidatedResults.testGeneration.testFiles.length}
` : 'Not analyzed'}

**Security Scan Results:**
${consolidatedResults.security ? `
- Security Score: ${consolidatedResults.security.score}/100
- Vulnerabilities: ${consolidatedResults.security.vulnerabilities.length}
- Critical Vulnerabilities: ${consolidatedResults.security.vulnerabilities.filter((v: any) => v.severity === 'critical').length}
- Dependency Issues: ${consolidatedResults.security.dependencies.length}
- Secrets Found: ${consolidatedResults.security.secrets.length}
` : 'Not analyzed'}

Provide:
1. Executive Summary (2-3 sentences for C-level stakeholders)
2. Key Findings (5-7 bullet points highlighting most important discoveries)
3. Risk Assessment (overall risk level and primary concerns)
4. Business Impact (how findings affect product delivery, security, maintenance costs)

Focus on business language and actionable insights.`;

    try {
      const response = await this.processWithAI(insightsPrompt, {
        maxTokens: 2048,
        temperature: 0.3
      });

      return this.parseInsightsResponse(response);
    } catch (error) {
      console.error('❌ Failed to generate insights:', error);
      return this.getDefaultInsights(consolidatedResults);
    }
  }

  private parseInsightsResponse(response: string): {
    executiveSummary: string;
    keyFindings: string[];
    riskAssessment: string;
    businessImpact: string;
  } {
    // Simple parsing (in production, use structured output)
    const sections = response.split('\n\n');
    
    return {
      executiveSummary: sections.find(s => s.includes('Executive Summary'))?.replace(/.*Executive Summary:?\s*/i, '') || 'Analysis completed successfully.',
      keyFindings: sections.find(s => s.includes('Key Findings'))?.split('\n').filter(line => line.trim().startsWith('-')).map(line => line.replace(/^-\s*/, '')) || [],
      riskAssessment: sections.find(s => s.includes('Risk Assessment'))?.replace(/.*Risk Assessment:?\s*/i, '') || 'Medium risk level identified.',
      businessImpact: sections.find(s => s.includes('Business Impact'))?.replace(/.*Business Impact:?\s*/i, '') || 'Moderate impact on development velocity.'
    };
  }

  private getDefaultInsights(consolidatedResults: ConsolidatedResults): {
    executiveSummary: string;
    keyFindings: string[];
    riskAssessment: string;
    businessImpact: string;
  } {
    const codeScore = consolidatedResults.codeQuality?.score || 0;
    const securityScore = consolidatedResults.security?.score || 0;
    
    return {
      executiveSummary: `Code analysis completed for ${consolidatedResults.metadata.repository}. Overall code quality score: ${codeScore}/100, Security score: ${securityScore}/100.`,
      keyFindings: [
        'Code quality assessment completed',
        'Security vulnerability scan performed',
        'Test generation recommendations provided',
        'Improvement opportunities identified'
      ],
      riskAssessment: 'Medium risk level - standard development practices with room for improvement',
      businessImpact: 'Moderate impact on development velocity and maintenance costs'
    };
  }

  private async generateActionPlan(
    consolidatedResults: ConsolidatedResults, 
    insights: any
  ): Promise<ActionItem[]> {
    const actionItems: ActionItem[] = [];

    // Generate action items from code quality issues
    if (consolidatedResults.codeQuality) {
      const criticalIssues = consolidatedResults.codeQuality.issues.filter(i => i.severity === 'critical');
      criticalIssues.slice(0, 3).forEach((issue, index) => {
        actionItems.push({
          id: `code-${index + 1}`,
          priority: 'critical',
          category: 'Code Quality',
          title: `Fix Critical Code Issue: ${issue.category}`,
          description: issue.message,
          effort: 'medium',
          impact: 'high'
        });
      });
    }

    // Generate action items from security issues
    if (consolidatedResults.security) {
      const criticalVulns = consolidatedResults.security.vulnerabilities.filter((v: any) => v.severity === 'critical');
      criticalVulns.slice(0, 2).forEach((vuln: any, index: number) => {
        actionItems.push({
          id: `security-${index + 1}`,
          priority: 'critical',
          category: 'Security',
          title: `Fix Security Vulnerability: ${vuln.cwe || 'Security Issue'}`,
          description: vuln.description,
          effort: 'high',
          impact: 'high'
        });
      });
    }

    // Generate action items from test generation
    if (consolidatedResults.testGeneration) {
      actionItems.push({
        id: 'testing-1',
        priority: 'high',
        category: 'Testing',
        title: 'Implement Generated Test Suite',
        description: `Add ${consolidatedResults.testGeneration.testsGenerated} generated tests to improve coverage by ${consolidatedResults.testGeneration.coverageImprovement}%`,
        effort: 'medium',
        impact: 'medium'
      });
    }

    // Add general improvement items
    actionItems.push({
      id: 'process-1',
      priority: 'medium',
      category: 'Process',
      title: 'Establish Continuous Code Quality Monitoring',
      description: 'Set up automated code quality checks in CI/CD pipeline',
      effort: 'low',
      impact: 'medium'
    });

    return actionItems.slice(0, 10); // Limit to top 10 items
  }

  private async generateReports(
    consolidatedResults: ConsolidatedResults,
    insights: any,
    actionPlan: ActionItem[],
    payload: ReportGenerationTask
  ): Promise<Record<ReportFormat, string>> {
    const reports: Record<ReportFormat, string> = {} as Record<ReportFormat, string>;

    for (const format of payload.format) {
      this.updateProgress(60 + (payload.format.indexOf(format) / payload.format.length) * 20);
      
      switch (format) {
        case ReportFormat.HTML:
          reports[format] = await this.generateHTMLReport(consolidatedResults, insights, actionPlan);
          break;
        case ReportFormat.MARKDOWN:
          reports[format] = await this.generateMarkdownReport(consolidatedResults, insights, actionPlan);
          break;
        case ReportFormat.JSON:
          reports[format] = this.generateJSONReport(consolidatedResults, insights, actionPlan);
          break;
      }
    }

    return reports;
  }

  private async generateHTMLReport(
    consolidatedResults: ConsolidatedResults,
    insights: any,
    actionPlan: ActionItem[]
  ): Promise<string> {
    return `<!DOCTYPE html>
<html>
<head>
    <title>Code Analysis Report - ${consolidatedResults.metadata.repository}</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 1200px; margin: 0 auto; padding: 20px; }
        .header { background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .section { margin-bottom: 30px; }
        .metric { display: inline-block; background: #e9ecef; padding: 10px; margin: 5px; border-radius: 4px; }
        .critical { color: #dc3545; }
        .high { color: #fd7e14; }
        .medium { color: #ffc107; }
        .low { color: #28a745; }
        .action-item { border-left: 4px solid #007bff; padding: 10px; margin: 10px 0; background: #f8f9fa; }
        table { width: 100%; border-collapse: collapse; margin: 10px 0; }
        th, td { border: 1px solid #dee2e6; padding: 8px; text-align: left; }
        th { background: #e9ecef; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Code Analysis Report</h1>
        <p><strong>Repository:</strong> ${consolidatedResults.metadata.repository}</p>
        <p><strong>Analysis Date:</strong> ${new Date(consolidatedResults.metadata.analysisDate).toLocaleString()}</p>
        <p><strong>Analysis Depth:</strong> ${consolidatedResults.metadata.analysisDepth}</p>
    </div>

    <div class="section">
        <h2>Executive Summary</h2>
        <p>${insights.executiveSummary}</p>
    </div>

    <div class="section">
        <h2>Key Metrics</h2>
        ${consolidatedResults.codeQuality ? `<div class="metric">Code Quality: ${consolidatedResults.codeQuality.score}/100</div>` : ''}
        ${consolidatedResults.security ? `<div class="metric">Security Score: ${consolidatedResults.security.score}/100</div>` : ''}
        ${consolidatedResults.testGeneration ? `<div class="metric">Test Coverage Improvement: +${consolidatedResults.testGeneration.coverageImprovement}%</div>` : ''}
    </div>

    <div class="section">
        <h2>Priority Action Items</h2>
        ${actionPlan.slice(0, 5).map(item => `
            <div class="action-item">
                <h4 class="${item.priority}">${item.title}</h4>
                <p>${item.description}</p>
                <small><strong>Priority:</strong> ${item.priority} | <strong>Effort:</strong> ${item.effort} | <strong>Impact:</strong> ${item.impact}</small>
            </div>
        `).join('')}
    </div>

    <div class="section">
        <h2>Risk Assessment</h2>
        <p>${insights.riskAssessment}</p>
    </div>

    <div class="section">
        <h2>Business Impact</h2>
        <p>${insights.businessImpact}</p>
    </div>
</body>
</html>`;
  }

  private async generateMarkdownReport(
    consolidatedResults: ConsolidatedResults,
    insights: any,
    actionPlan: ActionItem[]
  ): Promise<string> {
    return `# Code Analysis Report

**Repository:** ${consolidatedResults.metadata.repository}  
**Analysis Date:** ${new Date(consolidatedResults.metadata.analysisDate).toLocaleString()}  
**Analysis Depth:** ${consolidatedResults.metadata.analysisDepth}

## Executive Summary

${insights.executiveSummary}

## Key Metrics

${consolidatedResults.codeQuality ? `- **Code Quality Score:** ${consolidatedResults.codeQuality.score}/100` : ''}
${consolidatedResults.security ? `- **Security Score:** ${consolidatedResults.security.score}/100` : ''}
${consolidatedResults.testGeneration ? `- **Test Coverage Improvement:** +${consolidatedResults.testGeneration.coverageImprovement}%` : ''}

## Key Findings

${insights.keyFindings.map((finding: string) => `- ${finding}`).join('\n')}

## Priority Action Items

${actionPlan.slice(0, 5).map((item, index) => `
### ${index + 1}. ${item.title} (${item.priority.toUpperCase()})

${item.description}

- **Category:** ${item.category}
- **Effort:** ${item.effort}
- **Impact:** ${item.impact}
`).join('\n')}

## Risk Assessment

${insights.riskAssessment}

## Business Impact

${insights.businessImpact}

## Detailed Results

### Code Quality Analysis
${consolidatedResults.codeQuality ? `
- **Total Issues:** ${consolidatedResults.codeQuality.issues.length}
- **Critical Issues:** ${consolidatedResults.codeQuality.issues.filter(i => i.severity === 'critical').length}
- **Lines of Code:** ${consolidatedResults.codeQuality.metrics.linesOfCode}
- **Maintainability Index:** ${consolidatedResults.codeQuality.metrics.maintainability}/100
` : 'Not analyzed'}

### Security Analysis
${consolidatedResults.security ? `
- **Vulnerabilities Found:** ${consolidatedResults.security.vulnerabilities.length}
- **Critical Vulnerabilities:** ${consolidatedResults.security.vulnerabilities.filter((v: any) => v.severity === 'critical').length}
- **Dependency Issues:** ${consolidatedResults.security.dependencies.length}
- **Secrets Detected:** ${consolidatedResults.security.secrets.length}
` : 'Not analyzed'}

### Test Generation
${consolidatedResults.testGeneration ? `
- **Tests Generated:** ${consolidatedResults.testGeneration.testsGenerated}
- **Test Files Created:** ${consolidatedResults.testGeneration.testFiles.length}
- **Estimated Coverage Improvement:** ${consolidatedResults.testGeneration.coverageImprovement}%
` : 'Not analyzed'}

---
*Report generated by AI Code Analysis Agent*`;
  }

  private generateJSONReport(
    consolidatedResults: ConsolidatedResults,
    insights: any,
    actionPlan: ActionItem[]
  ): string {
    const report = {
      metadata: consolidatedResults.metadata,
      insights,
      actionPlan,
      results: {
        codeQuality: consolidatedResults.codeQuality,
        testGeneration: consolidatedResults.testGeneration,
        security: consolidatedResults.security
      },
      summary: {
        totalIssues: (consolidatedResults.codeQuality?.issues.length || 0) + 
                     (consolidatedResults.security?.vulnerabilities.length || 0),
        averageScore: (() => {
          const scores = [
            consolidatedResults.codeQuality?.score,
            consolidatedResults.security?.score
          ].filter((score): score is number => typeof score === 'number');
          return scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
        })(),
        priorityItems: actionPlan.filter(item => item.priority === 'critical' || item.priority === 'high').length
      }
    };

    return JSON.stringify(report, null, 2);
  }

  private async packageReports(
    reports: Record<ReportFormat, string>,
    consolidatedResults: ConsolidatedResults,
    actionItems: ActionItem[]
  ): Promise<ReportResult> {
    
    // Calculate overall quality score
    const scores = [
      consolidatedResults.codeQuality?.score,
      consolidatedResults.security?.score
    ].filter(Boolean) as number[];
    
    const overallScore = scores.length > 0 
      ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
      : 0;

    return {
      summary: {
        overallScore,
        issuesFound: consolidatedResults.codeQuality?.issues?.length || 0,
        criticalIssues: consolidatedResults.codeQuality?.issues?.filter((i: any) => i.severity === 'critical').length || 0,
        testsGenerated: consolidatedResults.testGeneration?.testsGenerated || 0,
        vulnerabilities: consolidatedResults.security?.vulnerabilities?.length || 0,
        recommendations: actionItems.length,
        analysisTime: consolidatedResults.metadata.totalDuration
      },
      reports: Object.entries(reports).map(([format, content]) => ({
        format: format as ReportFormat,
        filename: `analysis-report.${format}`,
        content,
        size: content.length
      })),
      actionItems: await this.generateActionPlan(consolidatedResults, {})
    };
  }
} 