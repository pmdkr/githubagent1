/**
 * Smart Configuration Service
 * Auto-detects repository characteristics and provides intelligent defaults
 * for zero-config analysis experience
 */

import { GitHubRepository } from '@/types/auth';

export interface SmartAnalysisConfig {
  repositoryUrl: string;
  analysisType: 'comprehensive' | 'security' | 'performance' | 'code_quality';
  aiProvider: string;
  aiModel: string;
  userApiKey: string;
  enableRealTimeUpdates: boolean;
  customInstructions: string;
  // Auto-detected settings
  detectedLanguage: string;
  detectedFramework?: string;
  detectedProjectType: 'frontend' | 'backend' | 'fullstack' | 'library' | 'mobile' | 'unknown';
  suggestedFocus: string[];
  estimatedComplexity: 'simple' | 'moderate' | 'complex';
}

export interface RepositoryInsights {
  primaryLanguage: string;
  frameworks: string[];
  projectType: 'frontend' | 'backend' | 'fullstack' | 'library' | 'mobile' | 'unknown';
  hasTests: boolean;
  hasDocumentation: boolean;
  hasSecurity: boolean;
  complexity: 'simple' | 'moderate' | 'complex';
  suggestedAnalysisType: 'comprehensive' | 'security' | 'performance' | 'code_quality';
  focusAreas: string[];
  packageManagers: string[];
  buildTools: string[];
}

export class SmartConfigurationService {
  /**
   * Generate smart configuration based on repository analysis
   */
  static async generateSmartConfig(
    repository: GitHubRepository,
    userPreferences?: Partial<SmartAnalysisConfig>
  ): Promise<SmartAnalysisConfig> {
    // Get repository insights
    const insights = await this.analyzeRepository(repository);
    
    // Load server AI configuration
    const serverConfig = await this.loadServerAIConfig();
    
    // Generate smart defaults
    const smartConfig: SmartAnalysisConfig = {
      repositoryUrl: repository.html_url,
      analysisType: userPreferences?.analysisType || insights.suggestedAnalysisType,
      aiProvider: serverConfig.provider,
      aiModel: serverConfig.model,
      userApiKey: serverConfig.apiKey,
      enableRealTimeUpdates: true,
      customInstructions: this.generateCustomInstructions(insights),
      detectedLanguage: insights.primaryLanguage,
      detectedFramework: insights.frameworks[0],
      detectedProjectType: insights.projectType,
      suggestedFocus: insights.focusAreas,
      estimatedComplexity: insights.complexity,
      ...userPreferences
    };

    return smartConfig;
  }

  /**
   * Analyze repository to extract insights
   */
  static async analyzeRepository(repository: GitHubRepository): Promise<RepositoryInsights> {
    try {
      // Get repository languages from GitHub API
      const languages = await this.getRepositoryLanguages(repository);
      const files = await this.getRepositoryFiles(repository);
      
      const primaryLanguage = repository.language || Object.keys(languages)[0] || 'Unknown';
      const frameworks = this.detectFrameworks(files, languages);
      const projectType = this.detectProjectType(files, frameworks, languages);
      const packageManagers = this.detectPackageManagers(files);
      const buildTools = this.detectBuildTools(files);
      
      return {
        primaryLanguage,
        frameworks,
        projectType,
        hasTests: this.hasTestFiles(files),
        hasDocumentation: this.hasDocumentation(files),
        hasSecurity: this.hasSecurityFiles(files),
        complexity: this.estimateComplexity(repository, files, languages),
        suggestedAnalysisType: this.suggestAnalysisType(projectType, frameworks, repository),
        focusAreas: this.suggestFocusAreas(projectType, frameworks, primaryLanguage),
        packageManagers,
        buildTools
      };
    } catch (error) {
      console.warn('Failed to analyze repository, using defaults:', error);
      return this.getDefaultInsights(repository);
    }
  }

