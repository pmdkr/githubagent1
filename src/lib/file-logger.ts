import { promises as fs } from 'fs';
import * as path from 'path';
import { LogEntry, LogLevel, LogCategory } from './logger';

export interface FileLoggerConfig {
  logDirectory: string;
  maxFileSize: number; // in bytes
  maxFiles: number;
  enableRotation: boolean;
  enableCompression: boolean;
  filePrefix: string;
}

/**
 * File-based logger for persistent logging with rotation and compression
 * Designed to reduce console verbosity while maintaining audit trails
 */
export class FileLogger {
  private config: FileLoggerConfig;
  private currentLogFile: string | null = null;
  private writeQueue: Promise<void> = Promise.resolve();

  constructor(config: Partial<FileLoggerConfig> = {}) {
    this.config = {
      logDirectory: './logs',
      maxFileSize: 10 * 1024 * 1024, // 10MB
      maxFiles: 10,
      enableRotation: true,
      enableCompression: false,
      filePrefix: 'github-ai-agent',
      ...config
    };

    this.initializeLogDirectory();
  }

  /**
   * Initialize log directory if it doesn't exist
   */
  private async initializeLogDirectory(): Promise<void> {
    try {
      await fs.mkdir(this.config.logDirectory, { recursive: true });
    } catch (error) {
      console.error('Failed to create log directory:', error);
    }
  }

  /**
   * Write log entry to file
   */
  async writeLog(entry: LogEntry): Promise<void> {
    // Queue writes to prevent race conditions
    this.writeQueue = this.writeQueue.then(async () => {
      try {
        await this.ensureLogFile();
        if (this.currentLogFile) {
          const logLine = this.formatLogEntry(entry);
          await fs.appendFile(this.currentLogFile, logLine + '\n');
          
          // Check if rotation is needed
          if (this.config.enableRotation) {
            await this.checkAndRotate();
          }
        }
      } catch (error) {
        console.error('Failed to write log to file:', error);
      }
    });

    return this.writeQueue;
  }

  /**
   * Write logs for a specific session (workflow analysis)
   */
  async writeSessionLogs(sessionId: string, logs: LogEntry[]): Promise<void> {
    const sessionLogFile = path.join(
      this.config.logDirectory,
      `${this.config.filePrefix}-session-${sessionId}-${new Date().toISOString().split('T')[0]}.log`
    );

    try {
      const sessionLogContent = logs.map(log => this.formatLogEntry(log)).join('\n') + '\n';
      await fs.writeFile(sessionLogFile, sessionLogContent);
    } catch (error) {
      console.error(`Failed to write session logs for ${sessionId}:`, error);
    }
  }

  /**
   * Ensure current log file exists and is ready for writing
   */
  private async ensureLogFile(): Promise<void> {
    if (!this.currentLogFile) {
      const timestamp = new Date().toISOString().split('T')[0];
      this.currentLogFile = path.join(
        this.config.logDirectory,
        `${this.config.filePrefix}-${timestamp}.log`
      );
    }

    try {
      await fs.access(this.currentLogFile);
    } catch {
      // File doesn't exist, create header
      const header = `# GitHub AI Agent Log - ${new Date().toISOString()}\n# Format: [TIMESTAMP] [LEVEL] [CATEGORY] MESSAGE {CONTEXT}\n\n`;
      await fs.writeFile(this.currentLogFile, header);
    }
  }

  /**
   * Format log entry for file output
   */
  private formatLogEntry(entry: LogEntry): string {
    const timestamp = entry.timestamp.toISOString();
    const level = LogLevel[entry.level].padEnd(5);
    const category = entry.category.toUpperCase().padEnd(12);
    
    let logLine = `[${timestamp}] [${level}] [${category}] ${entry.message}`;
    
    // Add context if available
    if (entry.context && Object.keys(entry.context).length > 0) {
      logLine += ` ${JSON.stringify(entry.context)}`;
    }
    
    // Add error details if available
    if (entry.error) {
      logLine += ` ERROR: ${entry.error.name}: ${entry.error.message}`;
      if (entry.error.stack) {
        logLine += `\nStack: ${entry.error.stack}`;
      }
    }
    
    // Add performance metrics if available
    if (entry.performance) {
      logLine += ` PERF: ${entry.performance.duration}ms`;
    }

    return logLine;
  }

  /**
   * Check if current log file needs rotation
   */
  private async checkAndRotate(): Promise<void> {
    if (!this.currentLogFile) return;

    try {
      const stats = await fs.stat(this.currentLogFile);
      if (stats.size >= this.config.maxFileSize) {
        await this.rotateLogFile();
      }
    } catch (error) {
      console.error('Failed to check log file size:', error);
    }
  }

  /**
   * Rotate current log file
   */
  private async rotateLogFile(): Promise<void> {
    if (!this.currentLogFile) return;

    try {
      const timestamp = new Date().toISOString().replace(/:/g, '-').split('.')[0];
      const rotatedFile = this.currentLogFile.replace('.log', `-${timestamp}.log`);
      
      await fs.rename(this.currentLogFile, rotatedFile);
      this.currentLogFile = null; // Will be recreated on next write
      
      // Clean up old files
      await this.cleanupOldFiles();
    } catch (error) {
      console.error('Failed to rotate log file:', error);
    }
  }

