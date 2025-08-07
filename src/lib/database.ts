import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  errorFormat: 'pretty',
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

// Utility functions for common database operations
export class DatabaseUtils {
  /**
   * Get user by email with related data
   */
  static async getUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: {
        accounts: true,
        analysisProjects: {
          take: 5,
          orderBy: { updatedAt: 'desc' }
        },
        providerUsageStats: {
          where: {
            date: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
            }
          }
        }
      }
    })
  }

  /**
   * Create or update user from GitHub OAuth
   */
  static async upsertUserFromGitHub(userData: {
    githubId: number
    githubLogin: string
    email: string
    name: string
    image?: string
  }) {
    return prisma.user.upsert({
      where: { githubId: userData.githubId },
      update: {
        githubLogin: userData.githubLogin,
        name: userData.name,
        image: userData.image,
        lastActiveAt: new Date()
      },
      create: {
        githubId: userData.githubId,
        githubLogin: userData.githubLogin,
        email: userData.email,
        name: userData.name,
        image: userData.image,
        lastActiveAt: new Date()
      }
    })
  }

  /**
   * Get or create analysis project
   */
  static async getOrCreateProject(
    userId: string,
    githubOwner: string,
    githubRepo: string,
    projectData?: {
      name?: string
      description?: string
      language?: string
      framework?: string
    }
  ) {
    return prisma.analysisProject.upsert({
      where: {
        userId_githubOwner_githubRepo: {
          userId,
          githubOwner,
          githubRepo
        }
      },
      update: {
        lastAnalyzedAt: new Date(),
        ...projectData
      },
      create: {
        userId,
        githubOwner,
        githubRepo,
        githubUrl: `https://github.com/${githubOwner}/${githubRepo}`,
        name: projectData?.name || `${githubOwner}/${githubRepo}`,
        description: projectData?.description,
        language: projectData?.language,
        framework: projectData?.framework,
        lastAnalyzedAt: new Date()
      }
    })
  }

  /**
   * Create analysis session with initial setup
   */
  static async createAnalysisSession(
    userId: string,
    projectId: string,
    config: {
      analysisType?: string
      analysisDepth?: string
      name?: string
      description?: string
      config?: any
    }
  ) {
    return prisma.analysisSession.create({
      data: {
        userId,
        projectId,
        name: config.name,
        description: config.description,
        analysisType: config.analysisType || 'comprehensive',
        analysisDepth: config.analysisDepth || 'thorough',
        config: config.config || {},
        status: 'initializing'
      },
      include: {
        project: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    })
  }

  /**
   * Update session progress and status
   */
  static async updateSessionProgress(
    sessionId: string,
    updates: {
      status?: string
      progress?: number
      totalTasks?: number
      completedTasks?: number
      failedTasks?: number
      endTime?: Date
    }
  ) {
    return prisma.analysisSession.update({
      where: { id: sessionId },
      data: updates
    })
  }

  /**
   * Record provider usage for analytics
   */
  static async recordProviderUsage(
    userId: string,
    provider: string,
    model: string,
    metrics: {
      requestCount?: number
      successCount?: number
      errorCount?: number
      totalTokens?: number
      promptTokens?: number
      completionTokens?: number
      totalCost?: number
      latency?: number
    }
  ) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return prisma.providerUsageStats.upsert({
      where: {
        userId_provider_model_date_period: {
          userId,
          provider,
          model,
          date: today,
          period: 'daily'
        }
      },
      update: {
        requestCount: { increment: metrics.requestCount || 0 },
        successCount: { increment: metrics.successCount || 0 },
        errorCount: { increment: metrics.errorCount || 0 },
        totalTokens: { increment: metrics.totalTokens || 0 },
        promptTokens: { increment: metrics.promptTokens || 0 },
        completionTokens: { increment: metrics.completionTokens || 0 },
        totalCost: { increment: metrics.totalCost || 0 },
        avgLatency: metrics.latency ? 
          { set: metrics.latency } : undefined, // Simplified - would need proper averaging
      },
      create: {
        userId,
        provider,
        model,
        date: today,
        period: 'daily',
        requestCount: metrics.requestCount || 0,
        successCount: metrics.successCount || 0,
        errorCount: metrics.errorCount || 0,
        totalTokens: metrics.totalTokens || 0,
        promptTokens: metrics.promptTokens || 0,
        completionTokens: metrics.completionTokens || 0,
        totalCost: metrics.totalCost || 0,
        avgLatency: metrics.latency || 0,
        minLatency: metrics.latency || 0,
        maxLatency: metrics.latency || 0
      }
    })
  }

  /**
   * Get user's usage statistics
   */
  static async getUserUsageStats(userId: string, days: number = 30) {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000)
    
    return prisma.providerUsageStats.findMany({
      where: {
        userId,
        date: { gte: since }
      },
      orderBy: { date: 'desc' }
    })
  }

  /**
   * Log system errors
   */
  static async logError(
    error: Error,
    context: {
      source?: string
      userId?: string
      sessionId?: string
      taskId?: string
      requestId?: string
      metadata?: any
    }
  ) {
    return prisma.errorLog.create({
      data: {
        errorType: error.constructor.name,
        message: error.message,
        stack: error.stack,
        source: context.source,
        userId: context.userId,
        sessionId: context.sessionId,
        taskId: context.taskId,
        requestId: context.requestId,
        metadata: context.metadata || {}
      }
    })
  }

  /**
   * Record system metrics
   */
  static async recordMetric(
    metricType: string,
    name: string,
    value: number,
    options?: {
      unit?: string
      category?: string
      source?: string
      metadata?: any
    }
  ) {
    return prisma.systemMetrics.create({
      data: {
        metricType,
        name,
        value,
        unit: options?.unit,
        category: options?.category,
        source: options?.source,
        metadata: options?.metadata || {}
      }
    })
  }

  /**
   * Get agent configurations
   */
  static async getAgentConfigurations(agentType?: string) {
    return prisma.agentConfiguration.findMany({
      where: {
        isActive: true,
        ...(agentType && { agentType })
      },
      orderBy: [
        { isDefault: 'desc' },
        { createdAt: 'asc' }
      ]
    })
  }

  /**
   * Health check - verify database connectivity
   */
  static async healthCheck(): Promise<boolean> {
    try {
      await prisma.$queryRaw`SELECT 1`
      return true
    } catch (error) {
      console.error('Database health check failed:', error)
      return false
    }
  }
}

// Export commonly used Prisma models for type safety
export type {
  User,
  AnalysisProject,
  AnalysisSession,
  AgentTask,
  AnalysisResult,
  ProviderUsageStats,
  SystemMetrics,
  ErrorLog,
  AgentConfiguration
} from '@prisma/client'
