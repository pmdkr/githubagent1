interface FileIssue {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  message: string;
  line?: number;
  suggestion?: string;
  agentType?: string;
}

export interface FileData {
  path: string;
  name: string;
  extension: string;
  size?: number;
  issues: FileIssue[];
  issueCount: number;
  criticalCount: number;
  highCount: number;
  score: number; // 0-100 health score
  language?: string;
  isModified?: boolean;
  lastModified?: Date;
}

interface AnalysisResults {
  codeQuality?: {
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
    vulnerabilities: Array<{
      id: string;
      severity: 'critical' | 'high' | 'medium' | 'low';
      type: string;
      description: string;
      file: string;
      recommendation?: string;
    }>;
  };
  performance?: {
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
}

export function transformToFileNavigation(results: AnalysisResults): FileData[] {
  const fileMap = new Map<string, {
    issues: FileIssue[];
    criticalCount: number;
    highCount: number;
  }>();

  // Collect all issues by file
  const allIssues: Array<{
    file: string;
    issue: FileIssue;
  }> = [];

  // Process code quality issues
  if (results.codeQuality?.issues) {
    results.codeQuality.issues.forEach(issue => {
      allIssues.push({
        file: issue.file,
        issue: {
          id: issue.id,
          severity: issue.severity,
          type: issue.type,
          message: issue.message,
          line: issue.line,
          suggestion: issue.suggestion,
          agentType: 'code-quality'
        }
      });
    });
  }

  // Process security vulnerabilities
  if (results.security?.vulnerabilities) {
    results.security.vulnerabilities.forEach(vuln => {
      allIssues.push({
        file: vuln.file,
        issue: {
          id: vuln.id,
          severity: vuln.severity,
          type: vuln.type,
          message: vuln.description,
          suggestion: vuln.recommendation,
          agentType: 'security'
        }
      });
    });
  }

  // Process performance issues
  if (results.performance?.issues) {
    results.performance.issues.forEach(issue => {
      allIssues.push({
        file: issue.file,
        issue: {
          id: issue.id,
          severity: issue.severity,
          type: issue.type,
          message: issue.message,
          line: issue.line,
          suggestion: issue.suggestion,
          agentType: 'performance'
        }
      });
    });
  }

  // Group issues by file
  allIssues.forEach(({ file, issue }) => {
    if (!fileMap.has(file)) {
      fileMap.set(file, {
        issues: [],
        criticalCount: 0,
        highCount: 0
      });
    }

    const fileData = fileMap.get(file)!;
    fileData.issues.push(issue);

    if (issue.severity === 'critical') {
      fileData.criticalCount++;
    } else if (issue.severity === 'high') {
      fileData.highCount++;
    }
  });

  // Create FileData objects
  const files: FileData[] = [];

  fileMap.forEach((data, filePath) => {
    const fileName = extractFileName(filePath);
    const extension = extractFileExtension(filePath);
    const language = getLanguageFromExtension(extension);
    
    // Calculate health score based on issues
    const score = calculateHealthScore(data.issues);

    files.push({
      path: filePath,
      name: fileName,
      extension,
      issues: data.issues,
      issueCount: data.issues.length,
      criticalCount: data.criticalCount,
      highCount: data.highCount,
      score,
      language,
      size: estimateFileSize(data.issues.length), // Rough estimate
      isModified: false, // Would need git integration to determine
      lastModified: new Date() // Would need file system access
    });
  });

  // Add files without issues for completeness (if we had repository structure)
  // This would require additional repository scanning
  
  return files.sort((a, b) => {
    // Sort by severity first, then by issue count
    if (a.criticalCount !== b.criticalCount) return b.criticalCount - a.criticalCount;
    if (a.highCount !== b.highCount) return b.highCount - a.highCount;
    return b.issueCount - a.issueCount;
  });
}

function extractFileName(filePath: string): string {
  const parts = filePath.split('/');
  return parts[parts.length - 1] || filePath;
}

function extractFileExtension(filePath: string): string {
  const fileName = extractFileName(filePath);
  const dotIndex = fileName.lastIndexOf('.');
  return dotIndex > 0 ? fileName.substring(dotIndex + 1).toLowerCase() : '';
}

function getLanguageFromExtension(extension: string): string {
  const languageMap: Record<string, string> = {
    'js': 'JavaScript',
    'jsx': 'JavaScript',
    'ts': 'TypeScript',
    'tsx': 'TypeScript',
    'py': 'Python',
    'java': 'Java',
    'cpp': 'C++',
    'cc': 'C++',
    'cxx': 'C++',
    'c': 'C',
    'cs': 'C#',
    'php': 'PHP',
    'rb': 'Ruby',
    'go': 'Go',
    'rs': 'Rust',
    'swift': 'Swift',
    'kt': 'Kotlin',
    'scala': 'Scala',
    'html': 'HTML',
    'css': 'CSS',
    'scss': 'SCSS',
    'sass': 'Sass',
    'less': 'Less',
    'vue': 'Vue',
    'svelte': 'Svelte',
    'md': 'Markdown',
    'json': 'JSON',
    'xml': 'XML',
    'yaml': 'YAML',
    'yml': 'YAML',
    'toml': 'TOML',
    'ini': 'INI',
    'sh': 'Shell',
    'bash': 'Bash',
    'zsh': 'Zsh',
    'fish': 'Fish',
    'ps1': 'PowerShell',
    'sql': 'SQL',
    'r': 'R',
    'R': 'R',
    'matlab': 'MATLAB',
    'm': 'MATLAB'
  };

  return languageMap[extension] || 'Unknown';
}

function calculateHealthScore(issues: FileIssue[]): number {
  if (issues.length === 0) return 100;

  let totalDeduction = 0;
  const severityWeights = {
    critical: 25,
    high: 15,
    medium: 8,
    low: 3
  };

  issues.forEach(issue => {
    totalDeduction += severityWeights[issue.severity];
  });

  // Additional penalty for files with many issues
  const volumePenalty = Math.min(issues.length * 2, 20);
  totalDeduction += volumePenalty;

  // Bonus for fixable issues (shows the file is manageable)
  const fixableIssues = issues.filter(issue => issue.suggestion).length;
  const fixableBonus = Math.min(fixableIssues * 5, 15);

  const score = Math.max(0, Math.min(100, 100 - totalDeduction + fixableBonus));
  return Math.round(score);
}

function estimateFileSize(issueCount: number): number {
  // Very rough estimate: more issues often correlate with larger files
  // This is just for demo purposes - real implementation would get actual file sizes
  const baseSize = 1024; // 1KB base
  const issueMultiplier = issueCount * 512; // 512 bytes per issue (very rough)
  const randomFactor = Math.random() * 2048; // Add some randomness
  
  return Math.round(baseSize + issueMultiplier + randomFactor);
}

// Helper function to create mock repository structure for demo
export function createMockRepositoryFiles(analysisResults: AnalysisResults): FileData[] {
  const files = transformToFileNavigation(analysisResults);
  
  // Add some additional mock files for demonstration
  const mockFiles: FileData[] = [
    {
      path: 'src/components/Header.tsx',
      name: 'Header.tsx',
      extension: 'tsx',
      size: 2048,
      issues: [],
      issueCount: 0,
      criticalCount: 0,
      highCount: 0,
      score: 100,
      language: 'TypeScript',
      isModified: false,
      lastModified: new Date(Date.now() - 86400000) // 1 day ago
    },
    {
      path: 'src/utils/helpers.js',
      name: 'helpers.js',
      extension: 'js',
      size: 1536,
      issues: [],
      issueCount: 0,
      criticalCount: 0,
      highCount: 0,
      score: 95,
      language: 'JavaScript',
      isModified: true,
      lastModified: new Date(Date.now() - 3600000) // 1 hour ago
    },
    {
      path: 'README.md',
      name: 'README.md',
      extension: 'md',
      size: 4096,
      issues: [],
      issueCount: 0,
      criticalCount: 0,
      highCount: 0,
      score: 100,
      language: 'Markdown',
      isModified: false,
      lastModified: new Date(Date.now() - 172800000) // 2 days ago
    }
  ];

  // Merge with actual files from analysis
  const allFiles = [...files];
  
  // Add mock files that don't conflict with analysis results
  mockFiles.forEach(mockFile => {
    const exists = allFiles.some(file => file.path === mockFile.path);
    if (!exists) {
      allFiles.push(mockFile);
    }
  });

  return allFiles;
}