  /**
   * Load server AI configuration with fallback
   */
  private static async loadServerAIConfig(): Promise<{
    provider: string;
    model: string;
    apiKey: string;
  }> {
    try {
      const response = await fetch('/api/config');
      const { config } = await response.json();
      
      // Prioritize providers based on availability and performance
      if (config.openai?.available) {
        return {
          provider: 'openai',
          model: config.openai.model || 'gpt-4o-mini',
          apiKey: 'server-provided'
        };
      } else if (config.claude?.available) {
        return {
          provider: 'claude',
          model: config.claude.model || 'claude-3-sonnet',
          apiKey: 'server-provided'
        };
      } else if (config.gemini?.available) {
        return {
          provider: 'gemini',
          model: config.gemini.model || 'gemini-pro',
          apiKey: 'server-provided'
        };
      }
    } catch (error) {
      console.warn('Failed to load server config:', error);
    }
    
    // Fallback configuration
    return {
      provider: 'openai',
      model: 'gpt-4o-mini',
      apiKey: 'user-required'
    };
  }

  /**
   * Get repository languages from GitHub API
   */
  private static async getRepositoryLanguages(repository: GitHubRepository): Promise<Record<string, number>> {
    try {
      const response = await fetch(`/api/repositories/${repository.owner.login}/${repository.name}`);
      const data = await response.json();
      return data.languages || {};
    } catch (error) {
      return repository.language ? { [repository.language]: 100 } : {};
    }
  }

  /**
   * Get repository file structure
   */
  private static async getRepositoryFiles(repository: GitHubRepository): Promise<string[]> {
    try {
      const response = await fetch(`/api/repositories/${repository.owner.login}/${repository.name}/structure`);
      const data = await response.json();
      return this.flattenFileTree(data.items || []);
    } catch (error) {
      return [];
    }
  }

  /**
   * Flatten file tree to array of file paths
   */
  private static flattenFileTree(items: any[]): string[] {
    const files: string[] = [];
    
    const traverse = (items: any[]) => {
      for (const item of items) {
        if (item.type === 'file') {
          files.push(item.path);
        } else if (item.children) {
          traverse(item.children);
        }
      }
    };
    
    traverse(items);
    return files;
  }

  /**
   * Detect frameworks based on files and languages
   */
  private static detectFrameworks(files: string[], languages: Record<string, number>): string[] {
    const frameworks: string[] = [];
    const fileList = files.join(' ').toLowerCase();
    
    // JavaScript/TypeScript frameworks
    if (languages.JavaScript || languages.TypeScript) {
      if (fileList.includes('package.json')) {
        if (fileList.includes('next.config')) frameworks.push('Next.js');
        if (fileList.includes('nuxt.config')) frameworks.push('Nuxt.js');
        if (fileList.includes('gatsby-config')) frameworks.push('Gatsby');
        if (fileList.includes('svelte.config')) frameworks.push('Svelte');
        if (fileList.includes('vite.config')) frameworks.push('Vite');
        if (fileList.includes('webpack.config')) frameworks.push('Webpack');
        if (files.some(f => f.includes('src/app.tsx') || f.includes('src/app.jsx'))) frameworks.push('React');
        if (files.some(f => f.includes('src/app.vue'))) frameworks.push('Vue.js');
        if (files.some(f => f.includes('angular.json'))) frameworks.push('Angular');
      }
    }
    
    // Python frameworks
    if (languages.Python) {
      if (fileList.includes('requirements.txt') || fileList.includes('pyproject.toml')) {
        if (fileList.includes('django')) frameworks.push('Django');
        if (fileList.includes('flask')) frameworks.push('Flask');
        if (fileList.includes('fastapi')) frameworks.push('FastAPI');
        if (fileList.includes('streamlit')) frameworks.push('Streamlit');
      }
    }
    
    // Java frameworks
    if (languages.Java) {
      if (fileList.includes('pom.xml')) frameworks.push('Maven');
      if (fileList.includes('build.gradle')) frameworks.push('Gradle');
      if (fileList.includes('spring')) frameworks.push('Spring');
    }
    
    // Mobile frameworks
    if (fileList.includes('pubspec.yaml')) frameworks.push('Flutter');
    if (fileList.includes('ios/') && fileList.includes('android/')) frameworks.push('React Native');
    
    return frameworks;
  }

