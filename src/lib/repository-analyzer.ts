import { GitHubAPI } from './github';

export interface RepositoryFile {
  path: string;
  content: string;
  language: string;
  size: number;
  type: 'file' | 'dir';
  extension?: string;
}

export interface RepositoryStructure {
  files: RepositoryFile[];
  directories: string[];
  languages: Record<string, number>;
  totalFiles: number;
  totalLines: number;
  frameworks: string[];
  dependencies: string[];
  testingFrameworks: string[];
  hasPackageJson: boolean;
  hasDockerfile: boolean;
  hasReadme: boolean;
  hasTests: boolean;
}

export class RepositoryAnalyzer {
  private githubAPI: GitHubAPI;

  constructor(accessToken: string) {
    this.githubAPI = new GitHubAPI(accessToken);
  }

  /**
   * Analyze a GitHub repository structure and fetch relevant files for analysis
   */
  async analyzeRepository(
    owner: string, 
    repo: string, 
    options: {
      maxFiles?: number;
      includeExtensions?: string[];
      excludeExtensions?: string[];
      excludePaths?: string[];
      includeTests?: boolean;
      maxFileSize?: number; // in bytes
    } = {}
  ): Promise<RepositoryStructure> {
    const {
      maxFiles = 50,
      includeExtensions = ['.js', '.ts', '.jsx', '.tsx', '.py', '.java', '.go', '.rs', '.php', '.rb', '.cpp', '.c', '.cs'],
      excludeExtensions = ['.min.js', '.map', '.lock', '.log'],
      excludePaths = ['node_modules', '.git', 'dist', 'build', '__pycache__', '.next', 'target', 'vendor'],
      includeTests = true,
      maxFileSize = 100000 // 100KB
    } = options;

    console.log(`🔍 Starting repository analysis for ${owner}/${repo}`);

    // Get repository languages first
    const languages = await this.githubAPI.getRepositoryLanguages(owner, repo);
    console.log(`📊 Repository languages:`, languages);

    // Start analyzing from root directory
    const structure: RepositoryStructure = {
      files: [],
      directories: [],
      languages,
      totalFiles: 0,
      totalLines: 0,
      frameworks: [],
      dependencies: [],
      testingFrameworks: [],
      hasPackageJson: false,
      hasDockerfile: false,
      hasReadme: false,
      hasTests: false
    };

    try {
      // Recursively analyze repository structure
      await this.analyzeDirectory(
        owner, 
        repo, 
        '', 
        structure, 
        {
          maxFiles,
          includeExtensions,
          excludeExtensions,
          excludePaths,
          includeTests,
          maxFileSize,
          currentDepth: 0,
          maxDepth: 5
        }
      );

      // Detect frameworks and dependencies
      await this.detectFrameworksAndDependencies(structure);

      console.log(`✅ Repository analysis complete:`, {
        totalFiles: structure.totalFiles,
        totalLines: structure.totalLines,
        languages: Object.keys(structure.languages),
        frameworks: structure.frameworks,
        hasTests: structure.hasTests
      });

      return structure;
    } catch (error) {
      console.error(`❌ Repository analysis failed for ${owner}/${repo}:`, error);
      throw error;
    }
  }

  /**
   * Recursively analyze a directory in the repository
   */
  private async analyzeDirectory(
    owner: string,
    repo: string,
    path: string,
    structure: RepositoryStructure,
    options: {
      maxFiles: number;
      includeExtensions: string[];
      excludeExtensions: string[];
      excludePaths: string[];
      includeTests: boolean;
      maxFileSize: number;
      currentDepth: number;
      maxDepth: number;
    }
  ): Promise<void> {
    // Prevent infinite recursion and too deep traversal
    if (options.currentDepth >= options.maxDepth || structure.files.length >= options.maxFiles) {
      return;
    }

    try {
      const contents = await this.githubAPI.getRepositoryContents(owner, repo, path);
      
      for (const item of contents) {
        // Skip excluded paths
        if (options.excludePaths.some(excludePath => item.path.includes(excludePath))) {
          continue;
        }

        if (item.type === 'dir') {
          structure.directories.push(item.path);
          
          // Recursively analyze subdirectory
          await this.analyzeDirectory(
            owner, 
            repo, 
            item.path, 
            structure, 
            {
              ...options,
              currentDepth: options.currentDepth + 1
            }
          );
        } else if (item.type === 'file') {
          // Check if we should include this file
          if (this.shouldIncludeFile(item, options)) {
            try {
              const fileContent = await this.getFileContent(owner, repo, item.path, options.maxFileSize);
              if (fileContent) {
                structure.files.push(fileContent);
                structure.totalFiles++;
                structure.totalLines += fileContent.content.split('\n').length;

                // Check for special files
                this.updateSpecialFileFlags(item.name, structure);
              }
            } catch (error) {
              console.warn(`⚠️  Failed to fetch file ${item.path}:`, error);
              // Continue with other files
            }
          }
        }

        // Stop if we've reached the file limit
        if (structure.files.length >= options.maxFiles) {
          console.log(`📄 Reached maximum file limit (${options.maxFiles})`);
          break;
        }
      }
    } catch (error) {
      console.warn(`⚠️  Failed to analyze directory ${path}:`, error);
      // Continue with other directories
    }
  }

