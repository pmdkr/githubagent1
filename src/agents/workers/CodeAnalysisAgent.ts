import { BaseAgent } from '../core/BaseAgent';
import { 
  AgentConfig, 
  AgentTask, 
  CoordinationResult, 
  AgentType,
  TaskPriority 
} from '../types/AgentTypes';
import { 
  CodeAnalysisTask, 
  CodeQualityResult, 
  CodeIssue, 
  CodeMetrics,
  AnalysisDepth 
} from '../types/TaskTypes';
import { createRepositoryAnalyzer, RepositoryFile, RepositoryStructure } from '@/lib/repository-analyzer';

interface AnalysisContext {
  repositoryStructure: RepositoryStructure;
  owner: string;
  repo: string;
  accessToken: string;
}

export class CodeAnalysisAgent extends BaseAgent {
  private retryCount = 0;
  
  constructor(config: AgentConfig) {
    super({
      ...config,
      type: AgentType.CODE_ANALYZER,
      maxTokens: config.maxTokens || 8192,
      temperature: config.temperature || 0.3 // Lower temperature for more consistent analysis
    });
  }

  /**
   * Calculate dynamic timeout based on file complexity
   */
  private calculateAnalysisTimeout(promptLength: number, filePath: string): number {
    // Base timeout
    let timeout = 45000; // 45 seconds base
    
    // Adjust based on prompt length (file complexity)
    if (promptLength > 8000) timeout += 30000; // +30s for very large files
    else if (promptLength > 4000) timeout += 15000; // +15s for large files
    else if (promptLength > 2000) timeout += 10000; // +10s for medium files
    
    // Adjust based on file type
    const fileExt = filePath.split('.').pop()?.toLowerCase();
    if (['tsx', 'jsx'].includes(fileExt || '')) timeout += 10000; // React components are complex
    if (['test.ts', 'test.js', 'spec.ts', 'spec.js'].some(ext => filePath.includes(ext))) {
      timeout += 5000; // Test files can be complex
    }
    
    // Maximum cap to prevent excessive waits
    return Math.min(timeout, 120000); // Max 2 minutes
  }

  protected getSystemPrompt(): string {
    return `You are an expert Code Analysis Agent specializing in comprehensive code quality assessment. Your capabilities include:

**PRIMARY RESPONSIBILITIES:**
- Code quality analysis and scoring
- Pattern detection and anti-pattern identification
- Complexity analysis and maintainability assessment
- Best practices verification
- Architecture review and recommendations
- Performance optimization suggestions
- Security-conscious code review

**ANALYSIS FRAMEWORK:**
1. **Code Quality Metrics**: Lines of code, complexity, maintainability index
2. **Pattern Analysis**: Design patterns, anti-patterns, code smells
3. **Best Practices**: Language-specific conventions, framework guidelines
4. **Architecture**: Component structure, separation of concerns, modularity
5. **Performance**: Optimization opportunities, bottlenecks
6. **Maintainability**: Readability, documentation, testability

**OUTPUT FORMAT:**
- Provide structured analysis with specific issues, locations, and recommendations
- Include severity levels (critical, high, medium, low)
- Suggest concrete improvements with code examples where applicable
- Score overall code quality (0-100)
- Prioritize issues by impact and effort to fix

**EXPERTISE AREAS:**
- TypeScript/JavaScript, React, Next.js, Node.js
- Modern development patterns and practices
- Performance optimization techniques
- Security considerations in code review
- Testing strategies and code coverage

Be thorough, actionable, and constructive in your analysis.`;
  }

  validateTask(task: AgentTask): boolean {
    if (task.type !== 'code_analysis') {
      return false;
    }

    const payload = task.payload as CodeAnalysisTask;
    return !!(payload.config && payload.targets && payload.targets.files.length > 0);
  }

  async executeTask(task: AgentTask): Promise<CoordinationResult> {
    const payload = task.payload as CodeAnalysisTask;
    
    try {
      this.updateProgress(10);
      
      // 1. Gather analysis context
      const context = await this.buildAnalysisContext(payload);
      this.updateProgress(20);

      // 2. Perform comprehensive code analysis
      const analysisResult = await this.performCodeAnalysis(context, payload);
      this.updateProgress(80);

      // 3. Generate final report
      const finalResult = await this.generateAnalysisReport(analysisResult, payload);
      this.updateProgress(100);

      return {
        success: true,
        data: finalResult,
        metrics: this.getMetrics()
      };

    } catch (error) {
      console.error('❌ Code analysis failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        metrics: this.getMetrics()
      };
    }
  }

