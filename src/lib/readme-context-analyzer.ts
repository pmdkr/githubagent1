import { GitHubAPI } from './github';
import { agentLogger } from './logger';

export interface ReadmeContext {
  content: string;
  structure: {
    hasDescription: boolean;
    hasInstallation: boolean;
    hasUsage: boolean;
    hasArchitecture: boolean;
    hasContributing: boolean;
    hasTechStack: boolean;
  };
  extractedInfo: {
    purpose: string;
    description: string;
    architecture: string;
    techStack: string[];
    frameworks: string[];
    languages: string[];
    setupInstructions: string;
    usageExamples: string;
    focusAreas: string[];
    projectType: string;
    complexity: 'simple' | 'moderate' | 'complex';
  };
  contextSummary: string;
}

export interface RepositoryContextProfile {
  repositoryUrl: string;
  owner: string;
  repo: string;
  readme: ReadmeContext | null;
  projectScope: {
    domain: string;
    category: string;
    scale: 'small' | 'medium' | 'large' | 'enterprise';
    maturity: 'prototype' | 'development' | 'production' | 'legacy';
  };
  analysisContext: {
    shouldFocusOn: string[];
    shouldAvoid: string[];
    specialConsiderations: string[];
    analysisApproach: string;
  };
}

/**
 * README Context Analyzer - Extracts repository context from README files
 * instead of analyzing them for code issues
 */
export class ReadmeContextAnalyzer {
  private githubAPI: GitHubAPI;

  constructor(accessToken: string) {
    this.githubAPI = new GitHubAPI(accessToken);
  }

