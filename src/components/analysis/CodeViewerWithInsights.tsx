'use client';

import React, { useState, useEffect } from 'react';
import { GitHubRepository } from '@/types/auth';
import { AIInsightsPanel } from './AIInsightsPanel';
import { SmartProgressDisplay } from './SmartProgressDisplay';
import hljs from 'highlight.js';
import 'highlight.js/styles/github-dark.css';

interface FileItem {
  name: string;
  path: string;
  type: 'file' | 'dir';
  size?: number;
  children?: FileItem[];
}

interface Issue {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  message: string;
  file: string;
  line?: number;
  suggestion?: string;
  agentType?: string;
}

interface CodeViewerWithInsightsProps {
  repository: GitHubRepository;
  analysisResults?: {
    sessionId: string;
    status: string;
    progress: number;
    summary: {
      overallScore: number;
      issuesFound: number;
      criticalIssues: number;
    };
    codeQuality?: {
      issues: Issue[];
      score: number;
    };
    security?: {
      vulnerabilities: Issue[];
      score: number;
    };
    performance?: {
      issues: Issue[];
      score: number;
    };
  };
  analysisType: 'code_quality' | 'security' | 'performance' | 'comprehensive';
  session?: {
    id: string;
    status: string;
    progress: number;
    tasks: any[];
  } | null;
  streamData?: {
    status: string;
    progress: number;
    currentStep?: any;
    stepProgress?: any;
    debug?: any;
  };
  onStartAnalysis?: () => void;
}