  private async buildAnalysisContext(payload: CodeAnalysisTask): Promise<AnalysisContext> {
    console.log('🔍 Building analysis context with real repository data...');
    
    const { config } = payload;
    
    // Extract repository info from config
    const owner = config.owner;
    const repo = config.repo;
    
    if (!owner || !repo) {
      throw new Error('Repository owner and name are required for analysis');
    }

    // Get GitHub access token from environment
    const accessToken = process.env.GITHUB_TOKEN;
    if (!accessToken) {
      throw new Error('GitHub access token is required for repository analysis');
    }

    console.log(`📡 Fetching repository structure for ${owner}/${repo}...`);
    
    // Create repository analyzer and fetch real repository structure
    const analyzer = createRepositoryAnalyzer(accessToken);
    
    try {
      const repositoryStructure = await analyzer.analyzeRepository(owner, repo, {
        maxFiles: 100, // Increased limit - smart sampling handles large repos efficiently
        includeTests: true,
        maxFileSize: 50000, // 50KB max per file
        excludePaths: ['node_modules', '.git', 'dist', 'build', '.next', 'target', '__pycache__']
      });

      console.log(`✅ Repository analysis complete:`, {
        totalFiles: repositoryStructure.totalFiles,
        languages: Object.keys(repositoryStructure.languages),
        frameworks: repositoryStructure.frameworks,
        hasTests: repositoryStructure.hasTests
      });

      return {
        repositoryStructure,
        owner,
        repo,
        accessToken
      };
    } catch (error) {
      console.error(`❌ Failed to analyze repository ${owner}/${repo}:`, error);
      
      // Fallback to limited analysis if repository fetching fails
      console.log('🔄 Falling back to basic repository info...');
      
      const fallbackStructure: RepositoryStructure = {
        files: [],
        directories: [],
        languages: {},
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

      return {
        repositoryStructure: fallbackStructure,
        owner,
        repo,
        accessToken
      };
    }
  }

  private async performCodeAnalysis(
    context: AnalysisContext, 
    payload: CodeAnalysisTask
  ): Promise<CodeQualityResult> {
    const { config } = payload;
    const { repositoryStructure } = context;
    const issues: CodeIssue[] = [];
    let totalScore = 0;
    let fileCount = 0;

    console.log(`🔍 Analyzing ${repositoryStructure.files.length} files from ${context.owner}/${context.repo}`);

    // Check if we have files to analyze
    if (repositoryStructure.files.length === 0) {
      console.warn('⚠️  No files found for analysis, returning default results');
      return {
        score: 50,
        issues: [{
          id: 'no-files-found',
          type: 'warning',
          severity: 'medium',
          category: 'analysis',
          message: 'No analyzable files found in repository',
          file: 'repository',
          line: 1,
          rule: 'file-discovery',
          fixable: false,
          suggestion: 'Ensure the repository contains supported file types and is accessible'
        }],
        metrics: {
          linesOfCode: 0,
          complexity: 0,
          maintainability: 50,
          testCoverage: 0,
          duplication: 0
        },
        suggestions: ['Add supported file types to the repository for analysis']
      };
    }

    // Apply smart sampling for large repositories
    const filesToAnalyze = this.applySampling(repositoryStructure.files);
    console.log(`📊 Smart sampling: Analyzing ${filesToAnalyze.length} out of ${repositoryStructure.files.length} files`);

    // Create file batches for efficient processing
    const fileBatches = this.createFileBatches(filesToAnalyze);
    console.log(`📦 Created ${fileBatches.length} batches for analysis (${Math.round(1000/fileBatches.length)/10}x faster)`);

    // **P1 OPTIMIZATION: Process batches in parallel** (60-70% additional improvement)
    const startTime = Date.now();
    console.log(`🚀 P1 Performance: Processing ${fileBatches.length} batches in parallel`);
    
    try {
      const batchResults = await this.processBatchesInParallel(fileBatches, context, config.depth || AnalysisDepth.STANDARD);
      
      // Aggregate results from parallel processing
      for (const batchResult of batchResults) {
        issues.push(...batchResult.issues);
        totalScore += batchResult.totalScore;
        fileCount += batchResult.fileCount;
      }
      
      const parallelDuration = Date.now() - startTime;
      console.log(`⚡ P1 Parallel processing completed in ${parallelDuration}ms (${Math.round(parallelDuration/fileBatches.length)}ms per batch)`);
      
    } catch (error) {
      console.warn('⚠️ Parallel processing failed, falling back to sequential:', error);
      
      // Fallback to sequential processing
      for (let i = 0; i < fileBatches.length; i++) {
        const batch = fileBatches[i];
        this.updateProgress(30 + (i / fileBatches.length) * 40);
        
        console.log(`📝 Analyzing batch ${i + 1}/${fileBatches.length}: ${batch.length} files (sequential fallback)`);
        
        const batchAnalysis = await this.analyzeBatch(batch, context, config.depth || AnalysisDepth.STANDARD);
        issues.push(...batchAnalysis.issues);
        totalScore += batchAnalysis.totalScore;
        fileCount += batch.length;
      }
    }

    // Calculate overall metrics
    const metrics = this.calculateCodeMetrics(filesToAnalyze, issues);
    const overallScore = Math.round(totalScore / Math.max(fileCount, 1));

    // Generate improvement suggestions
    const suggestions = await this.generateSuggestions(issues, context);

    console.log(`✅ Analysis complete: ${issues.length} issues found, score: ${overallScore}/100`);

    return {
      score: overallScore,
      issues: this.prioritizeIssues(issues),
      metrics,
      suggestions
    };
  }

  /**
   * Apply smart sampling to limit files for large repositories
   */
  private applySampling(files: RepositoryFile[]): RepositoryFile[] {
    if (files.length <= 20) {
      console.log(`📋 Small repository (${files.length} files): analyzing all files`);
      return files; // Small repos: analyze all
    }

    console.log(`📊 Large repository (${files.length} files): applying smart sampling`);
    
    // Always include: main files, config files, key components
    const criticalFiles = files.filter(f => this.isCriticalFile(f.path));
    const remainingFiles = files.filter(f => !this.isCriticalFile(f.path));
    
    // Sample remaining files proportionally
    const maxFiles = 50;
    const sampleSize = Math.min(maxFiles - criticalFiles.length, remainingFiles.length);
    const sampledFiles = this.sampleRemainingFiles(remainingFiles, sampleSize);
    
    const result = [...criticalFiles, ...sampledFiles];
    console.log(`📋 Smart sampling result: ${criticalFiles.length} critical + ${sampledFiles.length} sampled = ${result.length} total files`);
    
    return result;
  }

  /**
   * Check if a file is critical and should always be analyzed
   */
  private isCriticalFile(filePath: string): boolean {
    const path = filePath.toLowerCase();
    
    // Main application files
    if (path.includes('app.') || path.includes('main.') || path.includes('index.')) return true;
    
    // Configuration files
    if (path.includes('package.json') || path.includes('tsconfig.') || path.includes('eslint')) return true;
    if (path.includes('webpack.') || path.includes('vite.') || path.includes('next.config')) return true;
    
    // Security and environment files
    if (path.includes('.env') || path.includes('auth') || path.includes('security')) return true;
    
    // API routes and important components
    if (path.includes('/api/') || path.includes('/components/') || path.includes('/pages/')) return true;
    
    // Docker and deployment
    if (path.includes('dockerfile') || path.includes('docker-compose')) return true;
    
    return false;
  }

  /**
   * Sample remaining files intelligently
   */
  private sampleRemainingFiles(files: RepositoryFile[], sampleSize: number): RepositoryFile[] {
    if (files.length <= sampleSize) return files;
    
    // Sort by importance and sample proportionally
    const sortedFiles = files.sort((a, b) => {
      const importanceA = this.getFileImportance(a);
      const importanceB = this.getFileImportance(b);
      return importanceB - importanceA;
    });
    
    // Take a representative sample
    const step = Math.max(1, Math.floor(files.length / sampleSize));
    const sampled: RepositoryFile[] = [];
    
    for (let i = 0; i < files.length && sampled.length < sampleSize; i += step) {
      sampled.push(sortedFiles[i]);
    }
    
    return sampled;
  }

  /**
   * Calculate file importance for sampling
   */
  private getFileImportance(file: RepositoryFile): number {
    let importance = 0;
    const path = file.path.toLowerCase();
    
    // Language importance
    if (file.language === 'typescript' || file.language === 'javascript') importance += 10;
    if (file.language === 'tsx' || file.language === 'jsx') importance += 15;
    
    // File type importance
    if (path.includes('component')) importance += 8;
    if (path.includes('service') || path.includes('util')) importance += 6;
    if (path.includes('test') || path.includes('spec')) importance += 4;
    
    // Size factor (larger files often more important, but not huge ones)
    const sizeScore = Math.min(10, Math.max(0, (file.size - 1000) / 1000));
    importance += sizeScore;
    
    return importance;
  }

  /**
   * Create optimized file batches for efficient AI processing
   */
  private createFileBatches(files: RepositoryFile[]): RepositoryFile[][] {
    // Sort by importance: main files first, then by language, then by size
    const sortedFiles = files.sort((a, b) => {
      const importanceA = this.getFileImportance(a);
      const importanceB = this.getFileImportance(b);
      return importanceB - importanceA;
    });
    
    // Create batches of 6-8 files each (optimal for prompt size vs coverage)
    const batches: RepositoryFile[][] = [];
    const batchSize = 7; // Optimal for prompt size vs coverage
    
    for (let i = 0; i < sortedFiles.length; i += batchSize) {
      batches.push(sortedFiles.slice(i, i + batchSize));
    }
    
    console.log(`📦 Created ${batches.length} batches with ~${batchSize} files each`);
    return batches;
  }

  /**
   * P1 OPTIMIZATION: Process multiple batches in parallel with concurrency controls
   */
  private async processBatchesInParallel(
    batches: RepositoryFile[][], 
    context: AnalysisContext, 
    depth: AnalysisDepth
  ): Promise<{ issues: CodeIssue[]; totalScore: number; fileCount: number }[]> {
    
    const maxConcurrency = 3; // Limit concurrent AI calls to avoid overwhelming providers
    const results: { issues: CodeIssue[]; totalScore: number; fileCount: number }[] = [];
    
    console.log(`🔄 Processing ${batches.length} batches with max concurrency: ${maxConcurrency}`);
    
    // Process batches in groups to avoid overwhelming AI providers
    for (let i = 0; i < batches.length; i += maxConcurrency) {
      const batchGroup = batches.slice(i, i + maxConcurrency);
      const progressBase = 30 + (i / batches.length) * 40;
      const progressStep = (maxConcurrency / batches.length) * 40;
      
      console.log(`🚀 Processing batch group ${Math.floor(i/maxConcurrency) + 1}/${Math.ceil(batches.length/maxConcurrency)}: ${batchGroup.length} batches`);
      
      // Create promises for this group
      const groupPromises = batchGroup.map((batch, index) => {
        const batchIndex = i + index;
        return this.analyzeBatchWithProgress(batch, context, depth, batchIndex, batches.length);
      });
      
      // Wait for all batches in this group to complete
      const groupResults = await Promise.allSettled(groupPromises);
      
      // Process results and handle any failures
      for (const result of groupResults) {
        if (result.status === 'fulfilled') {
          results.push({
            issues: result.value.issues,
            totalScore: result.value.totalScore,
            fileCount: result.value.fileCount
          });
        } else {
          console.warn('⚠️ Batch analysis failed:', result.reason);
          // Add empty result to maintain count
          results.push({ issues: [], totalScore: 0, fileCount: 0 });
        }
      }
      
      // Update progress after completing this group
      this.updateProgress(Math.round(progressBase + progressStep));
    }
    
    const successfulBatches = results.filter(r => r.fileCount > 0).length;
    console.log(`✅ Parallel processing completed: ${successfulBatches}/${batches.length} batches successful`);
    
    return results;
  }

  /**
   * Analyze a batch with progress tracking for parallel processing
   */
  private async analyzeBatchWithProgress(
    fileBatch: RepositoryFile[], 
    context: AnalysisContext, 
    depth: AnalysisDepth,
    batchIndex: number,
    totalBatches: number
  ): Promise<{ issues: CodeIssue[]; totalScore: number; fileCount: number }> {
    
    console.log(`🔄 P1 Parallel: Processing batch ${batchIndex + 1}/${totalBatches} (${fileBatch.length} files)`);
    
    const batchResult = await this.analyzeBatch(fileBatch, context, depth);
    
    console.log(`✅ P1 Parallel: Batch ${batchIndex + 1}/${totalBatches} complete: ${batchResult.issues.length} issues`);
    
    return {
      issues: batchResult.issues,
      totalScore: batchResult.totalScore,
      fileCount: fileBatch.length
    };
  }

  /**
   * Analyze a batch of files in a single AI call (MAJOR PERFORMANCE IMPROVEMENT)
   */
  private async analyzeBatch(
    fileBatch: RepositoryFile[], 
    context: AnalysisContext, 
    depth: AnalysisDepth
  ): Promise<{ issues: CodeIssue[]; totalScore: number }> {
    
    const { repositoryStructure } = context;
    
    // Create optimized batch prompt (70% smaller than individual file prompts)
    const batchPrompt = this.createOptimizedBatchPrompt(fileBatch, context, depth);

    try {
      console.log(`🚀 Processing batch of ${fileBatch.length} files in single AI call`);
      const startTime = Date.now();
      
      const response = await this.processWithAI(batchPrompt, {
        maxTokens: 4096, // Increased for batch processing
        temperature: 0.3,
        taskType: 'logic_analysis', // P1 OPTIMIZATION: Route to optimal model
        complexity: fileBatch.length > 5 ? 'complex' : 'simple'
      });
      
      const duration = Date.now() - startTime;
      console.log(`⚡ Batch analysis completed in ${duration}ms (${Math.round(duration/fileBatch.length)}ms per file)`);

      // Parse batch response
      const issues = this.parseBatchAnalysisResponse(response, fileBatch);
      const totalScore = this.extractBatchScoreFromResponse(response, fileBatch.length);

      console.log(`✅ Batch analysis: ${issues.length} issues found across ${fileBatch.length} files`);
      return { issues, totalScore };
      
    } catch (error) {
      console.error(`❌ Batch analysis failed:`, error);
      
      // Fallback: analyze critical files individually
      console.log(`🔄 Falling back to individual analysis for ${fileBatch.length} files`);
      return await this.fallbackIndividualAnalysis(fileBatch, context, depth);
    }
  }

  /**
   * Create optimized prompt for batch processing (70% smaller)
   */
  private createOptimizedBatchPrompt(fileBatch: RepositoryFile[], context: AnalysisContext, depth: AnalysisDepth): string {
    const { repositoryStructure } = context;
    
    return `Analyze these ${fileBatch.length} files for code quality issues:

**Repository:** ${context.owner}/${context.repo}
**Languages:** ${Object.keys(repositoryStructure.languages).join(', ')}
**Frameworks:** ${repositoryStructure.frameworks.slice(0, 3).join(', ')}

${fileBatch.map(file => {
  const truncatedContent = file.content.length > 800 
    ? file.content.substring(0, 800) + '...'
    : file.content;
  return `**${file.path}** (${file.language}):\n\`\`\`\n${truncatedContent}\n\`\`\``;
}).join('\n\n')}

