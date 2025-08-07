import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { githubAgentWorkflow } from '@/agents/init/AgentWorkflowInitializer';
import { agentLogger } from '@/lib/logger';

// GET: Download analysis report in specified format
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ format: string }> }
) {
  const startTime = Date.now();
  
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { format } = await params;
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID required' },
        { status: 400 }
      );
    }

    if (!['json', 'html', 'pdf', 'csv', 'detailed-analysis'].includes(format)) {
      return NextResponse.json(
        { error: 'Unsupported format. Supported: json, html, pdf, csv, detailed-analysis' },
        { status: 400 }
      );
    }

    // Get workflow status and results
    const workflowStatus = await githubAgentWorkflow.getAnalysisStatus(sessionId);
    if (!workflowStatus.success) {
      return NextResponse.json(
        { error: 'Analysis session not found or not accessible' },
        { status: 404 }
      );
    }

    agentLogger.info('Generating report for download', {
      sessionId,
      format,
      userId: session.user.id
    });

    let reportContent: string;
    let contentType: string;
    let filename: string;

    switch (format) {
      case 'json':
        const jsonReport = await generateJSONReport(sessionId, workflowStatus);
        reportContent = JSON.stringify(jsonReport, null, 2);
        contentType = 'application/json';
        filename = `analysis-report-${sessionId}.json`;
        break;

      case 'html':
        reportContent = await generateHTMLReport(sessionId, workflowStatus);
        contentType = 'text/html';
        filename = `analysis-report-${sessionId}.html`;
        break;

      case 'pdf':
        // For PDF, we'll generate HTML and let the client handle PDF conversion
        // In a production environment, you might use puppeteer or similar
        const pdfContent = await generateHTMLReport(sessionId, workflowStatus, true);
        reportContent = pdfContent;
        contentType = 'text/html';
        filename = `analysis-report-${sessionId}.html`;
        break;

      case 'csv':
        reportContent = await generateCSVReport(sessionId, workflowStatus);
        contentType = 'text/csv';
        filename = `analysis-report-${sessionId}.csv`;
        break;

      case 'detailed-analysis':
        const detailedReport = await generateDetailedAnalysisReport(sessionId);
        reportContent = JSON.stringify(detailedReport, null, 2);
        contentType = 'application/json';
        filename = `detailed-analysis-${sessionId}.json`;
        break;

      default:
        throw new Error(`Unsupported format: ${format}`);
    }

    const responseTime = Date.now() - startTime;

    agentLogger.info('Report generated successfully', {
      sessionId,
      format,
      userId: session.user.id,
      reportSize: reportContent.length,
      responseTime
    });

    // Return the file content with appropriate headers for download
    return new NextResponse(reportContent, {
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': reportContent.length.toString(),
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    agentLogger.error('Report generation failed', {
      format: (await params).format,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      responseTime
    });

    return NextResponse.json(
      { 
        error: 'Failed to generate report',
        message: 'Could not generate the requested report format',
        details: process.env.NODE_ENV === 'development' 
          ? (error instanceof Error ? error.message : 'Unknown error')
          : undefined
      },
      { status: 500 }
    );
  }
}

// Generate JSON report
async function generateJSONReport(sessionId: string, workflowStatus: any) {
  const timestamp = new Date().toISOString();
  
  return {
    metadata: {
      sessionId,
      generatedAt: timestamp,
      reportType: 'json',
      version: '1.0'
    },
    workflowStatus: {
      status: workflowStatus.status,
      progress: workflowStatus.progress,
      currentStep: workflowStatus.currentStep,
      stepProgress: workflowStatus.stepProgress
    },
    results: workflowStatus.results ? Object.fromEntries(workflowStatus.results) : {},
    tasks: workflowStatus.tasks || [],
    summary: {
      totalTasks: workflowStatus.tasks?.length || 0,
      completedTasks: workflowStatus.tasks?.filter((t: any) => t.status === 'completed').length || 0,
      failedTasks: workflowStatus.tasks?.filter((t: any) => t.status === 'failed').length || 0,
      progress: workflowStatus.progress || 0
    }
  };
}

