import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { githubAgentWorkflow } from '@/agents/init/AgentWorkflowInitializer';
import { ReportGenerator, type ReportData, type ReportFormat } from '@/lib/reports/ReportGenerator';
import { agentLogger } from '@/lib/logger';

// POST: Generate report for analysis session
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { sessionId, format, repository } = body;

    if (!sessionId || !format) {
      return NextResponse.json(
        { error: 'Session ID and format are required' },
        { status: 400 }
      );
    }

    const supportedFormats: ReportFormat[] = ['json', 'html', 'pdf', 'csv'];
    if (!supportedFormats.includes(format)) {
      return NextResponse.json(
        { error: `Unsupported format. Supported formats: ${supportedFormats.join(', ')}` },
        { status: 400 }
      );
    }

    agentLogger.info('📊 Report generation requested', {
      sessionId,
      format,
      userId: session.user.id,
      repository: repository?.name
    });

    // Get analysis results from workflow
    const analysisStatus = await githubAgentWorkflow.getAnalysisStatus(sessionId);
    if (!analysisStatus.success) {
      return NextResponse.json(
        { error: 'Analysis session not found' },
        { status: 404 }
      );
    }

    // Fetch detailed results
    const response = await fetch(`${request.nextUrl.origin}/api/agents/results?sessionId=${sessionId}`, {
      headers: {
        'Cookie': request.headers.get('Cookie') || ''
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      agentLogger.error('Failed to fetch analysis results for report generation', {
        sessionId,
        status: response.status,
        statusText: response.statusText,
        error: errorText
      });
      throw new Error(`Failed to fetch analysis results: ${response.status} ${response.statusText}`);
    }

    const resultsData = await response.json();

    // Transform results data to report format
    const reportData: ReportData = {
      sessionId,
      repository: {
        name: repository?.name || 'Unknown',
        owner: repository?.owner || 'Unknown',
        url: repository?.html_url || '',
        language: repository?.language,
        description: repository?.description
      },
      analysis: {
        startTime: new Date(Date.now() - 300000), // 5 minutes ago as fallback
        endTime: new Date(),
        duration: 300, // 5 minutes default
        aiProvider: 'OpenAI', // Default, could be extracted from results
        aiModel: 'gpt-4o-mini', // Default, could be extracted from results
        analysisType: 'comprehensive'
      },
      summary: resultsData.summary || {
        overallScore: 0,
        issuesFound: 0,
        criticalIssues: 0,
        testsGenerated: 0,
        vulnerabilities: 0,
        recommendations: 0
      },
      codeQuality: resultsData.codeQuality ? {
        score: resultsData.codeQuality.score || 0,
        issues: resultsData.codeQuality.issues || []
      } : undefined,
      security: resultsData.securityScan ? {
        score: resultsData.securityScan.score || 0,
        vulnerabilities: resultsData.securityScan.vulnerabilities || []
      } : undefined,
      testing: resultsData.testGeneration ? {
        coverage: resultsData.testGeneration.coverage || 0,
        tests: resultsData.testGeneration.tests || []
      } : undefined,
      dataSource: resultsData.summary?.dataSource || {
        sessionFormat: sessionId.startsWith('seq-') ? 'sequential-workflow' : 'agent-orchestrator',
        realAnalysis: false,
        enhancedRecommendations: true,
        analysisTimestamp: new Date().toISOString()
      }
    };

    // Generate report
    const reportGenerator = ReportGenerator.getInstance();
    const reportContent = await reportGenerator.generateReport(reportData, format);

    agentLogger.info('✅ Report generated successfully', {
      sessionId,
      format,
      userId: session.user.id,
      reportSize: typeof reportContent === 'string' ? reportContent.length : reportContent.length,
      repository: repository?.name
    });

    // Return report for immediate download
    const mimeType = reportGenerator.getMimeType(format);
    const filename = `analysis-${sessionId}-${Date.now()}${reportGenerator.getFileExtension(format)}`;

    return new NextResponse(reportContent, {
      status: 200,
      headers: {
        'Content-Type': mimeType,
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      }
    });

  } catch (error) {
    agentLogger.error('❌ Report generation failed', {
      error: error instanceof Error ? error.message : 'Unknown error'
    });

    return NextResponse.json(
      { 
        error: 'Failed to generate report',
        message: 'Could not generate the requested report format'
      },
      { status: 500 }
    );
  }
}

// GET: Get available report formats
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formats = [
      {
        id: 'json',
        name: 'JSON',
        description: 'Machine-readable format with complete data',
        mimeType: 'application/json',
        icon: '📄'
      },
      {
        id: 'html',
        name: 'HTML',
        description: 'Interactive web report with styling',
        mimeType: 'text/html',
        icon: '🌐'
      },
      {
        id: 'pdf',
        name: 'PDF',
        description: 'Printable document format',
        mimeType: 'application/pdf',
        icon: '📋'
      },
      {
        id: 'csv',
        name: 'CSV',
        description: 'Spreadsheet-compatible format',
        mimeType: 'text/csv',
        icon: '📊'
      }
    ];

    return NextResponse.json({
      success: true,
      formats,
      message: 'Available report formats'
    });

  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to get report formats' },
      { status: 500 }
    );
  }
}