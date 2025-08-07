import { agentLogger } from '@/lib/logger';

export interface ReportData {
  sessionId: string;
  repository: {
    name: string;
    owner: string;
    url: string;
    language?: string;
    description?: string;
  };
  analysis: {
    startTime: Date;
    endTime: Date;
    duration: number;
    aiProvider: string;
    aiModel: string;
    analysisType: string;
  };
  summary: {
    overallScore: number;
    issuesFound: number;
    criticalIssues: number;
    testsGenerated: number;
    vulnerabilities: number;
    recommendations: number;
  };
  codeQuality?: {
    score: number;
    issues: Array<{
      id: string;
      severity: 'critical' | 'high' | 'medium' | 'low';
      type: string;
      message: string;
      file: string;
      line?: number;
      suggestion?: string;
    }>;
  };
  security?: {
    score: number;
    vulnerabilities: Array<{
      id: string;
      severity: 'critical' | 'high' | 'medium' | 'low';
      type: string;
      description: string;
      file: string;
      recommendation?: string;
    }>;
  };
  testing?: {
    coverage: number;
    tests: Array<{
      id: string;
      file: string;
      testType: string;
      coverage: number;
      generated: boolean;
    }>;
  };
  dataSource: {
    sessionFormat: string;
    realAnalysis: boolean;
    enhancedRecommendations: boolean;
    analysisTimestamp: string;
  };
}

export type ReportFormat = 'json' | 'html' | 'pdf' | 'csv';

export class ReportGenerator {
  private static instance: ReportGenerator;

  static getInstance(): ReportGenerator {
    if (!ReportGenerator.instance) {
      ReportGenerator.instance = new ReportGenerator();
    }
    return ReportGenerator.instance;
  }

