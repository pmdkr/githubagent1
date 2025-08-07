import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { createGitHubAPI } from '@/lib/github';
import { metrics, MetricCategory } from '@/lib/metrics';
import { apiLogger } from '@/lib/logger';

// GET: Fetch individual file content
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ owner: string; repo: string }> }
) {
  const startTime = Date.now();
  const endpoint = 'repositories/[owner]/[repo]/files';

  try {
    const session = await auth();
    
    if (!session?.accessToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { owner, repo } = await params;
    const { searchParams } = new URL(request.url);
    const path = searchParams.get('path');

    if (!path) {
      return NextResponse.json(
        { error: 'File path is required' },
        { status: 400 }
      );
    }

    const gitHubAPI = createGitHubAPI(session.accessToken);
    
    // Fetch file content
    const fileData = await gitHubAPI.getFileContent(owner, repo, path);

    // Decode base64 content if it's encoded
    let decodedContent = '';
    if (fileData.content && fileData.encoding === 'base64') {
      try {
        decodedContent = Buffer.from(fileData.content, 'base64').toString('utf-8');
      } catch (error) {
        // If decoding fails, the file might be binary
        apiLogger.warn('Failed to decode file content - likely binary file', {
          owner,
          repo,
          path,
          encoding: fileData.encoding,
          size: fileData.size
        });
        
        return NextResponse.json(
          { error: 'Binary file content cannot be displayed' },
          { status: 415 } // Unsupported Media Type
        );
      }
    } else {
      decodedContent = fileData.content || '';
    }

    // Check file size limits (GitHub API has limits, but let's be extra careful)
    const maxDisplaySize = 1024 * 1024; // 1MB limit for display
    if (decodedContent.length > maxDisplaySize) {
      return NextResponse.json(
        { 
          error: 'File too large to display',
          message: `File size (${decodedContent.length} bytes) exceeds display limit (${maxDisplaySize} bytes)`,
          size: decodedContent.length,
          maxSize: maxDisplaySize
        },
        { status: 413 } // Payload Too Large
      );
    }

    // Detect file language/type for syntax highlighting
    const getFileLanguage = (fileName: string): string => {
      const extension = fileName.split('.').pop()?.toLowerCase();
      const languageMap: Record<string, string> = {
        'js': 'javascript',
        'jsx': 'javascript',
        'ts': 'typescript',
        'tsx': 'typescript',
        'py': 'python',
        'java': 'java',
        'cpp': 'cpp',
        'c': 'c',
        'cs': 'csharp',
        'php': 'php',
        'rb': 'ruby',
        'go': 'go',
        'rs': 'rust',
        'swift': 'swift',
        'kt': 'kotlin',
        'dart': 'dart',
        'html': 'html',
        'css': 'css',
        'scss': 'scss',
        'sass': 'sass',
        'less': 'less',
        'json': 'json',
        'xml': 'xml',
        'yaml': 'yaml',
        'yml': 'yaml',
        'md': 'markdown',
        'sh': 'bash',
        'bash': 'bash',
        'zsh': 'bash',
        'fish': 'bash',
        'ps1': 'powershell',
        'sql': 'sql',
        'dockerfile': 'dockerfile',
        'vim': 'vim',
        'lua': 'lua',
        'r': 'r',
        'matlab': 'matlab',
        'scala': 'scala',
        'clj': 'clojure',
        'hs': 'haskell',
        'elm': 'elm',
        'ex': 'elixir',
        'exs': 'elixir'
      };

      return languageMap[extension || ''] || 'text';
    };

    const responseData = {
      owner,
      repo,
      path,
      name: fileData.name,
      content: decodedContent,
      size: fileData.size,
      sha: fileData.sha,
      language: getFileLanguage(fileData.name),
      encoding: fileData.encoding,
      download_url: fileData.download_url,
      html_url: fileData.html_url,
      fetchedAt: new Date().toISOString(),
      // Line count for display purposes
      lineCount: decodedContent.split('\n').length
    };

    // Record metrics
    const responseTime = Date.now() - startTime;
    metrics.recordValue('api_response_time', MetricCategory.API, responseTime, { endpoint });
    metrics.incrementCounter('successful_requests', MetricCategory.API, { endpoint });
    metrics.recordValue('file_size_fetched', MetricCategory.API, fileData.size, { 
      endpoint,
      language: responseData.language 
    });

    apiLogger.info('File content fetched successfully', {
      owner,
      repo,
      path,
      size: fileData.size,
      language: responseData.language,
      lineCount: responseData.lineCount,
      responseTime,
      userId: session.user?.id
    });

    return NextResponse.json(responseData);

  } catch (error) {
    const responseTime = Date.now() - startTime;
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    metrics.incrementCounter('api_errors', MetricCategory.API, { 
      endpoint, 
      errorType: error instanceof Error ? error.name : 'unknown' 
    });

    if (error instanceof Error && error.message.includes('403')) {
      apiLogger.error('Rate limit or permission error', {
        endpoint,
        error: errorMessage,
        responseTime
      });
      
      return NextResponse.json(
        { error: 'Rate limit exceeded or insufficient permissions' },
        { status: 403 }
      );
    }
    
    if (error instanceof Error && error.message.includes('404')) {
      apiLogger.warn('File not found', {
        endpoint,
        error: errorMessage,
        responseTime
      });
      
      return NextResponse.json(
        { error: 'File not found' },
        { status: 404 }
      );
    }
    
    apiLogger.error('Server error fetching file content', {
      endpoint,
      error: errorMessage,
      responseTime
    }, error instanceof Error ? error : undefined);
    
    return NextResponse.json(
      { error: 'Failed to fetch file content' },
      { status: 500 }
    );
  }
}