export function CodeViewerWithInsights({ 
  repository, 
  analysisResults, 
  analysisType,
  session,
  streamData,
  onStartAnalysis 
}: CodeViewerWithInsightsProps) {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [fileContent, setFileContent] = useState<string>('');
  const [fileLanguage, setFileLanguage] = useState<string>('text');
  const [highlightedContent, setHighlightedContent] = useState<string>('');
  const [repositoryFiles, setRepositoryFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIssue, setActiveIssue] = useState<Issue | null>(null);

  // Get issues for the currently selected analysis type
  const getRelevantIssues = (): Issue[] => {
    if (!analysisResults) return [];
    
    switch (analysisType) {
      case 'code_quality':
        return analysisResults.codeQuality?.issues || [];
      case 'security':
        return analysisResults.security?.vulnerabilities || [];
      case 'performance':
        return analysisResults.performance?.issues || [];
      case 'comprehensive':
        return [
          ...(analysisResults.codeQuality?.issues || []),
          ...(analysisResults.security?.vulnerabilities || []),
          ...(analysisResults.performance?.issues || [])
        ];
      default:
        return [];
    }
  };

  const relevantIssues = getRelevantIssues();
  const fileIssues = selectedFile ? relevantIssues.filter(issue => issue.file === selectedFile) : [];

  // Fetch repository structure
  useEffect(() => {
    const fetchRepositoryStructure = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/repositories/${repository.owner.login}/${repository.name}/structure?recursive=true`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch repository structure: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        setRepositoryFiles(data.items || []);
      } catch (error) {
        console.error('Failed to fetch repository structure:', error);
        // Fallback to empty array if fetch fails
        setRepositoryFiles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRepositoryStructure();
  }, [repository]);

  // Fetch file content when a file is selected
  useEffect(() => {
    const fetchFileContent = async () => {
      if (!selectedFile) return;
      
      try {
        setLoading(true);
        const response = await fetch(`/api/repositories/${repository.owner.login}/${repository.name}/files?path=${encodeURIComponent(selectedFile)}`);
        
        if (!response.ok) {
          if (response.status === 415) {
            // Binary file
            setFileContent('// Binary file - cannot display content');
          } else if (response.status === 413) {
            // File too large
            setFileContent('// File too large to display');
          } else {
            throw new Error(`Failed to fetch file content: ${response.status} ${response.statusText}`);
          }
          return;
        }
        
        const data = await response.json();
        const content = data.content || '// Empty file';
        const language = data.language || 'text';
        
        setFileContent(content);
        setFileLanguage(language);
      } catch (error) {
        console.error('Failed to fetch file content:', error);
        setFileContent('// Error loading file content');
        setFileLanguage('text');
      } finally {
        setLoading(false);
      }
    };

    fetchFileContent();
  }, [selectedFile, repository]);

  // Apply syntax highlighting when content or language changes
  useEffect(() => {
    if (!fileContent) {
      setHighlightedContent('');
      return;
    }

    try {
      if (fileLanguage !== 'text') {
        const result = hljs.highlight(fileContent, { 
          language: fileLanguage, 
          ignoreIllegals: true 
        });
        setHighlightedContent(result.value);
      } else {
        // For plain text, escape HTML to prevent XSS
        setHighlightedContent(fileContent.replace(/</g, '&lt;').replace(/>/g, '&gt;'));
      }
    } catch (error) {
      // Fallback to escaped plain text if highlighting fails
      console.warn('Syntax highlighting failed:', error);
      setHighlightedContent(fileContent.replace(/</g, '&lt;').replace(/>/g, '&gt;'));
    }
  }, [fileContent, fileLanguage]);

  // Get severity indicator for a file
  const getFileSeverityIndicator = (filePath: string): string => {
    const issues = relevantIssues.filter(issue => issue.file === filePath);
    if (issues.length === 0) return '🟢';
    
    const hasCritical = issues.some(issue => issue.severity === 'critical');
    const hasHigh = issues.some(issue => issue.severity === 'high');
    
    if (hasCritical) return '🔴';
    if (hasHigh) return '🟡';
    return '🟢';
  };

  // Enhanced file tree with interactive features
  const [expandedDirs, setExpandedDirs] = useState<Set<string>>(new Set());

  // Auto-expand directories containing issues
  useEffect(() => {
    if (relevantIssues.length > 0 && repositoryFiles.length > 0) {
      const dirsWithIssues = new Set<string>();
      
      relevantIssues.forEach(issue => {
        const filePath = issue.file;
        const pathParts = filePath.split('/');
        
        // Add all parent directories to expansion set
        for (let i = 1; i < pathParts.length; i++) {
          const dirPath = pathParts.slice(0, i).join('/');
          if (dirPath) {
            dirsWithIssues.add(dirPath);
          }
        }
      });
      
      if (dirsWithIssues.size > 0) {
        setExpandedDirs(prev => new Set([...prev, ...dirsWithIssues]));
      }
    }
  }, [relevantIssues, repositoryFiles]);
  
  const toggleDirectory = (dirPath: string) => {
    setExpandedDirs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(dirPath)) {
        newSet.delete(dirPath);
      } else {
        newSet.add(dirPath);
      }
      return newSet;
    });
  };

  // Get file language icon
  const getFileIcon = (fileName: string): string => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    const iconMap: Record<string, string> = {
      'js': '🟨', 'jsx': '🟨', 'ts': '🔷', 'tsx': '🔷',
      'py': '🐍', 'java': '☕', 'cpp': '⚙️', 'c': '⚙️',
      'html': '🌐', 'css': '🎨', 'scss': '🎨', 'less': '🎨',
      'json': '📋', 'xml': '📋', 'yaml': '📋', 'yml': '📋',
      'md': '📝', 'txt': '📄', 'sh': '🐚', 'sql': '🗃️',
      'docker': '🐳', 'dockerfile': '🐳',
      'git': '🔀', 'lock': '🔒', 'env': '🔑'
    };
    return iconMap[extension || ''] || '📄';
  };

  // Render file tree recursively with enhanced interactivity
  const renderFileTree = (files: FileItem[], level = 0): React.ReactNode => {
    return files.map((file) => (
      <div key={file.path}>
        {file.type === 'dir' ? (
          <div>
            <div 
              className="flex items-center space-x-2 py-1 text-sm cursor-pointer hover:bg-[#1a1d23] rounded px-2"
              style={{ paddingLeft: `${level * 16}px` }}
              onClick={() => toggleDirectory(file.path)}
            >
              <span className="text-[var(--text-secondary)]">
                {expandedDirs.has(file.path) ? '📂' : '📁'}
              </span>
              <span className="flex-1 text-[var(--text-secondary)]">{file.name}</span>
              {/* Directory issue count */}
              {(() => {
                const dirIssues = relevantIssues.filter(issue => issue.file.startsWith(file.path + '/'));
                return dirIssues.length > 0 ? (
                  <span className="text-xs bg-red-500/20 text-red-400 px-1 rounded">
                    {dirIssues.length}
                  </span>
                ) : null;
              })()}
              <span className="text-xs text-[var(--text-secondary)]">
                {expandedDirs.has(file.path) ? '▼' : '▶'}
              </span>
            </div>
            {/* Render children only if expanded */}
            {expandedDirs.has(file.path) && file.children && (
              <div>
                {renderFileTree(file.children, level + 1)}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div
              className={`group flex items-center space-x-2 py-1 text-sm cursor-pointer hover:bg-[#1a1d23] rounded px-2 relative ${
                selectedFile === file.path ? 'bg-[var(--accent-blue)]/20 text-[var(--accent-blue)]' : 'text-[var(--text-primary)]'
              }`}
              style={{ paddingLeft: `${level * 16}px` }}
              onClick={() => setSelectedFile(file.path)}
              onDoubleClick={() => {
                // Quick action: Jump to first issue in file
                const fileIssues = relevantIssues.filter(issue => issue.file === file.path);
                if (fileIssues.length > 0) {
                  setActiveIssue(fileIssues[0]);
                }
              }}
            >
              <span>{getFileSeverityIndicator(file.path)}</span>
              <span>{getFileIcon(file.name)}</span>
              <span className="flex-1 truncate">{file.name}</span>
              
              {/* Issue count badge */}
              {(() => {
                const fileIssueCount = relevantIssues.filter(issue => issue.file === file.path).length;
                return fileIssueCount > 0 ? (
                  <span className={`text-xs px-1 rounded ${
                    fileIssueCount > 5 ? 'bg-red-500/20 text-red-400' :
                    fileIssueCount > 2 ? 'bg-orange-500/20 text-orange-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {fileIssueCount}
                  </span>
                ) : null;
              })()}

              {/* Quick action buttons (show on hover) */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1">
                {relevantIssues.filter(issue => issue.file === file.path).length > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      const fileIssues = relevantIssues.filter(issue => issue.file === file.path);
                      if (fileIssues.length > 0) {
                        setSelectedFile(file.path);
                        setActiveIssue(fileIssues[0]);
                      }
                    }}
                    className="text-xs bg-red-500/20 hover:bg-red-500/40 text-red-400 px-1 py-0.5 rounded transition-colors"
                    title="Jump to first issue"
                  >
                    🎯
                  </button>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFile(file.path);
                  }}
                  className="text-xs bg-blue-500/20 hover:bg-blue-500/40 text-blue-400 px-1 py-0.5 rounded transition-colors"
                  title="Open file"
                >
                  👁️
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    ));
  };

  // Get analysis type icon and name for header display
  const getAnalysisInfo = () => {
    switch (analysisType) {
      case 'code_quality':
        return { icon: '📊', name: 'Code Quality Analysis', color: 'text-blue-400' };
      case 'security':
        return { icon: '🛡️', name: 'Security Analysis', color: 'text-green-400' };
      case 'performance':
        return { icon: '⚡', name: 'Performance Analysis', color: 'text-yellow-400' };
      case 'comprehensive':
        return { icon: '🔍', name: 'Comprehensive Analysis', color: 'text-purple-400' };
      default:
        return { icon: '🤖', name: 'AI Analysis', color: 'text-blue-400' };
    }
  };

  const analysisInfo = getAnalysisInfo();

  return (
    <div className="flex h-screen bg-[var(--background-color)]">
      {/* Left Panel: Code Viewer (60%) */}
      <div className="flex-1 flex flex-col border-r border-[var(--border-color)]">
        {/* File Explorer Header */}
        <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
          <div className="flex items-center space-x-3">
            <span className={analysisInfo.color}>{analysisInfo.icon}</span>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              {analysisInfo.name}
            </h2>
            <span className="text-sm text-[var(--text-secondary)]">
              {repository.owner.login}/{repository.name}
            </span>
          </div>
          
          {!analysisResults && session?.status !== 'running' && (
            <button
              onClick={onStartAnalysis}
              className="bg-[var(--accent-blue)] hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              🚀 Start Analysis
            </button>
          )}
        </div>

        <div className="flex flex-1">
          {/* File Explorer */}
          <div className="w-64 border-r border-[var(--border-color)] bg-[#0d1117] flex flex-col">
            {/* File Explorer Header */}
            <div className="p-3 border-b border-[var(--border-color)]">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-[var(--text-primary)] flex items-center space-x-2">
                  <span>📁</span>
                  <span>Files</span>
                </h3>
                
                {/* Quick action buttons */}
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setExpandedDirs(new Set())}
                    className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-2 py-1 rounded transition-colors"
                    title="Collapse all directories"
                  >
                    📁
                  </button>
                  <button
                    onClick={() => {
                      // Expand all directories (up to 2 levels to prevent performance issues)
                      const allDirs = new Set<string>();
                      const addDirs = (files: FileItem[], prefix = '') => {
                        files.forEach(file => {
                          if (file.type === 'dir') {
                            const fullPath = prefix ? `${prefix}/${file.name}` : file.name;
                            if (fullPath.split('/').length <= 2) {
                              allDirs.add(fullPath);
                            }
                            if (file.children) {
                              addDirs(file.children, fullPath);
                            }
                          }
                        });
                      };
                      addDirs(repositoryFiles);
                      setExpandedDirs(allDirs);
                    }}
                    className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-2 py-1 rounded transition-colors"
                    title="Expand all directories"
                  >
                    📂
                  </button>
                  {relevantIssues.length > 0 && (
                    <button
                      onClick={() => {
                        // Jump to first file with issues
                        const firstIssue = relevantIssues[0];
                        setSelectedFile(firstIssue.file);
                        setActiveIssue(firstIssue);
                      }}
                      className="text-xs bg-red-500/20 hover:bg-red-500/40 text-red-400 px-2 py-1 rounded transition-colors"
                      title="Jump to first issue"
                    >
                      🎯
                    </button>
                  )}
                </div>
              </div>
              
              {/* Issues summary */}
              {relevantIssues.length > 0 && (
                <div className="flex items-center justify-between text-xs">
                  <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded">
                    {relevantIssues.length} issues
                  </span>
                  <span className="text-[var(--text-secondary)]">
                    {relevantIssues.filter(i => i.severity === 'critical').length} critical
                  </span>
                </div>
              )}
            </div>
            
            {/* File Tree */}
            <div className="flex-1 p-3 overflow-auto">
              {loading ? (
                <div className="text-[var(--text-secondary)] text-sm">Loading files...</div>
              ) : (
                <div className="space-y-1">
                  {renderFileTree(repositoryFiles)}
                </div>
              )}
            </div>
          </div>

          {/* Code Content */}
          <div className="flex-1 flex flex-col">
            {session?.status === 'running' && !analysisResults ? (
              // Show progress display when analysis is running
              <div className="flex-1 flex items-center justify-center p-6">
                <div className="max-w-2xl w-full">
                  <SmartProgressDisplay
                    analysisType={analysisType}
                    streamData={streamData}
                    session={session}
                  />
                </div>
              </div>
            ) : selectedFile ? (
              <>
                {/* File Header */}
                <div className="flex items-center justify-between p-3 bg-[#161b22] border-b border-[var(--border-color)]">
                  <div className="flex items-center space-x-2">
                    <span>{getFileSeverityIndicator(selectedFile)}</span>
                    <span className="text-[var(--text-primary)] font-mono text-sm">{selectedFile}</span>
                    {fileLanguage !== 'text' && (
                      <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">
                        {fileLanguage}
                      </span>
                    )}
                    {fileIssues.length > 0 && (
                      <span className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs">
                        {fileIssues.length} issues
                      </span>
                    )}
                  </div>
                </div>

                {/* Code Display */}
                <div className="flex-1 relative">
                  <div className="p-4 text-sm font-mono h-full overflow-auto bg-[#0d1117]">
                    {highlightedContent.split('\n').map((line, index) => {
                      const lineNumber = index + 1;
                      const lineIssue = fileIssues.find(issue => issue.line === lineNumber);
                      
                      return (
                        <div 
                          key={index} 
                          className={`flex ${lineIssue ? 'bg-red-900/20 border-l-2 border-red-500' : ''}`}
                          onClick={() => lineIssue && setActiveIssue(lineIssue)}
                        >
                          <span className="text-[var(--text-secondary)] text-right w-10 mr-4 select-none">
                            {lineNumber}
                          </span>
                          <span className="flex-1 flex items-start">
                            {lineIssue && (
                              <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2 mt-1 cursor-pointer flex-shrink-0" />
                            )}
                            <code 
                              className="hljs flex-1"
                              dangerouslySetInnerHTML={{ __html: line }}
                            />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-[var(--text-secondary)]">
                <div className="text-center">
                  <div className="text-4xl mb-4">📂</div>
                  <p>Select a file to view its content</p>
                  <p className="text-sm mt-2">Files with issues are marked with colored indicators</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Panel: Enhanced AI Insights Panel */}
      <AIInsightsPanel
        analysisType={analysisType}
        analysisResults={analysisResults}
        selectedFile={selectedFile}
        fileIssues={fileIssues}
        activeIssue={activeIssue}
        onIssueSelect={setActiveIssue}
        onApplyFix={(issue) => {
          console.log('Apply fix for issue:', issue);
          // TODO: Implement actual fix application logic
        }}
        onExplainIssue={(issue) => {
          console.log('Explain issue:', issue);
          // TODO: Implement AI explanation modal/panel
        }}
        onFileSelect={setSelectedFile}
      />
    </div>
  );
}