  /**
   * Check if a file should be included in the analysis
   */
  private shouldIncludeFile(
    item: any,
    options: {
      includeExtensions: string[];
      excludeExtensions: string[];
      includeTests: boolean;
      maxFileSize: number;
    }
  ): boolean {
    const fileName = item.name.toLowerCase();
    const extension = this.getFileExtension(fileName);

    // Skip files that are too large
    if (item.size > options.maxFileSize) {
      return false;
    }

    // Check excluded extensions
    if (options.excludeExtensions.some(ext => fileName.endsWith(ext))) {
      return false;
    }

    // Check if it's a test file
    const isTestFile = this.isTestFile(fileName);
    if (isTestFile && !options.includeTests) {
      return false;
    }

    // Check included extensions
    const hasIncludedExtension = options.includeExtensions.some(ext => fileName.endsWith(ext));
    
    // Include special files like package.json, Dockerfile, README, etc.
    const isSpecialFile = this.isSpecialFile(fileName);
    
    return hasIncludedExtension || isSpecialFile || isTestFile;
  }

  /**
   * Get file content with size limits
   */
  private async getFileContent(
    owner: string,
    repo: string,
    path: string,
    maxSize: number
  ): Promise<RepositoryFile | null> {
    try {
      const fileData = await this.githubAPI.getFileContent(owner, repo, path);
      
      if (fileData.size > maxSize) {
        console.warn(`⚠️  File ${path} too large (${fileData.size} bytes), skipping`);
        return null;
      }

      // Decode base64 content
      let content = '';
      if (fileData.encoding === 'base64' && fileData.content) {
        try {
          content = Buffer.from(fileData.content, 'base64').toString('utf-8');
        } catch (error) {
          console.warn(`⚠️  Failed to decode file ${path}, might be binary`);
          return null;
        }
      } else {
        content = fileData.content || '';
      }

      const extension = this.getFileExtension(fileData.name);
      const language = this.detectLanguage(extension, fileData.name);

      return {
        path: fileData.path,
        content,
        language,
        size: fileData.size,
        type: 'file',
        extension
      };
    } catch (error) {
      console.warn(`⚠️  Error fetching ${path}:`, error);
      return null;
    }
  }

  /**
   * Detect programming language from file extension and name
   */
  private detectLanguage(extension: string, fileName: string): string {
    const languageMap: Record<string, string> = {
      '.js': 'javascript',
      '.jsx': 'javascript',
      '.ts': 'typescript',
      '.tsx': 'typescript',
      '.py': 'python',
      '.java': 'java',
      '.go': 'go',
      '.rs': 'rust',
      '.php': 'php',
      '.rb': 'ruby',
      '.cpp': 'cpp',
      '.cc': 'cpp',
      '.cxx': 'cpp',
      '.c': 'c',
      '.h': 'c',
      '.cs': 'csharp',
      '.swift': 'swift',
      '.kt': 'kotlin',
      '.dart': 'dart',
      '.html': 'html',
      '.css': 'css',
      '.scss': 'scss',
      '.sass': 'sass',
      '.less': 'less',
      '.json': 'json',
      '.xml': 'xml',
      '.yaml': 'yaml',
      '.yml': 'yaml',
      '.toml': 'toml',
      '.md': 'markdown',
      '.sh': 'shell',
      '.bash': 'shell',
      '.zsh': 'shell',
      '.fish': 'shell'
    };

    // Special cases
    if (fileName === 'Dockerfile') return 'dockerfile';
    if (fileName === 'Makefile') return 'makefile';
    if (fileName.includes('package.json')) return 'json';
    if (fileName.includes('requirements.txt')) return 'text';
    if (fileName.includes('Cargo.toml')) return 'toml';
    if (fileName.includes('go.mod')) return 'go-mod';

    return languageMap[extension] || 'text';
  }

