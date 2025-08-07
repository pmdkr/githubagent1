import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Seed Agent Configurations
  console.log('📝 Seeding agent configurations...')
  
  const agentConfigurations = [
    // Code Analysis Agents
    {
      name: 'claude-code-analyzer',
      description: 'Claude 3.5 Sonnet optimized for comprehensive code analysis',
      agentType: 'code_analyzer',
      provider: 'claude',
      model: 'claude-3.5-haiku',
      temperature: 0.1,
      maxTokens: 4096,
      timeout: 45000,
      retries: 2,
      isDefault: true,
      config: {
        analysisDepth: 'thorough',
        includeMetrics: true,
        includePatterns: true,
        includeBestPractices: true
      }
    },
    {
      name: 'openai-code-analyzer',
      description: 'GPT-4.1 Mini for code analysis with function calling',
      agentType: 'code_analyzer',
      provider: 'openai',
      model: 'gpt-4.1-mini',
      temperature: 0.1,
      maxTokens: 4096,
      timeout: 30000,
      retries: 3,
      isDefault: false,
      config: {
        analysisDepth: 'thorough',
        useFunctionCalling: true,
        includeMetrics: true
      }
    },
    {
      name: 'gemini-code-analyzer',
      description: 'Gemini 1.5 Pro for large codebase analysis',
      agentType: 'code_analyzer',
      provider: 'gemini',
      model: 'gemini-2.5-flash',
      temperature: 0.0,
      maxTokens: 8192,
      timeout: 60000,
      retries: 2,
      isDefault: false,
      config: {
        analysisDepth: 'comprehensive',
        largeContext: true,
        includeArchitecture: true
      }
    },

    // Test Generation Agents
    {
      name: 'openai-test-generator',
      description: 'GPT-4.1 mini optimized for test case generation',
      agentType: 'test_generator',
      provider: 'openai',
      model: 'gpt-4.1-mini',
      temperature: 0.3,
      maxTokens: 2048,
      timeout: 30000,
      retries: 3,
      isDefault: true,
      config: {
        testTypes: ['unit', 'integration', 'e2e'],
        frameworks: ['jest', 'vitest', 'cypress', 'playwright'],
        includeEdgeCases: true,
        includePerformanceTests: false
      }
    },
    {
      name: 'claude-test-generator',
      description: 'Claude for comprehensive test generation',
      agentType: 'test_generator',
      provider: 'claude',
      model: 'claude-3.5-haiku',
      temperature: 0.3,
      maxTokens: 2048,
      timeout: 30000,
      retries: 2,
      isDefault: false,
      config: {
        testTypes: ['unit', 'integration'],
        includeDocumentation: true,
        includeEdgeCases: true
      }
    },

    // Security Scanner Agents
    {
      name: 'gemini-security-scanner',
      description: 'Gemini 2.5 Pro for security vulnerability detection',
      agentType: 'security_scanner',
      provider: 'gemini',
      model: 'gemini-2.5-pro',
      temperature: 0.0,
      maxTokens: 8192,
      timeout: 60000,
      retries: 2,
      isDefault: true,
      config: {
        scanTypes: ['vulnerabilities', 'dependencies', 'secrets', 'permissions'],
        includeOWASP: true,
        includeCWE: true,
        severityLevels: ['critical', 'high', 'medium', 'low']
      }
    },
    {
      name: 'claude-security-scanner',
      description: 'Claude 3.5 Sonnet for security analysis',
      agentType: 'security_scanner',
      provider: 'claude',
      model: 'claude-3.5-haiku',
      temperature: 0.0,
      maxTokens: 4096,
      timeout: 45000,
      retries: 2,
      isDefault: false,
      config: {
        scanTypes: ['vulnerabilities', 'secrets', 'permissions'],
        includeCompliance: true,
        frameworks: ['GDPR', 'SOC2', 'PCI']
      }
    },

    // Report Generator Agents
    {
      name: 'claude-report-generator',
      description: 'Claude 3.5 Sonnet for comprehensive report generation',
      agentType: 'report_generator',
      provider: 'claude',
      model: 'claude-3.5-haiku',
      temperature: 0.4,
      maxTokens: 8192,
      timeout: 90000,
      retries: 2,
      isDefault: true,
      config: {
        reportTypes: ['executive', 'technical', 'developer'],
        includeMetrics: true,
        includeCharts: false, // Will be generated separately
        includeRecommendations: true,
        formats: ['markdown', 'json']
      }
    },
    {
      name: 'openrouter-report-generator',
      description: 'OpenRouter with Claude for flexible report generation',
      agentType: 'report_generator',
      provider: 'openrouter',
      model: 'anthropic/claude-3.5-haiku',
      temperature: 0.4,
      maxTokens: 8192,
      timeout: 90000,
      retries: 2,
      isDefault: false,
      config: {
        reportTypes: ['executive', 'technical'],
        includeMetrics: true,
        includeRecommendations: true,
        useFallback: true
      }
    },

    // Coordinator Agent
    {
      name: 'claude-coordinator',
      description: 'Claude 3.5 Sonnet for agent coordination and orchestration',
      agentType: 'coordinator',
      provider: 'claude',
      model: 'claude-3.5-haiku',
      temperature: 0.2,
      maxTokens: 4096,
      timeout: 30000,
      retries: 3,
      isDefault: true,
      config: {
        maxConcurrentTasks: 5,
        taskPrioritization: true,
        dependencyResolution: true,
        errorRecovery: true,
        loadBalancing: true
      }
    },

    // Fast Analysis Agents (using Groq)
    {
      name: 'groq-fast-analyzer',
      description: 'Groq Llama 3 70B for rapid code analysis',
      agentType: 'code_analyzer',
      provider: 'groq',
      model: 'llama3-70b-8192',
      temperature: 0.1,
      maxTokens: 4096,
      timeout: 15000,
      retries: 2,
      isDefault: false,
      config: {
        analysisDepth: 'quick',
        focusAreas: ['syntax', 'basic_quality', 'obvious_issues'],
        optimizeForSpeed: true
      }
    }
  ]

  for (const config of agentConfigurations) {
    await prisma.agentConfiguration.upsert({
      where: { name: config.name },
      update: config,
      create: config
    })
  }

  console.log(`✅ Created ${agentConfigurations.length} agent configurations`)

  // Seed some sample system metrics for demo
  console.log('📊 Seeding sample system metrics...')
  
  const now = new Date()
  const sampleMetrics = [
    {
      metricType: 'performance',
      name: 'agent_orchestrator_latency',
      value: 245.5,
      unit: 'ms',
      category: 'latency',
      source: 'orchestrator'
    },
    {
      metricType: 'usage',
      name: 'active_analysis_sessions',
      value: 0,
      unit: 'count',
      category: 'sessions',
      source: 'system'
    },
    {
      metricType: 'health',
      name: 'database_connection_pool',
      value: 1.0,
      unit: 'ratio',
      category: 'database',
      source: 'prisma'
    },
    {
      metricType: 'performance',
      name: 'average_task_completion_time',
      value: 15.3,
      unit: 'seconds',
      category: 'task_performance',
      source: 'agent_system'
    }
  ]

  for (const metric of sampleMetrics) {
    await prisma.systemMetrics.create({
      data: {
        ...metric,
        timestamp: now
      }
    })
  }

  console.log(`✅ Created ${sampleMetrics.length} sample metrics`)

  console.log('🎉 Database seeding completed successfully!')
  console.log('\nSeeded data:')
  console.log(`  • ${agentConfigurations.length} agent configurations`)
  console.log(`  • ${sampleMetrics.length} system metrics`)
  console.log('\nNext steps:')
  console.log('  1. Set up your database environment variables')
  console.log('  2. Run: npm run db:push (to push schema to database)')
  console.log('  3. Add your AI provider API keys to .env.local')
  console.log('  4. Start the development server: npm run dev')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Error during seeding:', e)
    await prisma.$disconnect()
    process.exit(1)
  })