  /**
   * Detect project type based on structure and frameworks
   */
  private static detectProjectType(
    files: string[], 
    frameworks: string[], 
    languages: Record<string, number>
  ): 'frontend' | 'backend' | 'fullstack' | 'library' | 'mobile' | 'unknown' {
    const fileList = files.join(' ').toLowerCase();
    
    // Mobile projects
    if (frameworks.includes('Flutter') || frameworks.includes('React Native') || 
        fileList.includes('ios/') || fileList.includes('android/')) {
      return 'mobile';
    }
    
    // Library/Package projects
    if (fileList.includes('lib/') && !fileList.includes('src/')) {
      return 'library';
    }
    
    // Frontend projects
    const frontendIndicators = [
      'src/components', 'src/pages', 'public/', 'static/', 'assets/',
      'dist/', 'build/', 'src/app.tsx', 'src/app.jsx', 'src/main.tsx'
    ];
    const hasFrontend = frontendIndicators.some(indicator => fileList.includes(indicator));
    
    // Backend projects
    const backendIndicators = [
      'src/routes', 'src/controllers', 'src/models', 'api/', 'server/',
      'app.py', 'main.py', 'server.js', 'index.js'
    ];
    const hasBackend = backendIndicators.some(indicator => fileList.includes(indicator));
    
    if (hasFrontend && hasBackend) return 'fullstack';
    if (hasFrontend) return 'frontend';
    if (hasBackend) return 'backend';
    
    return 'unknown';
  }

  /**
   * Detect package managers
   */
  private static detectPackageManagers(files: string[]): string[] {
    const managers: string[] = [];
    const fileList = files.join(' ').toLowerCase();
    
    if (fileList.includes('package.json')) {
      if (fileList.includes('pnpm-lock.yaml')) managers.push('pnpm');
      else if (fileList.includes('yarn.lock')) managers.push('yarn');
      else managers.push('npm');
    }
    if (fileList.includes('requirements.txt') || fileList.includes('pyproject.toml')) managers.push('pip');
    if (fileList.includes('cargo.toml')) managers.push('cargo');
    if (fileList.includes('go.mod')) managers.push('go modules');
    if (fileList.includes('composer.json')) managers.push('composer');
    
    return managers;
  }

  /**
   * Detect build tools
   */
  private static detectBuildTools(files: string[]): string[] {
    const tools: string[] = [];
    const fileList = files.join(' ').toLowerCase();
    
    if (fileList.includes('dockerfile')) tools.push('Docker');
    if (fileList.includes('.github/workflows')) tools.push('GitHub Actions');
    if (fileList.includes('jenkins')) tools.push('Jenkins');
    if (fileList.includes('webpack.config')) tools.push('Webpack');
    if (fileList.includes('vite.config')) tools.push('Vite');
    if (fileList.includes('rollup.config')) tools.push('Rollup');
    
    return tools;
  }

  /**
   * Check if repository has test files
   */
  private static hasTestFiles(files: string[]): boolean {
    return files.some(file => 
      file.includes('test/') || 
      file.includes('tests/') || 
      file.includes('__tests__/') ||
      file.includes('.test.') ||
      file.includes('.spec.')
    );
  }

  /**
   * Check if repository has documentation
   */
  private static hasDocumentation(files: string[]): boolean {
    return files.some(file => 
      file.toLowerCase().includes('readme') ||
      file.includes('docs/') ||
      file.includes('documentation/')
    );
  }

  /**
   * Check if repository has security files
   */
  private static hasSecurityFiles(files: string[]): boolean {
    return files.some(file => 
      file.includes('security.md') ||
      file.includes('.security') ||
      file.includes('codeql') ||
      file.includes('dependabot')
    );
  }