// Generate HTML report
async function generateHTMLReport(sessionId: string, workflowStatus: any, forPDF = false) {
  const timestamp = new Date().toLocaleString();
  const isPDFMode = forPDF;
  
  const results = workflowStatus.results ? Object.fromEntries(workflowStatus.results) : {};
  const tasks = workflowStatus.tasks || [];
  
  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GitHub AI Agent Analysis Report - ${sessionId}</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            background: ${isPDFMode ? '#fff' : '#f5f5f5'};
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            border-radius: 10px;
            margin-bottom: 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 2.5em;
        }
        .header p {
            margin: 10px 0 0 0;
            opacity: 0.9;
        }
        .section {
            background: white;
            padding: 25px;
            margin-bottom: 20px;
            border-radius: 8px;
            box-shadow: ${isPDFMode ? 'none' : '0 2px 10px rgba(0,0,0,0.1)'};
            border: ${isPDFMode ? '1px solid #ddd' : 'none'};
        }
        .section h2 {
            color: #667eea;
            border-bottom: 2px solid #667eea;
            padding-bottom: 10px;
            margin-top: 0;
        }
        .status-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.8em;
            font-weight: bold;
            text-transform: uppercase;
        }
        .status-completed { background: #d4edda; color: #155724; }
        .status-running { background: #fff3cd; color: #856404; }
        .status-failed { background: #f8d7da; color: #721c24; }
        .status-pending { background: #e2e3e5; color: #383d41; }
        .progress-bar {
            width: 100%;
            height: 20px;
            background: #e9ecef;
            border-radius: 10px;
            overflow: hidden;
            margin: 10px 0;
        }
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #667eea, #764ba2);
            transition: width 0.3s ease;
        }
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin: 20px 0;
        }
        .metric-card {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
            border-left: 4px solid #667eea;
        }
        .metric-value {
            font-size: 2em;
            font-weight: bold;
            color: #667eea;
        }
        .metric-label {
            color: #6c757d;
            font-size: 0.9em;
            margin-top: 5px;
        }
        .task-list {
            list-style: none;
            padding: 0;
        }
        .task-item {
            padding: 15px;
            margin-bottom: 10px;
            background: #f8f9fa;
            border-radius: 5px;
            border-left: 4px solid #dee2e6;
        }
        .task-item.completed {
            border-left-color: #28a745;
        }
        .task-item.failed {
            border-left-color: #dc3545;
        }
        .task-item.running {
            border-left-color: #ffc107;
        }
        .footer {
            text-align: center;
            padding: 20px;
            color: #6c757d;
            border-top: 1px solid #dee2e6;
            margin-top: 40px;
        }
        @media print {
            body { background: white; }
            .section { box-shadow: none; border: 1px solid #ddd; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🤖 GitHub AI Agent Analysis Report</h1>
        <p>Session ID: ${sessionId}</p>
        <p>Generated: ${timestamp}</p>
    </div>

    <div class="section">
        <h2>📊 Analysis Overview</h2>
        <div class="grid">
            <div class="metric-card">
                <div class="metric-value">${workflowStatus.progress || 0}%</div>
                <div class="metric-label">Progress</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">${tasks.filter((t: any) => t.status === 'completed').length}</div>
                <div class="metric-label">Completed Tasks</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">${tasks.length}</div>
                <div class="metric-label">Total Tasks</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">
                    <span class="status-badge status-${workflowStatus.status || 'pending'}">${workflowStatus.status || 'pending'}</span>
                </div>
                <div class="metric-label">Status</div>
            </div>
        </div>
        
        <div class="progress-bar">
            <div class="progress-fill" style="width: ${workflowStatus.progress || 0}%"></div>
        </div>
        
        ${workflowStatus.currentStep ? `
        <p><strong>Current Step:</strong> ${workflowStatus.currentStep.name} 
           (${workflowStatus.currentStep.stepNumber}/${workflowStatus.currentStep.totalSteps})</p>
        ` : ''}
    </div>

    <div class="section">
        <h2>📋 Task Execution Details</h2>
        <ul class="task-list">
            ${tasks.map((task: any) => `
            <li class="task-item ${task.status}">
                <strong>${task.type || task.id}</strong>
                <span class="status-badge status-${task.status}">${task.status}</span>
                <div style="margin-top: 8px; font-size: 0.9em; color: #6c757d;">
                    Progress: ${task.progress || 0}%
                    ${task.startTime ? ` • Started: ${new Date(task.startTime).toLocaleString()}` : ''}
                    ${task.endTime ? ` • Ended: ${new Date(task.endTime).toLocaleString()}` : ''}
                </div>
                ${task.error ? `<div style="color: #dc3545; margin-top: 5px; font-size: 0.9em;">Error: ${task.error}</div>` : ''}
            </li>
            `).join('')}
        </ul>
    </div>

    ${Object.keys(results).length > 0 ? `
    <div class="section">
        <h2>🔍 Analysis Results</h2>
        ${Object.entries(results).map(([key, value]) => `
        <div style="margin-bottom: 20px;">
            <h3 style="color: #495057;">${key.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}</h3>
            <pre style="background: #f8f9fa; padding: 15px; border-radius: 5px; overflow-x: auto; font-size: 0.9em;">${JSON.stringify(value, null, 2)}</pre>
        </div>
        `).join('')}
    </div>
    ` : ''}

    <div class="footer">
        <p>Generated by GitHub AI Agent Analysis System</p>
        <p>Report ID: ${sessionId} | Generated: ${timestamp}</p>
    </div>
</body>
</html>`;
  
  return htmlContent;
}

// Generate CSV report
async function generateCSVReport(sessionId: string, workflowStatus: any) {
  const tasks = workflowStatus.tasks || [];
  
  const csvHeader = 'Task ID,Task Type,Status,Progress,Start Time,End Time,Duration,Error\n';
  
  const csvRows = tasks.map((task: any) => {
    const startTime = task.startTime ? new Date(task.startTime).toISOString() : '';
    const endTime = task.endTime ? new Date(task.endTime).toISOString() : '';
    const duration = task.startTime && task.endTime 
      ? Math.round((new Date(task.endTime).getTime() - new Date(task.startTime).getTime()) / 1000)
      : '';
    
    return [
      task.id || '',
      task.type || '',
      task.status || '',
      task.progress || 0,
      startTime,
      endTime,
      duration,
      (task.error || '').replace(/"/g, '""') // Escape quotes
    ].map(field => `"${field}"`).join(',');
  }).join('\n');
  
  return csvHeader + csvRows;
}

// Generate detailed analysis report
async function generateDetailedAnalysisReport(sessionId: string) {
  try {
    // Get detailed analysis data from the detailed analysis API
    const detailedResponse = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/agents/detailed-analysis?sessionId=${sessionId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (detailedResponse.ok) {
      const detailedData = await detailedResponse.json();
      return {
        metadata: {
          sessionId,
          generatedAt: new Date().toISOString(),
          reportType: 'detailed-analysis',
          version: '1.0'
        },
        ...detailedData.data
      };
    } else {
      throw new Error('Failed to fetch detailed analysis data');
    }
  } catch (error) {
    // Fallback to basic workflow status if detailed analysis fails
    const workflowStatus = await githubAgentWorkflow.getAnalysisStatus(sessionId);
    return {
      metadata: {
        sessionId,
        generatedAt: new Date().toISOString(),
        reportType: 'detailed-analysis-fallback',
        version: '1.0',
        error: 'Detailed analysis unavailable, showing basic data'
      },
      workflowStatus
    };
  }
}