  /**
   * Clean up old log files based on maxFiles setting
   */
  private async cleanupOldFiles(): Promise<void> {
    try {
      const files = await fs.readdir(this.config.logDirectory);
      const logFiles = files
        .filter(file => file.startsWith(this.config.filePrefix) && file.endsWith('.log'))
        .map(file => ({
          name: file,
          path: path.join(this.config.logDirectory, file)
        }));

      if (logFiles.length > this.config.maxFiles) {
        // Sort by modification time and remove oldest files
        const filesWithStats = await Promise.all(
          logFiles.map(async (file) => {
            const stats = await fs.stat(file.path);
            return { ...file, mtime: stats.mtime };
          })
        );

        filesWithStats
          .sort((a, b) => a.mtime.getTime() - b.mtime.getTime())
          .slice(0, filesWithStats.length - this.config.maxFiles)
          .forEach(async (file) => {
            try {
              await fs.unlink(file.path);
            } catch (error) {
              console.error(`Failed to delete old log file ${file.name}:`, error);
            }
          });
      }
    } catch (error) {
      console.error('Failed to clean up old log files:', error);
    }
  }

  /**
   * Get log files for a specific date range
   */
  async getLogFiles(startDate?: Date, endDate?: Date): Promise<string[]> {
    try {
      const files = await fs.readdir(this.config.logDirectory);
      let logFiles = files.filter(file => 
        file.startsWith(this.config.filePrefix) && file.endsWith('.log')
      );

      if (startDate || endDate) {
        const filesWithStats = await Promise.all(
          logFiles.map(async (file) => {
            const stats = await fs.stat(path.join(this.config.logDirectory, file));
            return { name: file, mtime: stats.mtime };
          })
        );

        logFiles = filesWithStats
          .filter(file => {
            if (startDate && file.mtime < startDate) return false;
            if (endDate && file.mtime > endDate) return false;
            return true;
          })
          .map(file => file.name);
      }

      return logFiles.map(file => path.join(this.config.logDirectory, file));
    } catch (error) {
      console.error('Failed to get log files:', error);
      return [];
    }
  }

  /**
   * Archive logs for a specific session
   */
  async archiveSessionLogs(sessionId: string): Promise<string | null> {
    try {
      const sessionFiles = await this.getLogFiles();
      const sessionLogFiles = sessionFiles.filter(file => file.includes(`session-${sessionId}`));
      
      if (sessionLogFiles.length === 0) {
        return null;
      }

      const archiveDir = path.join(this.config.logDirectory, 'archives');
      await fs.mkdir(archiveDir, { recursive: true });
      
      const archiveFile = path.join(archiveDir, `session-${sessionId}-archive.log`);
      let archiveContent = `# Session Archive: ${sessionId}\n# Generated: ${new Date().toISOString()}\n\n`;
      
      for (const logFile of sessionLogFiles) {
        const content = await fs.readFile(logFile, 'utf8');
        archiveContent += `\n# === ${path.basename(logFile)} ===\n${content}\n`;
      }
      
      await fs.writeFile(archiveFile, archiveContent);
      return archiveFile;
    } catch (error) {
      console.error(`Failed to archive session logs for ${sessionId}:`, error);
      return null;
    }
  }

  /**
   * Get log statistics
   */
  async getLogStats(): Promise<{
    totalFiles: number;
    totalSize: number;
    oldestLog: Date | null;
    newestLog: Date | null;
  }> {
    try {
      const files = await fs.readdir(this.config.logDirectory);
      const logFiles = files.filter(file => 
        file.startsWith(this.config.filePrefix) && file.endsWith('.log')
      );

      let totalSize = 0;
      let oldestLog: Date | null = null;
      let newestLog: Date | null = null;

      for (const file of logFiles) {
        const filePath = path.join(this.config.logDirectory, file);
        const stats = await fs.stat(filePath);
        totalSize += stats.size;

        if (!oldestLog || stats.mtime < oldestLog) {
          oldestLog = stats.mtime;
        }
        if (!newestLog || stats.mtime > newestLog) {
          newestLog = stats.mtime;
        }
      }

      return {
        totalFiles: logFiles.length,
        totalSize,
        oldestLog,
        newestLog
      };
    } catch (error) {
      console.error('Failed to get log stats:', error);
      return {
        totalFiles: 0,
        totalSize: 0,
        oldestLog: null,
        newestLog: null
      };
    }
  }
}

// Create singleton instance for file logging
export const fileLogger = new FileLogger({
  logDirectory: './logs',
  maxFileSize: 5 * 1024 * 1024, // 5MB per file
  maxFiles: 20, // Keep last 20 log files
  enableRotation: true,
  filePrefix: 'github-ai-agent'
});

// Export convenience function for session logging
export const logSessionToFile = async (sessionId: string, logs: LogEntry[]): Promise<void> => {
  await fileLogger.writeSessionLogs(sessionId, logs);
};

export default fileLogger;