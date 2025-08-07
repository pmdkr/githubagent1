'use client'

import React, { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: React.ComponentType<{ error: Error; retry: () => void }>
  onError?: (error: Error, errorInfo: ErrorInfo) => void
}

interface State {
  hasError: boolean
  error: Error | null
}

// Global Error Boundary
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    
    // Optional error logging to external service
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
    }
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Component Stack:', errorInfo.componentStack)
    }
  }

  retry = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      const Fallback = this.props.fallback || DefaultErrorFallback
      return <Fallback error={this.state.error!} retry={this.retry} />
    }

    return this.props.children
  }
}

// Default Error Fallback Component
function DefaultErrorFallback({ error, retry }: { error: Error; retry: () => void }) {
  return (
    <div className="min-h-[400px] flex items-center justify-center">
      <div className="text-center p-8 bg-red-900/20 border border-red-500/30 rounded-lg max-w-md">
        <div className="mb-4">
          <svg 
            className="w-16 h-16 text-red-400 mx-auto" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-red-300 mb-2">
          Something went wrong
        </h3>
        <p className="text-red-400 text-sm mb-4">
          {process.env.NODE_ENV === 'development' 
            ? error.message 
            : 'An unexpected error occurred. Please try again.'
          }
        </p>
        <div className="space-y-3">
          <button
            onClick={retry}
            className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            Try Again
          </button>
          <button
            onClick={() => window.location.reload()}
            className="w-full px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            Refresh Page
          </button>
        </div>
      </div>
    </div>
  )
}

// API Error Boundary for data fetching
export function ApiErrorBoundary({ 
  children, 
  onRetry 
}: { 
  children: ReactNode
  onRetry?: () => void 
}) {
  return (
    <ErrorBoundary
      fallback={({ error, retry }) => (
        <ApiErrorFallback error={error} retry={onRetry || retry} />
      )}
    >
      {children}
    </ErrorBoundary>
  )
}

function ApiErrorFallback({ error, retry }: { error: Error; retry: () => void }) {
  const isNetworkError = error.message.includes('fetch') || error.message.includes('network')
  const isAuthError = error.message.includes('401') || error.message.includes('Unauthorized')
  
  return (
    <div className="p-6 bg-yellow-900/20 border border-yellow-500/30 rounded-lg">
      <div className="flex items-start gap-3">
        <svg 
          className="w-6 h-6 text-yellow-400 mt-0.5 flex-shrink-0" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
          />
        </svg>
        <div className="flex-1">
          <h4 className="font-semibold text-yellow-300 mb-1">
            {isAuthError ? 'Authentication Error' : 
             isNetworkError ? 'Network Error' : 
             'Data Loading Error'}
          </h4>
          <p className="text-yellow-400 text-sm mb-3">
            {isAuthError ? 'Your session may have expired. Please sign in again.' :
             isNetworkError ? 'Unable to connect to the server. Please check your connection.' :
             'Failed to load data. This might be a temporary issue.'}
          </p>
          <div className="flex gap-2">
            <button
              onClick={retry}
              className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 text-white text-sm rounded transition-colors"
            >
              Retry
            </button>
            {isAuthError && (
              <button
                onClick={() => window.location.href = '/login'}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Repository-specific Error Boundary
export function RepositoryErrorBoundary({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary
      fallback={({ error, retry }) => (
        <RepositoryErrorFallback error={error} retry={retry} />
      )}
    >
      {children}
    </ErrorBoundary>
  )
}

function RepositoryErrorFallback({ retry }: { error: Error; retry: () => void }) {
  return (
    <div className="p-8 text-center bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)]">
      <div className="mb-4">
        <svg 
          className="w-12 h-12 text-gray-400 mx-auto" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
          />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
        Unable to load repository
      </h3>
      <p className="text-[var(--text-secondary)] text-sm mb-4">
        There was an error loading the repository data. This could be due to network issues or the repository being private.
      </p>
      <div className="flex justify-center gap-3">
        <button
          onClick={retry}
          className="btn-primary px-4 py-2"
        >
          Try Again
        </button>
        <button
          onClick={() => window.history.back()}
          className="btn-secondary px-4 py-2"
        >
          Go Back
        </button>
      </div>
    </div>
  )
} 