  /**
   * Estimate repository complexity
   */
  private static estimateComplexity(
    repository: GitHubRepository, 
    files: string[], 
    languages: Record<string, number>
  ): 'simple' | 'moderate' | 'complex' {
    let complexityScore = 0;
    
    // Size indicators
    const size = repository.size || 0;
    if (size > 50000) complexityScore += 3;      // >50MB
    else if (size > 10000) complexityScore += 2; // >10MB
    else if (size > 1000) complexityScore += 1;  // >1MB
    
    // File count
    if (files.length > 500) complexityScore += 3;
    else if (files.length > 100) complexityScore += 2;
    else if (files.length > 50) complexityScore += 1;
    
    // Language diversity
    const languageCount = Object.keys(languages).length;
    if (languageCount > 5) complexityScore += 2;
    else if (languageCount > 3) complexityScore += 1;
    
    // Framework complexity
    const hasMultipleFrameworks = files.some(f => f.includes('docker')) && 
                                 files.some(f => f.includes('k8s')) &&
                                 files.some(f => f.includes('terraform'));
    if (hasMultipleFrameworks) complexityScore += 2;
    
    if (complexityScore >= 6) return 'complex';
    if (complexityScore >= 3) return 'moderate';
    return 'simple';
  }

  /**
   * Suggest analysis type based on project characteristics
   */
  private static suggestAnalysisType(
    projectType: string, 
    frameworks: string[], 
    repository: GitHubRepository
  ): 'comprehensive' | 'security' | 'performance' | 'code_quality' {
    // Security-focused for certain project types
    if (projectType === 'backend' || frameworks.some(f => 
      ['Django', 'Flask', 'Spring', 'Express'].includes(f))) {
      return 'security';
    }
    
    // Performance-focused for frontend/mobile
    if (projectType === 'frontend' || projectType === 'mobile') {
      return 'performance';
    }
    
    // Code quality for libraries
    if (projectType === 'library') {
      return 'code_quality';
    }
    
    // Comprehensive for everything else
    return 'comprehensive';
  }

  /**
   * Suggest focus areas based on project characteristics
   */
  private static suggestFocusAreas(
    projectType: string, 
    frameworks: string[], 
    primaryLanguage: string
  ): string[] {
    const focusAreas: string[] = [];
    
    // Always include basic areas
    focusAreas.push('security', 'bugs');
    
    // Project type specific
    if (projectType === 'frontend' || projectType === 'mobile') {
      focusAreas.push('performance', 'style');
    }
    
    if (projectType === 'backend') {
      focusAreas.push('security', 'performance');
    }
    
    if (projectType === 'library') {
      focusAreas.push('documentation', 'tests', 'style');
    }
    
    // Language specific
    if (['JavaScript', 'TypeScript'].includes(primaryLanguage)) {
      focusAreas.push('style', 'performance');
    }
    
    if (primaryLanguage === 'Python') {
      focusAreas.push('style', 'tests');
    }
    
    return [...new Set(focusAreas)]; // Remove duplicates
  }

  /**
   * Generate custom instructions based on insights
   */
  private static generateCustomInstructions(insights: RepositoryInsights): string {
    const instructions: string[] = [];
    
    instructions.push(`This is a ${insights.projectType} project using ${insights.primaryLanguage}.`);
    
    if (insights.frameworks.length > 0) {
      instructions.push(`The project uses ${insights.frameworks.join(', ')}.`);
    }
    
    if (!insights.hasTests) {
      instructions.push('Focus on suggesting comprehensive test coverage.');
    }
    
    if (!insights.hasDocumentation) {
      instructions.push('Pay attention to documentation and code comments.');
    }
    
    if (insights.complexity === 'complex') {
      instructions.push('This is a complex project - focus on architectural patterns and maintainability.');
    }
    
    return instructions.join(' ');
  }

  /**
   * Get default insights when analysis fails
   */
  private static getDefaultInsights(repository: GitHubRepository): RepositoryInsights {
    return {
      primaryLanguage: repository.language || 'Unknown',
      frameworks: [],
      projectType: 'unknown',
      hasTests: false,
      hasDocumentation: true, // Assume readme exists
      hasSecurity: false,
      complexity: 'moderate',
      suggestedAnalysisType: 'comprehensive',
      focusAreas: ['security', 'bugs', 'style'],
      packageManagers: [],
      buildTools: []
    };
  }
}