  /**
   * Get file extension from filename
   */
  private getFileExtension(fileName: string): string {
    const lastDot = fileName.lastIndexOf('.');
    return lastDot > 0 ? fileName.substring(lastDot) : '';
  }

  /**
   * Check if file is a test file
   */
  private isTestFile(fileName: string): boolean {
    const testPatterns = [
      '.test.',
      '.spec.',
      '_test.',
      '_spec.',
      'test_',
      'spec_',
      '/test/',
      '/tests/',
      '/spec/',
      '__tests__'
    ];

    return testPatterns.some(pattern => fileName.includes(pattern));
  }

  /**
   * Check if file is a special configuration or documentation file
   */
  private isSpecialFile(fileName: string): boolean {
    const specialFiles = [
      'package.json',
      'package-lock.json',
      'yarn.lock',
      'pnpm-lock.yaml',
      'requirements.txt',
      'pyproject.toml',
      'cargo.toml',
      'cargo.lock',
      'go.mod',
      'go.sum',
      'dockerfile',
      'docker-compose.yml',
      'docker-compose.yaml',
      'readme.md',
      'readme.txt',
      'changelog.md',
      'license',
      'license.txt',
      'license.md',
      '.gitignore',
      '.env.example',
      'tsconfig.json',
      'jest.config.js',
      'webpack.config.js',
      'vite.config.js',
      'rollup.config.js'
    ];

    return specialFiles.some(special => fileName.toLowerCase().includes(special));
  }

  /**
   * Update flags for special files found
   */
  private updateSpecialFileFlags(fileName: string, structure: RepositoryStructure): void {
    const lowerName = fileName.toLowerCase();
    
    if (lowerName.includes('package.json')) {
      structure.hasPackageJson = true;
    }
    if (lowerName.includes('dockerfile')) {
      structure.hasDockerfile = true;
    }
    if (lowerName.includes('readme')) {
      structure.hasReadme = true;
    }
    if (this.isTestFile(lowerName)) {
      structure.hasTests = true;
    }
  }

