import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { createGitHubAPI } from '@/lib/github';
import { metrics, MetricCategory } from '@/lib/metrics';
import { apiLogger } from '@/lib/logger';

interface FileItem {
  name: string;
  path: string;
  type: 'file' | 'dir';
  size?: number;
  children?: FileItem[];
  download_url?: string | null;
}

// GET: Fetch repository structure (file tree)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ owner: string; repo: string }> }
) {
  const startTime = Date.now();
  const endpoint = 'repositories/[owner]/[repo]/structure';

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
    const path = searchParams.get('path') || ''; // Optional path for subdirectories
    const recursive = searchParams.get('recursive') === 'true'; // Optional recursive fetch

    const gitHubAPI = createGitHubAPI(session.accessToken);
    
    // Fetch repository structure
    const buildFileTree = async (currentPath: string = ''): Promise<FileItem[]> => {
      try {
        const contents = await gitHubAPI.getRepositoryContents(owner, repo, currentPath);
        const items: FileItem[] = [];

        for (const item of contents) {
          const fileItem: FileItem = {
            name: item.name,
            path: item.path,
            type: item.type as 'file' | 'dir',
            size: item.size,
            download_url: item.download_url
          };

          // If it's a directory and recursive is enabled, fetch subdirectories
          if (item.type === 'dir' && recursive && currentPath.split('/').length < 3) {
            // Limit recursion depth to prevent performance issues
            try {
              fileItem.children = await buildFileTree(item.path);
            } catch (error) {
              // If we can't fetch subdirectory, just mark it as a directory without children
              apiLogger.warn('Failed to fetch subdirectory', {
                owner,
                repo,
                path: item.path,
                error: error instanceof Error ? error.message : 'Unknown error'
              });
            }
          }

          items.push(fileItem);
        }

        // Sort: directories first, then files, alphabetically
        return items.sort((a, b) => {
          if (a.type !== b.type) {
            return a.type === 'dir' ? -1 : 1;
          }
          return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
        });
      } catch (error) {
        if (error instanceof Error && error.message.includes('404')) {
          return []; // Empty directory or path doesn't exist
        }
        throw error;
      }
    };

    const fileTree = await buildFileTree(path);

    const responseData = {
      owner,
      repo,
      path: path || '/',
      items: fileTree,
      recursive,
      fetchedAt: new Date().toISOString()
    };

    // Record metrics
    const responseTime = Date.now() - startTime;
    metrics.recordValue('api_response_time', MetricCategory.API, responseTime, { endpoint });
    metrics.incrementCounter('successful_requests', MetricCategory.API, { endpoint });

    apiLogger.info('Repository structure fetched successfully', {
      owner,
      repo,
      path: path || '/',
      itemCount: fileTree.length,
      recursive,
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
      apiLogger.warn('Repository not found', {
        endpoint,
        error: errorMessage,
        responseTime
      });
      
      return NextResponse.json(
        { error: 'Repository or path not found' },
        { status: 404 }
      );
    }
    
    apiLogger.error('Server error fetching repository structure', {
      endpoint,
      error: errorMessage,
      responseTime
    }, error instanceof Error ? error : undefined);
    
    return NextResponse.json(
      { error: 'Failed to fetch repository structure' },
      { status: 500 }
    );
  }
}