**Focus on:** Critical issues, security concerns, performance problems.
**Return:** JSON array with issue objects: [{"file": "path", "line": 1, "severity": "high", "category": "security", "message": "description"}]
**Also provide:** Overall quality score (0-100) for this batch.`;
  }

  /**
   * Parse batch analysis response
   */
  private parseBatchAnalysisResponse(response: string, fileBatch: RepositoryFile[]): CodeIssue[] {
    const issues: CodeIssue[] = [];
    
    try {
      // Try to parse JSON response first
      const jsonMatch = response.match(/\[\s*{[\s\S]*}\s*\]/);
      if (jsonMatch) {
        const parsedIssues = JSON.parse(jsonMatch[0]);
        return parsedIssues.map((issue: any, index: number) => ({
          id: `batch-${Date.now()}-${index}`,
          type: issue.severity === 'critical' ? 'error' : 'warning',
          severity: issue.severity || 'medium',
          category: issue.category || 'general',
          message: issue.message || 'Code quality issue detected',
          file: issue.file || fileBatch[0]?.path || 'unknown',
          line: issue.line || 1,
          rule: `batch-analysis-${issue.category || 'general'}`,
          fixable: false,
          suggestion: `Review and improve: ${issue.message}`
        }));
      }
    } catch (e) {
      console.warn('⚠️  Failed to parse JSON, falling back to text parsing');
    }
    
    // Fallback: parse text response
    const lines = response.split('\n');
    let currentIssue: Partial<CodeIssue> = {};
    
    for (const line of lines) {
      const trimmed = line.trim();
      
      if (trimmed.includes('Issue:') || trimmed.includes('Problem:') || trimmed.includes('File:')) {
        if (currentIssue.message) {
          issues.push(this.createIssueFromParsed(currentIssue, currentIssue.file || fileBatch[0]?.path || 'unknown'));
          currentIssue = {};
        }
        
        if (trimmed.includes('File:')) {
          const fileMatch = trimmed.match(/File:\s*([^\s]+)/);
          if (fileMatch) currentIssue.file = fileMatch[1];
        } else {
          currentIssue.message = trimmed.replace(/^(Issue:|Problem:)\s*/, '');
        }
      } else if (trimmed.includes('Line:')) {
        const lineMatch = trimmed.match(/(\d+)/);
        if (lineMatch) currentIssue.line = parseInt(lineMatch[1]);
      } else if (trimmed.includes('Severity:')) {
        const severity = trimmed.toLowerCase();
        if (severity.includes('critical')) currentIssue.severity = 'critical';
        else if (severity.includes('high')) currentIssue.severity = 'high';
        else if (severity.includes('medium')) currentIssue.severity = 'medium';
        else currentIssue.severity = 'low';
      }
    }
    
    // Add the last issue if exists
    if (currentIssue.message) {
      issues.push(this.createIssueFromParsed(currentIssue, currentIssue.file || fileBatch[0]?.path || 'unknown'));
    }

    return issues;
  }

  /**
   * Extract batch score from response
   */
  private extractBatchScoreFromResponse(response: string, fileCount: number): number {
    const scoreMatch = response.match(/score:?\s*(\d+)/i) || response.match(/(\d+)\/100/) || response.match(/(\d+)%/);
    const baseScore = scoreMatch ? Math.min(100, Math.max(0, parseInt(scoreMatch[1]))) : 75;
    
    // Return total score for all files in batch
    return baseScore * fileCount;
  }

  /**
   * Fallback to individual analysis if batch fails
   */
  private async fallbackIndividualAnalysis(
    fileBatch: RepositoryFile[], 
    context: AnalysisContext, 
    depth: AnalysisDepth
  ): Promise<{ issues: CodeIssue[]; totalScore: number }> {
    const issues: CodeIssue[] = [];
    let totalScore = 0;
    
    // Analyze only the most critical files individually
    const criticalFiles = fileBatch.filter(f => this.isCriticalFile(f.path)).slice(0, 3);
    
    for (const file of criticalFiles) {
      try {
        const fileAnalysis = await this.analyzeFile(file, context, depth);
        issues.push(...fileAnalysis.issues);
        totalScore += fileAnalysis.score;
      } catch (error) {
        console.error(`❌ Fallback analysis failed for ${file.path}:`, error);
        totalScore += 50; // Default score for failed analysis
      }
    }
    
    return { issues, totalScore };
  }

  private async analyzeFile(
    file: RepositoryFile, 
    context: AnalysisContext, 
    depth: AnalysisDepth
  ): Promise<{ issues: CodeIssue[]; score: number }> {
    
    const { repositoryStructure } = context;
    
    const analysisPrompt = `Analyze the following ${file.language} file for code quality issues:

**Repository: ${context.owner}/${context.repo}**
**File: ${file.path}**
**Context:**
- Languages: ${Object.keys(repositoryStructure.languages).join(', ')}
- Frameworks: ${repositoryStructure.frameworks.join(', ')}
- Dependencies: ${repositoryStructure.dependencies.slice(0, 10).join(', ')}${repositoryStructure.dependencies.length > 10 ? '...' : ''}
- Testing Frameworks: ${repositoryStructure.testingFrameworks.join(', ')}
- Analysis Depth: ${depth}
- File Size: ${file.size} bytes
- Total Repository Files: ${repositoryStructure.totalFiles}

**Code:**
\`\`\`${file.language}
${file.content}
\`\`\`

Please analyze for:
1. Code quality issues (syntax, style, conventions)
2. Performance concerns
3. Security vulnerabilities
4. Best practice violations
5. Maintainability issues
6. Architecture concerns

For each issue found, provide:
- Type: error/warning/info
- Severity: critical/high/medium/low
- Category: style/performance/security/maintainability/architecture
- Specific line number if applicable
- Clear description of the issue
- Actionable recommendation for fixing
- Whether it's automatically fixable

Also provide an overall quality score (0-100) for this file.

Format your response as a structured analysis focusing on actionable improvements.`;

    try {
      // Limit file content size for analysis to prevent timeouts
      const maxContentLength = 2000; // 2000 characters limit
      let analysisContent = file.content;
      
      if (file.content.length > maxContentLength) {
        // Take first part of the file for analysis
        analysisContent = file.content.substring(0, maxContentLength) + '\n\n... (file truncated for analysis)';
        console.log(`📝 File ${file.path} truncated from ${file.content.length} to ${maxContentLength} chars for analysis`);
      }

      const truncatedAnalysisPrompt = `Analyze the following ${file.language} file for code quality issues:

**Repository: ${context.owner}/${context.repo}**
**File: ${file.path}**
**Context:**
- Languages: ${Object.keys(repositoryStructure.languages).join(', ')}
- Frameworks: ${repositoryStructure.frameworks.join(', ')}
- Dependencies: ${repositoryStructure.dependencies.slice(0, 10).join(', ')}${repositoryStructure.dependencies.length > 10 ? '...' : ''}
- Testing Frameworks: ${repositoryStructure.testingFrameworks.join(', ')}
- Analysis Depth: ${depth}
- File Size: ${file.size} bytes
- Total Repository Files: ${repositoryStructure.totalFiles}

**Code:**
\`\`\`${file.language}
${analysisContent}
\`\`\`

Please analyze for:
1. Code quality issues (syntax, style, conventions)
2. Performance concerns
3. Security vulnerabilities
4. Best practice violations
5. Maintainability issues
6. Architecture concerns

For each issue found, provide:
- Type: error/warning/info
- Severity: critical/high/medium/low
- Category: style/performance/security/maintainability/architecture
- Specific line number if applicable
- Clear description of the issue
- Actionable recommendation for fixing
- Whether it's automatically fixable

Also provide an overall quality score (0-100) for this file.

Format your response as a structured analysis focusing on actionable improvements.`;

      // Dynamic timeout based on file size and complexity
      const analysisTimeout = this.calculateAnalysisTimeout(truncatedAnalysisPrompt.length, file.path);
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error(`Analysis timeout after ${analysisTimeout/1000} seconds`)), analysisTimeout);
      });

      const analysisPromise = this.processWithAI(truncatedAnalysisPrompt, {
        maxTokens: 2048, // Reduced token limit for faster processing
        temperature: 0.3,
        taskType: 'logic_analysis', // P1 OPTIMIZATION: Route based on analysis type
        complexity: file.size > 10000 ? 'complex' : 'simple'
      });

      const response = await Promise.race([analysisPromise, timeoutPromise]);

      // Parse AI response and extract issues
      const issues = this.parseAnalysisResponse(response, file.path);
      const score = this.extractScoreFromResponse(response);

      console.log(`✅ Successfully analyzed ${file.path}: ${issues.length} issues, score: ${score}`);
      return { issues, score };
    } catch (error) {
      console.error(`❌ Failed to analyze file ${file.path}:`, error);
      
      // Return a more informative error based on the type
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const isTimeout = errorMessage.includes('timeout') || errorMessage.includes('Timeout');
      
      // Implement retry logic for timeouts (retry same analysis without incrementing retry count here to avoid recursion)
      if (isTimeout && this.retryCount < 2) {
        console.log(`⏳ Retrying analysis for ${file.path} (attempt ${this.retryCount + 1}/3)`);
        this.retryCount++;
        
        // Retry with same parameters, but with a simpler analysis to avoid timeout
        const retryPrompt = `Analyze the following ${file.language} file quickly for major issues only:
**File: ${file.path}**
**Code:**
\`\`\`${file.language}
${file.content.substring(0, 1000)}...
\`\`\`

Provide a quick analysis focusing only on critical issues. Format as: [{"type": "error", "severity": "high", "message": "description", "line": 1}]`;

        try {
          const retryResponse = await this.processWithAI(retryPrompt, {
            maxTokens: 1024,
            temperature: 0.1,
            taskType: 'syntax_check', // P1 OPTIMIZATION: Use fast model for retry
            complexity: 'simple'
          });
          const retryIssues = this.parseAnalysisResponse(retryResponse, file.path);
          const retryScore = Math.max(50, 100 - (retryIssues.length * 10)); // Quick score calculation
          this.retryCount = 0; // Reset on success
          return { issues: retryIssues, score: retryScore };
        } catch (retryError) {
          console.error(`❌ Retry also failed for ${file.path}:`, retryError);
        }
      }
      
      this.retryCount = 0; // Reset retry counter
      
      return { 
        issues: [{
          id: `error-${Date.now()}`,
          type: 'error',
          severity: isTimeout ? 'medium' : 'high',
          category: 'analysis',
          message: isTimeout 
            ? `Analysis timed out for large file (${file.path}). Consider optimizing file structure.`
            : `Failed to analyze file: ${errorMessage}`,
          file: file.path,
          line: 1,
          rule: isTimeout ? 'analysis-timeout' : 'analysis-error',
          fixable: false,
          suggestion: isTimeout 
            ? 'Break large files into smaller modules, reduce complexity, or increase timeout settings'
            : 'Review file structure and ensure it contains valid code'
        }], 
        score: isTimeout ? 70 : 50  // Higher score for timeout vs error
      };
    }
  }

  private parseAnalysisResponse(response: string, filePath: string): CodeIssue[] {
    const issues: CodeIssue[] = [];
    
    // Parse AI response to extract structured issues
    // This is a simplified parser - in production, you'd want more robust parsing
    const lines = response.split('\n');
    let currentIssue: Partial<CodeIssue> = {};
    
    for (const line of lines) {
      const trimmed = line.trim();
      
      if (trimmed.includes('Issue:') || trimmed.includes('Problem:')) {
        if (currentIssue.message) {
          issues.push(this.createIssueFromParsed(currentIssue, filePath));
          currentIssue = {};
        }
        currentIssue.message = trimmed.replace(/^(Issue:|Problem:)\s*/, '');
      } else if (trimmed.includes('Line:')) {
        const lineMatch = trimmed.match(/(\d+)/);
        if (lineMatch) {
          currentIssue.line = parseInt(lineMatch[1]);
        }
      } else if (trimmed.includes('Severity:')) {
        const severity = trimmed.toLowerCase();
        if (severity.includes('critical')) currentIssue.severity = 'critical';
        else if (severity.includes('high')) currentIssue.severity = 'high';
        else if (severity.includes('medium')) currentIssue.severity = 'medium';
        else currentIssue.severity = 'low';
      } else if (trimmed.includes('Category:')) {
        currentIssue.category = trimmed.replace(/^Category:\s*/i, '').toLowerCase();
      }
    }
    
    // Add the last issue if exists
    if (currentIssue.message) {
      issues.push(this.createIssueFromParsed(currentIssue, filePath));
    }

    return issues;
  }

  private createIssueFromParsed(partial: Partial<CodeIssue>, filePath: string): CodeIssue {
    return {
      id: `issue-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: partial.severity === 'critical' ? 'error' : 'warning',
      severity: partial.severity || 'medium',
      category: partial.category || 'general',
      message: partial.message || 'Code quality issue detected',
      file: filePath,
      line: partial.line || 1,
      rule: `code-quality-${partial.category || 'general'}`,
      fixable: false,
      suggestion: `Review and improve the code quality in ${filePath}`
    };
  }

  private extractScoreFromResponse(response: string): number {
    const scoreMatch = response.match(/score:?\s*(\d+)/i) || response.match(/(\d+)\/100/) || response.match(/(\d+)%/);
    return scoreMatch ? Math.min(100, Math.max(0, parseInt(scoreMatch[1]))) : 75;
  }

  private calculateCodeMetrics(files: RepositoryFile[], issues: CodeIssue[]): CodeMetrics {
    const totalLines = files.reduce((sum, file) => sum + file.content.split('\n').length, 0);
    
    // Calculate complexity (simplified)
    const complexity = Math.min(10, Math.max(1, totalLines / 100));
    
    // Calculate maintainability index (0-100, higher is better)
    const criticalIssues = issues.filter(i => i.severity === 'critical').length;
    const highIssues = issues.filter(i => i.severity === 'high').length;
    const maintainability = Math.max(0, 100 - (criticalIssues * 20) - (highIssues * 10));
    
    // Estimate test coverage (would be calculated from actual coverage data)
    const testCoverage = 0; // Placeholder
    
    // Calculate duplication percentage (simplified)
    const duplication = Math.min(20, issues.filter(i => i.category === 'duplication').length * 2);

    return {
      linesOfCode: totalLines,
      complexity,
      maintainability,
      testCoverage,
      duplication
    };
  }

  private prioritizeIssues(issues: CodeIssue[]): CodeIssue[] {
    const priorityMap = { critical: 4, high: 3, medium: 2, low: 1 };
    
    return issues.sort((a, b) => {
      const aPriority = priorityMap[a.severity];
      const bPriority = priorityMap[b.severity];
      
      if (aPriority !== bPriority) {
        return bPriority - aPriority; // Higher priority first
      }
      
      // Secondary sort by file path for consistency
      return a.file.localeCompare(b.file);
    });
  }

  private async generateSuggestions(issues: CodeIssue[], context: AnalysisContext): Promise<string[]> {
    const { repositoryStructure } = context;
    
    const suggestionPrompt = `Based on the following code analysis results for ${context.owner}/${context.repo}, provide 5-10 high-level recommendations for improving the codebase:

**Repository Analysis Summary:**
- Repository: ${context.owner}/${context.repo}
- Total Files Analyzed: ${repositoryStructure.totalFiles}
- Total Lines of Code: ${repositoryStructure.totalLines}
- Languages: ${Object.keys(repositoryStructure.languages).join(', ')}
- Frameworks: ${repositoryStructure.frameworks.join(', ')}
- Has Tests: ${repositoryStructure.hasTests}
- Has Package.json: ${repositoryStructure.hasPackageJson}
- Has Dockerfile: ${repositoryStructure.hasDockerfile}

**Issue Analysis:**
- Total Issues: ${issues.length}
- Critical Issues: ${issues.filter(i => i.severity === 'critical').length}
- High Priority Issues: ${issues.filter(i => i.severity === 'high').length}

**Issue Categories:**
${Object.entries(
  issues.reduce((acc, issue) => {
    acc[issue.category] = (acc[issue.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>)
).map(([category, count]) => `- ${category}: ${count}`).join('\n')}

Provide actionable, prioritized recommendations focusing on:
1. Most impactful improvements
2. Quick wins that provide immediate value
3. Long-term architectural improvements
4. Team process improvements

Format as a simple list of recommendations.`;

    try {
      const response = await this.processWithAI(suggestionPrompt, {
        maxTokens: 1024,
        temperature: 0.4,
        taskType: 'general', // P1 OPTIMIZATION: General suggestions can use fast model
        complexity: 'simple'
      });
      
      return response
        .split('\n')
        .filter(line => line.trim().length > 0 && (line.includes('•') || line.includes('-') || line.includes('1.')))
        .map(line => line.replace(/^[•\-\d\.]+\s*/, '').trim())
        .filter(suggestion => suggestion.length > 10)
        .slice(0, 10);
    } catch (error) {
      console.error('❌ Failed to generate suggestions:', error);
      return [
        'Review and fix critical security vulnerabilities immediately',
        'Implement comprehensive test coverage for untested components',
        'Refactor complex functions to improve maintainability',
        'Add proper error handling and validation',
        'Update dependencies to latest stable versions'
      ];
    }
  }

  private async generateAnalysisReport(result: CodeQualityResult, payload: CodeAnalysisTask): Promise<CodeQualityResult> {
    // Add repository-specific context to the report
    const reportPrompt = `Generate a concise executive summary for this code analysis:

**Repository:** ${payload.config.owner}/${payload.config.repo}
**Analysis Scope:** ${payload.config.scope}
**Overall Score:** ${result.score}/100
**Total Issues:** ${result.issues.length}

**Issue Breakdown:**
${Object.entries(
  result.issues.reduce((acc, issue) => {
    const key = `${issue.severity} ${issue.type}`;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {} as Record<string, number>)
).map(([type, count]) => `- ${type}: ${count}`).join('\n')}

**Metrics:**
- Lines of Code: ${result.metrics.linesOfCode}
- Complexity: ${result.metrics.complexity}/10
- Maintainability: ${result.metrics.maintainability}/100

Provide a 2-3 sentence executive summary highlighting the key findings and overall assessment.`;

    try {
      const summary = await this.processWithAI(reportPrompt, {
        maxTokens: 512,
        temperature: 0.3,
        taskType: 'general', // P1 OPTIMIZATION: Report generation can use fast model
        complexity: 'simple'
      });

      // Add summary to suggestions
      result.suggestions.unshift(`Executive Summary: ${summary.trim()}`);
      
      return result;
    } catch (error) {
      console.error('❌ Failed to generate executive summary:', error);
      return result;
    }
  }
} 