  /**
   * Analyze repository README for context instead of code analysis
   */
  async analyzeRepositoryContext(owner: string, repo: string): Promise<RepositoryContextProfile> {
    agentLogger.info('📖 Starting README context analysis', { owner, repo });

    try {
      // Find and analyze README file
      const readme = await this.findAndAnalyzeReadme(owner, repo);
      
      // Create repository context profile
      const profile: RepositoryContextProfile = {
        repositoryUrl: `https://github.com/${owner}/${repo}`,
        owner,
        repo,
        readme,
        projectScope: await this.determineProjectScope(readme),
        analysisContext: await this.generateAnalysisContext(readme)
      };

      agentLogger.info('✅ README context analysis completed', {
        owner,
        repo,
        hasReadme: !!readme,
        projectType: readme?.extractedInfo.projectType,
        complexity: readme?.extractedInfo.complexity,
        focusAreas: readme?.extractedInfo.focusAreas?.length || 0
      });

      return profile;
    } catch (error) {
      agentLogger.error('❌ README context analysis failed', {
        owner,
        repo,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      
      // Return minimal profile if README analysis fails
      return {
        repositoryUrl: `https://github.com/${owner}/${repo}`,
        owner,
        repo,
        readme: null,
        projectScope: {
          domain: 'unknown',
          category: 'general',
          scale: 'medium',
          maturity: 'development'
        },
        analysisContext: {
          shouldFocusOn: ['code-quality', 'security', 'performance'],
          shouldAvoid: ['documentation-analysis'],
          specialConsiderations: ['No README context available'],
          analysisApproach: 'standard'
        }
      };
    }
  }

  /**
   * Find and analyze README file content
   */
  private async findAndAnalyzeReadme(owner: string, repo: string): Promise<ReadmeContext | null> {
    const readmeFiles = ['README.md', 'readme.md', 'README.txt', 'readme.txt', 'README'];
    
    for (const readmeFile of readmeFiles) {
      try {
        const fileData = await this.githubAPI.getFileContent(owner, repo, readmeFile);
        
        if (fileData && fileData.content) {
          const content = fileData.encoding === 'base64' 
            ? Buffer.from(fileData.content, 'base64').toString('utf-8')
            : fileData.content;

          return await this.analyzeReadmeContent(content);
        }
      } catch (error) {
        // Continue searching for other README files
        continue;
      }
    }

    agentLogger.warn('⚠️ No README file found', { owner, repo });
    return null;
  }

  /**
   * Analyze README content to extract meaningful context
   */
  private async analyzeReadmeContent(content: string): Promise<ReadmeContext> {
    const lines = content.split('\n');
    const lowerContent = content.toLowerCase();

    // Analyze structure
    const structure = {
      hasDescription: this.hasSection(lowerContent, ['description', 'about', 'overview']),
      hasInstallation: this.hasSection(lowerContent, ['install', 'setup', 'getting started']),
      hasUsage: this.hasSection(lowerContent, ['usage', 'example', 'how to use']),
      hasArchitecture: this.hasSection(lowerContent, ['architecture', 'design', 'structure']),
      hasContributing: this.hasSection(lowerContent, ['contributing', 'contribute']),
      hasTechStack: this.hasSection(lowerContent, ['technology', 'tech stack', 'built with', 'dependencies'])
    };

    // Extract information using pattern matching and heuristics
    const extractedInfo = {
      purpose: this.extractPurpose(content),
      description: this.extractDescription(content),
      architecture: this.extractArchitecture(content),
      techStack: this.extractTechStack(content),
      frameworks: this.extractFrameworks(content),
      languages: this.extractLanguages(content),
      setupInstructions: this.extractSetupInstructions(content),
      usageExamples: this.extractUsageExamples(content),
      focusAreas: this.extractFocusAreas(content),
      projectType: this.determineProjectType(content),
      complexity: this.determineComplexity(content)
    };

    // Generate context summary
    const contextSummary = this.generateContextSummary(extractedInfo, structure);

    return {
      content,
      structure,
      extractedInfo,
      contextSummary
    };
  }

  /**
   * Check if README has specific sections
   */
  private hasSection(lowerContent: string, keywords: string[]): boolean {
    return keywords.some(keyword => 
      lowerContent.includes(`# ${keyword}`) || 
      lowerContent.includes(`## ${keyword}`) ||
      lowerContent.includes(`### ${keyword}`)
    );
  }

  /**
   * Extract project purpose from README
   */
  private extractPurpose(content: string): string {
    const lines = content.split('\n');
    
    // Look for purpose in the first few meaningful lines
    for (let i = 0; i < Math.min(10, lines.length); i++) {
      const line = lines[i].trim();
      if (line && !line.startsWith('#') && !line.startsWith('!') && line.length > 30) {
        return line.substring(0, 200);
      }
    }

    return 'Purpose not clearly specified in README';
  }

  /**
   * Extract project description
   */
  private extractDescription(content: string): string {
    const sections = content.split(/#{1,3}\s+/i);
    for (const section of sections) {
      if (section.toLowerCase().includes('description') || 
          section.toLowerCase().includes('about') ||
          section.toLowerCase().includes('overview')) {
        return section.split('\n').slice(1, 5).join('\n').trim().substring(0, 500);
      }
    }
    
    // Fallback to first substantial paragraph
    const paragraphs = content.split('\n\n');
    for (const paragraph of paragraphs) {
      if (paragraph.trim().length > 50 && !paragraph.startsWith('#')) {
        return paragraph.trim().substring(0, 300);
      }
    }

    return 'No detailed description available';
  }

  /**
   * Extract architecture information
   */
  private extractArchitecture(content: string): string {
    const archKeywords = ['architecture', 'design', 'structure', 'components', 'modules'];
    const sections = content.split(/#{1,3}\s+/i);
    
    for (const section of sections) {
      if (archKeywords.some(keyword => section.toLowerCase().includes(keyword))) {
        return section.split('\n').slice(1, 8).join('\n').trim().substring(0, 800);
      }
    }

    return 'Architecture information not provided in README';
  }

  /**
   * Extract technology stack from README
   */
  private extractTechStack(content: string): string[] {
    const techPatterns = [
      /(?:built with|uses|powered by|based on|stack|technologies?)[:\s]*([\s\S]*?)(?:\n\n|\n#|$)/gi,
      /(?:dependencies|requirements)[:\s]*([\s\S]*?)(?:\n\n|\n#|$)/gi
    ];

    const technologies = new Set<string>();
    
    for (const pattern of techPatterns) {
      const matches = content.matchAll(pattern);
      for (const match of matches) {
        if (match[1]) {
          // Extract technology names from lists
          const techText = match[1];
          const techs = this.extractTechnologiesFromText(techText);
          techs.forEach(tech => technologies.add(tech));
        }
      }
    }

    // Also look for common technology mentions
    const commonTechs = [
      'react', 'vue', 'angular', 'next.js', 'nuxt', 'svelte',
      'node.js', 'express', 'fastify', 'koa',
      'python', 'django', 'flask', 'fastapi',
      'java', 'spring', 'springboot',
      'go', 'gin', 'echo',
      'rust', 'actix', 'rocket',
      'php', 'laravel', 'symfony',
      'ruby', 'rails',
      'docker', 'kubernetes', 'aws', 'gcp', 'azure',
      'mongodb', 'postgresql', 'mysql', 'redis',
      'graphql', 'rest', 'grpc'
    ];

    const lowerContent = content.toLowerCase();
    commonTechs.forEach(tech => {
      if (lowerContent.includes(tech)) {
        technologies.add(tech);
      }
    });

    return Array.from(technologies).slice(0, 15); // Limit to most relevant
  }

  /**
   * Extract frameworks from content
   */
  private extractFrameworks(content: string): string[] {
    const frameworks: string[] = [];
    const lowerContent = content.toLowerCase();

    const frameworkMap = {
      'react': 'React',
      'vue': 'Vue.js',
      'angular': 'Angular',
      'next.js': 'Next.js',
      'nuxt': 'Nuxt.js',
      'svelte': 'Svelte',
      'express': 'Express.js',
      'fastify': 'Fastify',
      'django': 'Django',
      'flask': 'Flask',
      'fastapi': 'FastAPI',
      'spring': 'Spring',
      'laravel': 'Laravel'
    };

    Object.entries(frameworkMap).forEach(([key, value]) => {
      if (lowerContent.includes(key)) {
        frameworks.push(value);
      }
    });

    return frameworks;
  }

  /**
   * Extract programming languages
   */
  private extractLanguages(content: string): string[] {
    const languages: string[] = [];
    const lowerContent = content.toLowerCase();

    const languageMap = {
      'javascript': 'JavaScript',
      'typescript': 'TypeScript',
      'python': 'Python',
      'java': 'Java',
      'go': 'Go',
      'rust': 'Rust',
      'php': 'PHP',
      'ruby': 'Ruby',
      'c++': 'C++',
      'c#': 'C#',
      'swift': 'Swift',
      'kotlin': 'Kotlin'
    };

    Object.entries(languageMap).forEach(([key, value]) => {
      if (lowerContent.includes(key)) {
        languages.push(value);
      }
    });

    return languages;
  }

  /**
   * Extract setup instructions
   */
  private extractSetupInstructions(content: string): string {
    const setupKeywords = ['install', 'setup', 'getting started', 'quick start'];
    const sections = content.split(/#{1,3}\s+/i);
    
    for (const section of sections) {
      if (setupKeywords.some(keyword => section.toLowerCase().includes(keyword))) {
        return section.split('\n').slice(1, 10).join('\n').trim().substring(0, 600);
      }
    }

    return 'Setup instructions not provided in README';
  }

  /**
   * Extract usage examples
   */
  private extractUsageExamples(content: string): string {
    const usageKeywords = ['usage', 'example', 'how to use', 'demo'];
    const sections = content.split(/#{1,3}\s+/i);
    
    for (const section of sections) {
      if (usageKeywords.some(keyword => section.toLowerCase().includes(keyword))) {
        return section.split('\n').slice(1, 8).join('\n').trim().substring(0, 500);
      }
    }

    return 'Usage examples not provided in README';
  }

  /**
   * Extract focus areas for analysis
   */
  private extractFocusAreas(content: string): string[] {
    const focusAreas: string[] = [];
    const lowerContent = content.toLowerCase();

    const focusMap = {
      'security': ['security', 'secure', 'authentication', 'authorization', 'encryption'],
      'performance': ['performance', 'fast', 'speed', 'optimize', 'efficient'],
      'scalability': ['scalable', 'scale', 'distributed', 'microservice', 'cluster'],
      'testing': ['test', 'testing', 'coverage', 'unit test', 'integration test'],
      'api': ['api', 'rest', 'graphql', 'endpoint'],
      'database': ['database', 'db', 'sql', 'nosql', 'storage'],
      'frontend': ['frontend', 'ui', 'user interface', 'responsive'],
      'backend': ['backend', 'server', 'api server'],
      'mobile': ['mobile', 'ios', 'android', 'react native'],
      'devops': ['docker', 'kubernetes', 'ci/cd', 'deployment']
    };

    Object.entries(focusMap).forEach(([area, keywords]) => {
      if (keywords.some(keyword => lowerContent.includes(keyword))) {
        focusAreas.push(area);
      }
    });

    return focusAreas;
  }

  /**
   * Determine project type from README content
   */
  private determineProjectType(content: string): string {
    const lowerContent = content.toLowerCase();

    if (lowerContent.includes('library') || lowerContent.includes('package')) return 'library';
    if (lowerContent.includes('api') || lowerContent.includes('server')) return 'api';
    if (lowerContent.includes('web app') || lowerContent.includes('website')) return 'web-application';
    if (lowerContent.includes('mobile') || lowerContent.includes('react native')) return 'mobile-application';
    if (lowerContent.includes('cli') || lowerContent.includes('command line')) return 'cli-tool';
    if (lowerContent.includes('microservice')) return 'microservice';
    if (lowerContent.includes('bot') || lowerContent.includes('automation')) return 'automation';
    if (lowerContent.includes('game')) return 'game';
    if (lowerContent.includes('machine learning') || lowerContent.includes('ai')) return 'ml-ai';

    return 'application';
  }

  /**
   * Determine project complexity
   */
  private determineComplexity(content: string): 'simple' | 'moderate' | 'complex' {
    const lowerContent = content.toLowerCase();
    let complexityScore = 0;

    // Indicators of complexity
    if (lowerContent.includes('microservice')) complexityScore += 3;
    if (lowerContent.includes('distributed')) complexityScore += 3;
    if (lowerContent.includes('kubernetes')) complexityScore += 2;
    if (lowerContent.includes('docker')) complexityScore += 1;
    if (lowerContent.includes('database')) complexityScore += 1;
    if (lowerContent.includes('api')) complexityScore += 1;
    if (lowerContent.includes('authentication')) complexityScore += 2;
    if (lowerContent.includes('redis') || lowerContent.includes('cache')) complexityScore += 1;
    if (lowerContent.includes('message queue') || lowerContent.includes('rabbitmq')) complexityScore += 2;

    if (complexityScore >= 6) return 'complex';
    if (complexityScore >= 3) return 'moderate';
    return 'simple';
  }

  /**
   * Extract technologies from text using various patterns
   */
  private extractTechnologiesFromText(text: string): string[] {
    const technologies = [];
    
    // Extract from bullet points and lists
    const lines = text.split('\n');
    for (const line of lines) {
      if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
        const tech = line.replace(/^[-*]\s*/, '').trim().split(/[,\s]/)[0];
        if (tech.length > 2) {
          technologies.push(tech);
        }
      }
    }

    // Extract from comma-separated lists
    const commaSeparated = text.split(',');
    for (const item of commaSeparated) {
      const tech = item.trim().split(/\s/)[0];
      if (tech.length > 2) {
        technologies.push(tech);
      }
    }

    return technologies.slice(0, 10); // Limit results
  }

  /**
   * Determine project scope based on README analysis
   */
  private async determineProjectScope(readme: ReadmeContext | null): Promise<RepositoryContextProfile['projectScope']> {
    if (!readme) {
      return {
        domain: 'unknown',
        category: 'general',
        scale: 'medium',
        maturity: 'development'
      };
    }

    const { extractedInfo } = readme;
    
    // Determine domain
    let domain = 'general';
    if (extractedInfo.focusAreas.includes('api')) domain = 'backend';
    if (extractedInfo.focusAreas.includes('frontend')) domain = 'frontend';
    if (extractedInfo.focusAreas.includes('mobile')) domain = 'mobile';
    if (extractedInfo.focusAreas.includes('devops')) domain = 'infrastructure';
    if (extractedInfo.focusAreas.includes('ml-ai')) domain = 'data-science';

    // Determine scale
    let scale: 'small' | 'medium' | 'large' | 'enterprise' = 'medium';
    if (extractedInfo.complexity === 'simple') scale = 'small';
    if (extractedInfo.complexity === 'complex') scale = 'large';
    if (extractedInfo.focusAreas.includes('scalability')) scale = 'enterprise';

    // Determine maturity
    let maturity: 'prototype' | 'development' | 'production' | 'legacy' = 'development';
    if (readme.structure.hasContributing && readme.structure.hasArchitecture) maturity = 'production';
    if (!readme.structure.hasInstallation && !readme.structure.hasUsage) maturity = 'prototype';

    return {
      domain,
      category: extractedInfo.projectType,
      scale,
      maturity
    };
  }

  /**
   * Generate analysis context based on README
   */
  private async generateAnalysisContext(readme: ReadmeContext | null): Promise<RepositoryContextProfile['analysisContext']> {
    if (!readme) {
      return {
        shouldFocusOn: ['code-quality', 'security', 'performance'],
        shouldAvoid: ['documentation-analysis'],
        specialConsiderations: ['No README context available'],
        analysisApproach: 'standard'
      };
    }

    const { extractedInfo, structure } = readme;
    
    const shouldFocusOn = [...extractedInfo.focusAreas];
    const shouldAvoid = ['readme-analysis', 'documentation-critique'];
    const specialConsiderations = [];

    // Add focus areas based on project type
    if (extractedInfo.projectType === 'api') {
      shouldFocusOn.push('api-design', 'endpoint-security', 'input-validation');
    }
    if (extractedInfo.projectType === 'web-application') {
      shouldFocusOn.push('frontend-security', 'performance', 'accessibility');
    }
    if (extractedInfo.projectType === 'library') {
      shouldFocusOn.push('api-consistency', 'backward-compatibility', 'documentation');
    }

    // Add special considerations
    if (extractedInfo.complexity === 'complex') {
      specialConsiderations.push('Complex architecture - focus on integration points');
    }
    if (!structure.hasArchitecture) {
      specialConsiderations.push('No architecture documentation - infer from code');
    }
    if (extractedInfo.techStack.length > 5) {
      specialConsiderations.push('Multi-technology stack - check compatibility');
    }

    // Determine analysis approach
    let analysisApproach = 'standard';
    if (extractedInfo.complexity === 'complex') analysisApproach = 'comprehensive';
    if (extractedInfo.projectType === 'library') analysisApproach = 'api-focused';
    if (extractedInfo.focusAreas.includes('security')) analysisApproach = 'security-focused';

    return {
      shouldFocusOn: [...new Set(shouldFocusOn)], // Remove duplicates
      shouldAvoid,
      specialConsiderations,
      analysisApproach
    };
  }

  /**
   * Generate context summary for use in other agents
   */
  private generateContextSummary(extractedInfo: ReadmeContext['extractedInfo'], structure: ReadmeContext['structure']): string {
    const parts = [];

    parts.push(`Project Type: ${extractedInfo.projectType}`);
    parts.push(`Complexity: ${extractedInfo.complexity}`);
    
    if (extractedInfo.techStack.length > 0) {
      parts.push(`Tech Stack: ${extractedInfo.techStack.slice(0, 5).join(', ')}`);
    }
    
    if (extractedInfo.focusAreas.length > 0) {
      parts.push(`Focus Areas: ${extractedInfo.focusAreas.join(', ')}`);
    }

    if (extractedInfo.purpose) {
      parts.push(`Purpose: ${extractedInfo.purpose.substring(0, 100)}...`);
    }

    return parts.join(' | ');
  }
}

/**
 * Create a README context analyzer instance
 */
export function createReadmeContextAnalyzer(accessToken: string): ReadmeContextAnalyzer {
  return new ReadmeContextAnalyzer(accessToken);
}