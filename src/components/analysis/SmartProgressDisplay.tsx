'use client';

import React, { useState, useEffect } from 'react';

interface ProgressStep {
  id: string;
  name: string;
  description: string;
  icon: string;
  estimatedDuration: number; // in seconds
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number; // 0-100
  result?: any;
}

interface SmartProgressDisplayProps {
  analysisType: 'code_quality' | 'security' | 'performance' | 'comprehensive';
  streamData?: {
    status: string;
    progress: number;
    currentStep?: any;
    stepProgress?: any;
    debug?: any;
  };
  session?: {
    id: string;
    status: string;
    progress: number;
    tasks: any[];
  } | null;
}

export function SmartProgressDisplay({
  analysisType,
  streamData,
  session
}: SmartProgressDisplayProps) {
  const [steps, setSteps] = useState<ProgressStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [overallProgress, setOverallProgress] = useState(0);
  const [estimatedTimeRemaining, setEstimatedTimeRemaining] = useState(0);
  const [startTime] = useState(Date.now());

  // Define steps based on analysis type
  const getAnalysisSteps = (type: string): ProgressStep[] => {
    const baseSteps = [
      {
        id: 'repo-structure-analysis',
        name: 'Repository Analysis',
        description: 'Analyzing repository structure and context',
        icon: '📁',
        estimatedDuration: 15,
        status: 'pending' as const,
        progress: 0
      }
    ];

    switch (type) {
      case 'code_quality':
        return [
          ...baseSteps,
          {
            id: 'code-quality-analysis',
            name: 'Code Quality Analysis',
            description: 'Deep analysis of code patterns, structure, and best practices',
            icon: '📊',
            estimatedDuration: 45,
            status: 'pending' as const,
            progress: 0
          },
          {
            id: 'final-report-generation',
            name: 'Report Generation',
            description: 'Generating comprehensive analysis report',
            icon: '📋',
            estimatedDuration: 10,
            status: 'pending' as const,
            progress: 0
          }
        ];

      case 'security':
        return [
          ...baseSteps,
          {
            id: 'security-vulnerability-scan',
            name: 'Security Scan',
            description: 'Scanning for vulnerabilities and security issues',
            icon: '🛡️',
            estimatedDuration: 50,
            status: 'pending' as const,
            progress: 0
          },
          {
            id: 'final-report-generation',
            name: 'Security Report',
            description: 'Generating security analysis report',
            icon: '📋',
            estimatedDuration: 10,
            status: 'pending' as const,
            progress: 0
          }
        ];

      case 'performance':
        return [
          ...baseSteps,
          {
            id: 'performance-analysis',
            name: 'Performance Analysis',
            description: 'Identifying bottlenecks and optimization opportunities',
            icon: '⚡',
            estimatedDuration: 40,
            status: 'pending' as const,
            progress: 0
          },
          {
            id: 'final-report-generation',
            name: 'Performance Report',
            description: 'Generating performance analysis report',
            icon: '📋',
            estimatedDuration: 10,
            status: 'pending' as const,
            progress: 0
          }
        ];

      case 'comprehensive':
        return [
          ...baseSteps,
          {
            id: 'code-quality-analysis',
            name: 'Code Quality Analysis',
            description: 'Analyzing code structure and patterns',
            icon: '📊',
            estimatedDuration: 30,
            status: 'pending' as const,
            progress: 0
          },
          {
            id: 'security-vulnerability-scan',
            name: 'Security Analysis',
            description: 'Scanning for security vulnerabilities',
            icon: '🛡️',
            estimatedDuration: 35,
            status: 'pending' as const,
            progress: 0
          },
          {
            id: 'performance-analysis',
            name: 'Performance Analysis',
            description: 'Identifying performance bottlenecks',
            icon: '⚡',
            estimatedDuration: 30,
            status: 'pending' as const,
            progress: 0
          },
          {
            id: 'test-generation',
            name: 'Test Generation',
            description: 'Generating intelligent test cases',
            icon: '🧪',
            estimatedDuration: 25,
            status: 'pending' as const,
            progress: 0
          },
          {
            id: 'final-report-generation',
            name: 'Final Report',
            description: 'Generating comprehensive report',
            icon: '📋',
            estimatedDuration: 15,
            status: 'pending' as const,
            progress: 0
          }
        ];

      default:
        return baseSteps;
    }
  };

  // Initialize steps based on analysis type
  useEffect(() => {
    const initialSteps = getAnalysisSteps(analysisType);
    setSteps(initialSteps);
  }, [analysisType]);

  // Update progress based on stream data
  useEffect(() => {
    if (!streamData || !steps.length) return;

    const { status, progress, currentStep, stepProgress } = streamData;

    // Update overall progress
    setOverallProgress(progress || 0);

    // Find current step and update progress
    if (currentStep?.name || currentStep?.id) {
      const stepId = currentStep.id || currentStep.name;
      const stepIndex = steps.findIndex(step => 
        step.id === stepId || 
        step.name.toLowerCase().includes(stepId.toLowerCase()) ||
        stepId.toLowerCase().includes(step.id.replace(/-/g, ''))
      );

      if (stepIndex !== -1) {
        setCurrentStepIndex(stepIndex);
        
        // Update step statuses
        setSteps(prevSteps => prevSteps.map((step, index) => {
          if (index < stepIndex) {
            return { ...step, status: 'completed', progress: 100 };
          } else if (index === stepIndex) {
            return { 
              ...step, 
              status: status === 'completed' ? 'completed' : 'running',
              progress: stepProgress?.progress || progress || 0 
            };
          } else {
            return { ...step, status: 'pending', progress: 0 };
          }
        }));
      }
    }

    // Calculate estimated time remaining
    const elapsedTime = (Date.now() - startTime) / 1000;
    const progressRatio = progress / 100;
    if (progressRatio > 0) {
      const totalEstimatedTime = elapsedTime / progressRatio;
      const remaining = Math.max(0, totalEstimatedTime - elapsedTime);
      setEstimatedTimeRemaining(remaining);
    }
  }, [streamData, steps, startTime]);

  // Format time display
  const formatTime = (seconds: number): string => {
    if (seconds < 60) return `${Math.round(seconds)}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes}m ${remainingSeconds}s`;
  };

  // Get analysis type info
  const getAnalysisTypeInfo = () => {
    switch (analysisType) {
      case 'code_quality':
        return { name: 'Code Quality Analysis', color: 'text-blue-400', bgColor: 'bg-blue-900/20' };
      case 'security':
        return { name: 'Security Analysis', color: 'text-green-400', bgColor: 'bg-green-900/20' };
      case 'performance':
        return { name: 'Performance Analysis', color: 'text-yellow-400', bgColor: 'bg-yellow-900/20' };
      case 'comprehensive':
        return { name: 'Comprehensive Analysis', color: 'text-purple-400', bgColor: 'bg-purple-900/20' };
      default:
        return { name: 'AI Analysis', color: 'text-blue-400', bgColor: 'bg-blue-900/20' };
    }
  };

  const analysisInfo = getAnalysisTypeInfo();

  return (
    <div className="bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className={`text-lg font-semibold ${analysisInfo.color}`}>
            {analysisInfo.name}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            AI-powered analysis in progress
          </p>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold ${analysisInfo.color}`}>
            {overallProgress}%
          </div>
          {estimatedTimeRemaining > 0 && (
            <div className="text-xs text-[var(--text-secondary)]">
              ~{formatTime(estimatedTimeRemaining)} remaining
            </div>
          )}
        </div>
      </div>

      {/* Overall Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-[var(--text-primary)]">Overall Progress</span>
          <span className="text-sm text-[var(--text-secondary)]">
            {currentStepIndex + 1} of {steps.length} steps
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div 
            className={`h-3 rounded-full transition-all duration-500 ${analysisInfo.bgColor.replace('/20', '')} ${analysisInfo.color.replace('text-', 'bg-').replace('-400', '-500')}`}
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>

      {/* Step Progress */}
      <div className="space-y-4">
        <h4 className="font-medium text-[var(--text-primary)] mb-3">Analysis Steps</h4>
        {steps.map((step, index) => (
          <div 
            key={step.id}
            className={`flex items-center space-x-4 p-3 rounded-lg transition-all ${
              step.status === 'running' ? `${analysisInfo.bgColor} border border-[var(--accent-blue)]` :
              step.status === 'completed' ? 'bg-green-900/20' :
              'bg-gray-800/30'
            }`}
          >
            {/* Step Icon and Status */}
            <div className="flex-shrink-0">
              {step.status === 'completed' ? (
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
              ) : step.status === 'running' ? (
                <div className={`w-8 h-8 ${analysisInfo.bgColor} border-2 border-[var(--accent-blue)] rounded-full flex items-center justify-center animate-pulse`}>
                  <span className="text-sm">{step.icon}</span>
                </div>
              ) : step.status === 'failed' ? (
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✗</span>
                </div>
              ) : (
                <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                  <span className="text-sm opacity-50">{step.icon}</span>
                </div>
              )}
            </div>

            {/* Step Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h5 className={`font-medium ${
                  step.status === 'running' ? analysisInfo.color :
                  step.status === 'completed' ? 'text-green-400' :
                  step.status === 'failed' ? 'text-red-400' :
                  'text-[var(--text-secondary)]'
                }`}>
                  {step.name}
                </h5>
                {step.status === 'running' && (
                  <span className="text-sm text-[var(--text-secondary)]">
                    {step.progress}%
                  </span>
                )}
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                {step.description}
              </p>
              
              {/* Individual Step Progress Bar */}
              {step.status === 'running' && (
                <div className="w-full bg-gray-700 rounded-full h-1 mt-2">
                  <div 
                    className={`h-1 rounded-full transition-all duration-300 ${analysisInfo.color.replace('text-', 'bg-').replace('-400', '-500')}`}
                    style={{ width: `${step.progress}%` }}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Status Message */}
      {streamData?.status && (
        <div className="mt-6 p-3 bg-gray-800/30 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-[var(--text-primary)]">
              {streamData.status === 'running' ? 'Analysis in progress...' :
               streamData.status === 'completed' ? 'Analysis completed!' :
               streamData.status === 'failed' ? 'Analysis failed' :
               'Preparing analysis...'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}