  /**
   * Generate report in specified format
   */
  async generateReport(data: ReportData, format: ReportFormat): Promise<Buffer | string> {
    agentLogger.info('📊 Generating report', {
      sessionId: data.sessionId,
      format,
      repository: data.repository.name,
      dataSource: data.dataSource.sessionFormat
    });

    try {
      switch (format) {
        case 'json':
          return this.generateJSONReport(data);
        case 'html':
          return this.generateHTMLReport(data);
        case 'pdf':
          return await this.generatePDFReport(data);
        case 'csv':
          return this.generateCSVReport(data);
        default:
          throw new Error(`Unsupported report format: ${format}`);
      }
    } catch (error) {
      agentLogger.error('❌ Report generation failed', {
        sessionId: data.sessionId,
        format,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      throw error;
    }
  }

  /**
   * Generate JSON report
   */
  private generateJSONReport(data: ReportData): string {
    const jsonReport = {
      metadata: {
        reportType: 'GitHub AI Agent Analysis',
        version: '1.0',
        generatedAt: new Date().toISOString(),
        sessionId: data.sessionId
      },
      repository: data.repository,
      analysis: data.analysis,
      summary: data.summary,
      results: {
        codeQuality: data.codeQuality,
        security: data.security,
        testing: data.testing
      },
      dataSource: data.dataSource
    };

    return JSON.stringify(jsonReport, null, 2);
  }

  /**
   * Generate HTML report
   */
  private generateHTMLReport(data: ReportData): string {
    const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Analysis Report - ${data.repository.name}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6; 
            color: #333; 
            background: #f5f7fa; 
        }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .header { 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white; 
            padding: 40px 0; 
            margin-bottom: 30px;
            border-radius: 12px;
        }
        .header h1 { font-size: 2.5em; margin-bottom: 10px; }
        .header p { font-size: 1.2em; opacity: 0.9; }
        .card { 
            background: white; 
            border-radius: 12px; 
            padding: 24px; 
            margin-bottom: 24px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .summary-grid { 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); 
            gap: 20px;
            margin-bottom: 30px;
        }
        .metric { 
            text-align: center; 
            padding: 20px;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            border-radius: 12px;
        }
        .metric-value { font-size: 2.5em; font-weight: bold; margin-bottom: 5px; }
        .metric-label { font-size: 0.9em; opacity: 0.9; }
        .issue { 
            border-left: 4px solid #e74c3c; 
            padding: 12px; 
            margin: 8px 0;
            background: #fff5f5;
            border-radius: 0 8px 8px 0;
        }
        .issue.high { border-left-color: #e74c3c; background: #fff5f5; }
        .issue.medium { border-left-color: #f39c12; background: #fffbf0; }
        .issue.low { border-left-color: #3498db; background: #f0f8ff; }
        .vulnerability { 
            border-left: 4px solid #9b59b6; 
            padding: 12px; 
            margin: 8px 0;
            background: #faf5ff;
            border-radius: 0 8px 8px 0;
        }
        .test-item { 
            border-left: 4px solid #27ae60; 
            padding: 12px; 
            margin: 8px 0;
            background: #f0fff4;
            border-radius: 0 8px 8px 0;
        }
        .data-source {
            background: #e8f4fd;
            border: 1px solid #bee5eb;
            border-radius: 8px;
            padding: 16px;
            margin-bottom: 24px;
        }
        .badge { 
            display: inline-block; 
            padding: 4px 8px; 
            border-radius: 12px; 
            font-size: 0.8em;
            font-weight: bold;
        }
        .badge.real { background: #d4edda; color: #155724; }
        .badge.enhanced { background: #fff3cd; color: #856404; }
        .footer { 
            text-align: center; 
            padding: 20px; 
            color: #666; 
            border-top: 1px solid #eee;
            margin-top: 40px;
        }
        h2 { color: #2c3e50; margin-bottom: 16px; }
        h3 { color: #34495e; margin-bottom: 12px; }
        .file-path { font-family: monospace; background: #f8f9fa; padding: 2px 6px; border-radius: 4px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🤖 AI Analysis Report</h1>
            <p>Comprehensive analysis of ${data.repository.owner}/${data.repository.name}</p>
            <p style="margin-top: 10px; font-size: 1em;">
                Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
            </p>
        </div>

        <!-- Data Source Information -->
        <div class="data-source">
            <h3>📋 Analysis Information</h3>
            <p><strong>Session ID:</strong> <code>${data.sessionId}</code></p>
            <p><strong>Workflow:</strong> ${data.dataSource.sessionFormat}</p>
            <p><strong>Analysis Type:</strong> 
                <span class="badge ${data.dataSource.realAnalysis ? 'real' : 'enhanced'}">
                    ${data.dataSource.realAnalysis ? 'Real Analysis with Findings' : 'Clean Repository with Enhanced Recommendations'}
                </span>
            </p>
            <p><strong>Duration:</strong> ${Math.round(data.analysis.duration / 1000)} seconds</p>
            <p><strong>AI Provider:</strong> ${data.analysis.aiProvider} (${data.analysis.aiModel})</p>
        </div>

        <!-- Summary Metrics -->
        <div class="summary-grid">
            <div class="metric">
                <div class="metric-value">${data.summary.overallScore}</div>
                <div class="metric-label">Overall Score</div>
            </div>
            <div class="metric">
                <div class="metric-value">${data.summary.issuesFound}</div>
                <div class="metric-label">Issues Found</div>
            </div>
            <div class="metric">
                <div class="metric-value">${data.summary.criticalIssues}</div>
                <div class="metric-label">Critical Issues</div>
            </div>
            <div class="metric">
                <div class="metric-value">${data.summary.vulnerabilities}</div>
                <div class="metric-label">Vulnerabilities</div>
            </div>
        </div>

        <!-- Code Quality Issues -->
        ${data.codeQuality ? `
        <div class="card">
            <h2>📊 Code Quality Analysis</h2>
            <p><strong>Score:</strong> ${data.codeQuality.score}/100</p>
            ${data.codeQuality.issues.length > 0 ? `
                <h3>Issues Found:</h3>
                ${data.codeQuality.issues.map(issue => `
                    <div class="issue ${issue.severity}">
                        <strong>${issue.type}</strong> (${issue.severity})<br>
                        <span class="file-path">${issue.file}${issue.line ? `:${issue.line}` : ''}</span><br>
                        ${issue.message}
                        ${issue.suggestion ? `<br><strong>Suggestion:</strong> ${issue.suggestion}` : ''}
                    </div>
                `).join('')}
            ` : '<p>✅ No code quality issues found. Excellent work!</p>'}
        </div>
        ` : ''}

        <!-- Security Analysis -->
        ${data.security ? `
        <div class="card">
            <h2>🛡️ Security Analysis</h2>
            <p><strong>Score:</strong> ${data.security.score}/100</p>
            ${data.security.vulnerabilities.length > 0 ? `
                <h3>Vulnerabilities Found:</h3>
                ${data.security.vulnerabilities.map(vuln => `
                    <div class="vulnerability">
                        <strong>${vuln.type}</strong> (${vuln.severity})<br>
                        <span class="file-path">${vuln.file}</span><br>
                        ${vuln.description}
                        ${vuln.recommendation ? `<br><strong>Recommendation:</strong> ${vuln.recommendation}` : ''}
                    </div>
                `).join('')}
            ` : '<p>✅ No security vulnerabilities found. Your code is secure!</p>'}
        </div>
        ` : ''}

        <!-- Testing Analysis -->
        ${data.testing ? `
        <div class="card">
            <h2>🧪 Testing Analysis</h2>
            <p><strong>Coverage:</strong> ${data.testing.coverage}%</p>
            ${data.testing.tests.length > 0 ? `
                <h3>Test Files:</h3>
                ${data.testing.tests.map(test => `
                    <div class="test-item">
                        <strong>${test.testType}</strong><br>
                        <span class="file-path">${test.file}</span><br>
                        Coverage: ${test.coverage}% • ${test.generated ? 'Generated' : 'Existing'}
                    </div>
                `).join('')}
            ` : '<p>💡 Consider adding tests to improve code reliability.</p>'}
        </div>
        ` : ''}

        <div class="footer">
            <p>Generated by GitHub AI Agent • <a href="https://github.com/${data.repository.owner}/${data.repository.name}">View Repository</a></p>
        </div>
    </div>
</body>
</html>`;

    return htmlTemplate;
  }

  /**
   * Generate PDF report (simplified HTML to PDF conversion)
   */
  private async generatePDFReport(data: ReportData): Promise<Buffer> {
    // For now, return a simple text-based PDF content
    // In production, you would use a library like puppeteer or jsPDF
    const pdfContent = `
GITHUB AI AGENT - ANALYSIS REPORT
=================================

Repository: ${data.repository.owner}/${data.repository.name}
Generated: ${new Date().toISOString()}
Session ID: ${data.sessionId}

SUMMARY
-------
Overall Score: ${data.summary.overallScore}/100
Issues Found: ${data.summary.issuesFound}
Critical Issues: ${data.summary.criticalIssues}
Vulnerabilities: ${data.summary.vulnerabilities}
Tests Generated: ${data.summary.testsGenerated}

ANALYSIS DETAILS
----------------
AI Provider: ${data.analysis.aiProvider} (${data.analysis.aiModel})
Analysis Type: ${data.analysis.analysisType}
Duration: ${Math.round(data.analysis.duration / 1000)} seconds
Data Source: ${data.dataSource.sessionFormat}

${data.codeQuality ? `
CODE QUALITY (Score: ${data.codeQuality.score}/100)
${data.codeQuality.issues.length > 0 ? 
  data.codeQuality.issues.map(issue => 
    `- ${issue.severity.toUpperCase()}: ${issue.message} (${issue.file})`
  ).join('\n') : 
  '✅ No code quality issues found'
}
` : ''}

${data.security ? `
SECURITY ANALYSIS (Score: ${data.security.score}/100)
${data.security.vulnerabilities.length > 0 ? 
  data.security.vulnerabilities.map(vuln => 
    `- ${vuln.severity.toUpperCase()}: ${vuln.description} (${vuln.file})`
  ).join('\n') : 
  '✅ No security vulnerabilities found'
}
` : ''}

${data.testing ? `
TESTING ANALYSIS (Coverage: ${data.testing.coverage}%)
${data.testing.tests.length > 0 ? 
  data.testing.tests.map(test => 
    `- ${test.testType}: ${test.file} (${test.coverage}% coverage)`
  ).join('\n') : 
  '💡 Consider adding tests to improve code reliability'
}
` : ''}

---
Generated by GitHub AI Agent
Repository: https://github.com/${data.repository.owner}/${data.repository.name}
    `.trim();

    return Buffer.from(pdfContent, 'utf-8');
  }

  /**
   * Generate CSV report
   */
  private generateCSVReport(data: ReportData): string {
    const rows = [
      ['Metric', 'Value'],
      ['Repository', `${data.repository.owner}/${data.repository.name}`],
      ['Session ID', data.sessionId],
      ['Overall Score', data.summary.overallScore.toString()],
      ['Issues Found', data.summary.issuesFound.toString()],
      ['Critical Issues', data.summary.criticalIssues.toString()],
      ['Vulnerabilities', data.summary.vulnerabilities.toString()],
      ['Tests Generated', data.summary.testsGenerated.toString()],
      ['AI Provider', data.analysis.aiProvider],
      ['AI Model', data.analysis.aiModel],
      ['Analysis Duration (seconds)', Math.round(data.analysis.duration / 1000).toString()],
      ['Data Source', data.dataSource.sessionFormat],
      ['Real Analysis', data.dataSource.realAnalysis.toString()],
      ['Enhanced Recommendations', data.dataSource.enhancedRecommendations.toString()]
    ];

    // Add issues if present
    if (data.codeQuality && data.codeQuality.issues.length > 0) {
      rows.push(['', '']); // Empty row
      rows.push(['Code Quality Issues', '']);
      data.codeQuality.issues.forEach((issue, index) => {
        rows.push([
          `Issue ${index + 1}`,
          `${issue.severity} - ${issue.message} (${issue.file})`
        ]);
      });
    }

    // Add vulnerabilities if present
    if (data.security && data.security.vulnerabilities.length > 0) {
      rows.push(['', '']); // Empty row
      rows.push(['Security Vulnerabilities', '']);
      data.security.vulnerabilities.forEach((vuln, index) => {
        rows.push([
          `Vulnerability ${index + 1}`,
          `${vuln.severity} - ${vuln.description} (${vuln.file})`
        ]);
      });
    }

    return rows.map(row => 
      row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(',')
    ).join('\n');
  }

  /**
   * Get appropriate MIME type for format
   */
  getMimeType(format: ReportFormat): string {
    const mimeTypes: Record<ReportFormat, string> = {
      json: 'application/json',
      html: 'text/html',
      pdf: 'application/pdf',
      csv: 'text/csv'
    };
    return mimeTypes[format];
  }

  /**
   * Get appropriate file extension for format
   */
  getFileExtension(format: ReportFormat): string {
    return `.${format}`;
  }
}