  /**
   * Detect frameworks and dependencies from analyzed files
   */
  private async detectFrameworksAndDependencies(structure: RepositoryStructure): Promise<void> {
    const frameworks = new Set<string>();
    const dependencies = new Set<string>();
    const testingFrameworks = new Set<string>();

    for (const file of structure.files) {
      // Analyze package.json for JavaScript/TypeScript projects
      if (file.path.includes('package.json')) {
        try {
          const packageJson = JSON.parse(file.content);
          
          // Extract dependencies
          const allDeps = {
            ...packageJson.dependencies,
            ...packageJson.devDependencies,
            ...packageJson.peerDependencies
          };

          Object.keys(allDeps).forEach(dep => {
            dependencies.add(dep);
            
            // Detect frameworks
            if (dep.includes('react')) frameworks.add('React');
            if (dep.includes('next')) frameworks.add('Next.js');
            if (dep.includes('vue')) frameworks.add('Vue.js');
            if (dep.includes('angular')) frameworks.add('Angular');
            if (dep.includes('express')) frameworks.add('Express.js');
            if (dep.includes('fastify')) frameworks.add('Fastify');
            if (dep.includes('nestjs')) frameworks.add('NestJS');
            
            // Detect testing frameworks
            if (dep.includes('jest')) testingFrameworks.add('Jest');
            if (dep.includes('mocha')) testingFrameworks.add('Mocha');
            if (dep.includes('chai')) testingFrameworks.add('Chai');
            if (dep.includes('cypress')) testingFrameworks.add('Cypress');
            if (dep.includes('playwright')) testingFrameworks.add('Playwright');
            if (dep.includes('vitest')) testingFrameworks.add('Vitest');
          });
        } catch (error) {
          console.warn('⚠️  Failed to parse package.json:', error);
        }
      }

      // Analyze requirements.txt for Python projects
      if (file.path.includes('requirements.txt') || file.path.includes('pyproject.toml')) {
        const content = file.content.toLowerCase();
        
        if (content.includes('django')) frameworks.add('Django');
        if (content.includes('flask')) frameworks.add('Flask');
        if (content.includes('fastapi')) frameworks.add('FastAPI');
        if (content.includes('pytest')) testingFrameworks.add('pytest');
        if (content.includes('unittest')) testingFrameworks.add('unittest');
        
        // Extract Python dependencies
        file.content.split('\n').forEach(line => {
          const dep = line.split('==')[0].split('>=')[0].split('~=')[0].trim();
          if (dep && !dep.startsWith('#')) {
            dependencies.add(dep);
          }
        });
      }

      // Analyze Cargo.toml for Rust projects
      if (file.path.includes('Cargo.toml')) {
        const content = file.content.toLowerCase();
        
        if (content.includes('actix-web')) frameworks.add('Actix Web');
        if (content.includes('rocket')) frameworks.add('Rocket');
        if (content.includes('warp')) frameworks.add('Warp');
        if (content.includes('axum')) frameworks.add('Axum');
      }

      // Analyze go.mod for Go projects
      if (file.path.includes('go.mod')) {
        const content = file.content.toLowerCase();
        
        if (content.includes('gin-gonic')) frameworks.add('Gin');
        if (content.includes('echo')) frameworks.add('Echo');
        if (content.includes('fiber')) frameworks.add('Fiber');
      }

      // Detect frameworks from import statements
      const content = file.content.toLowerCase();
      if (content.includes('from react') || content.includes('import react')) {
        frameworks.add('React');
      }
      if (content.includes('from next') || content.includes('import next')) {
        frameworks.add('Next.js');
      }
      if (content.includes('from vue') || content.includes('import vue')) {
        frameworks.add('Vue.js');
      }
    }

    structure.frameworks = Array.from(frameworks);
    structure.dependencies = Array.from(dependencies);
    structure.testingFrameworks = Array.from(testingFrameworks);
  }

  /**
   * Get a summary of analyzable files for quick preview
   */
  async getRepositorySummary(owner: string, repo: string): Promise<{
    languages: Record<string, number>;
    mainFiles: string[];
    hasPackageJson: boolean;
    hasDockerfile: boolean;
    hasReadme: boolean;
    estimatedAnalysisComplexity: 'low' | 'medium' | 'high';
  }> {
    try {
      const [languages, rootContents] = await Promise.all([
        this.githubAPI.getRepositoryLanguages(owner, repo),
        this.githubAPI.getRepositoryContents(owner, repo, '')
      ]);

      const mainFiles = rootContents
        .filter(item => item.type === 'file')
        .map(item => item.name)
        .slice(0, 10); // First 10 files

      const hasPackageJson = mainFiles.some(f => f.includes('package.json'));
      const hasDockerfile = mainFiles.some(f => f.toLowerCase().includes('dockerfile'));
      const hasReadme = mainFiles.some(f => f.toLowerCase().includes('readme'));

      // Estimate complexity based on repository size and languages
      const totalBytes = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0);
      const languageCount = Object.keys(languages).length;
      
      let estimatedAnalysisComplexity: 'low' | 'medium' | 'high' = 'low';
      if (totalBytes > 500000 || languageCount > 3) {
        estimatedAnalysisComplexity = 'high';
      } else if (totalBytes > 100000 || languageCount > 1) {
        estimatedAnalysisComplexity = 'medium';
      }

      return {
        languages,
        mainFiles,
        hasPackageJson,
        hasDockerfile,
        hasReadme,
        estimatedAnalysisComplexity
      };
    } catch (error) {
      console.error(`❌ Failed to get repository summary for ${owner}/${repo}:`, error);
      throw error;
    }
  }
}

// Helper function to create a repository analyzer
export function createRepositoryAnalyzer(accessToken: string): RepositoryAnalyzer {
  return new RepositoryAnalyzer(accessToken);
}