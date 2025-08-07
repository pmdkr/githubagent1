'use client';

import React, { useState, useRef, useEffect } from 'react';
import { GitHubRepository } from '@/types/auth';
import { SmartAnalysisConfig } from '@/lib/smartConfig';
import { useDebounce, useOptimizedEventHandler } from '@/hooks/usePerformanceOptimizations';

interface ConversationalQuery {
  id: string;
  query: string;
  intent: 'security' | 'performance' | 'quality' | 'testing' | 'general';
  timestamp: Date;
  response?: string;
  isProcessing?: boolean;
}

interface ConversationalInterfaceProps {
  repository: GitHubRepository;
  smartConfig?: SmartAnalysisConfig | null;
  onQuerySubmit: (query: string, intent: string) => Promise<void>;
  className?: string;
}

export function ConversationalInterface({
  repository,
  smartConfig,
  onQuerySubmit,
  className = ''
}: ConversationalInterfaceProps) {
  const [input, setInput] = useState('');
  const [queries, setQueries] = useState<ConversationalQuery[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  // Performance optimization: debounce input for intent detection
  const debouncedInput = useDebounce(input, 300);

  // Smart suggestions based on repository context
  const getSmartSuggestions = (): Array<{ text: string; intent: string; icon: string }> => {
    const suggestions = [
      { text: 'Find security vulnerabilities in my code', intent: 'security', icon: '🔒' },
      { text: 'Show me code quality issues', intent: 'quality', icon: '✨' },
      { text: 'Check for performance bottlenecks', intent: 'performance', icon: '⚡' },
      { text: 'Review my test coverage', intent: 'testing', icon: '🧪' }
    ];

    // Context-aware suggestions based on smart config
    if (smartConfig) {
      const contextualSuggestions = [];
      
      if (smartConfig.detectedLanguage === 'JavaScript' || smartConfig.detectedLanguage === 'TypeScript') {
        contextualSuggestions.push(
          { text: 'Analyze my React components for best practices', intent: 'quality', icon: '⚛️' },
          { text: 'Check for npm dependency vulnerabilities', intent: 'security', icon: '📦' }
        );
      }
      
      if (smartConfig.detectedProjectType === 'frontend' || smartConfig.detectedProjectType === 'fullstack') {
        contextualSuggestions.push(
          { text: 'Review web security headers and configurations', intent: 'security', icon: '🌐' },
          { text: 'Optimize bundle size and loading performance', intent: 'performance', icon: '📊' }
        );
      }
      
      if (smartConfig.suggestedFocus.includes('security')) {
        contextualSuggestions.unshift(
          { text: 'Deep dive into authentication security', intent: 'security', icon: '🔐' }
        );
      }

      return [...contextualSuggestions.slice(0, 2), ...suggestions.slice(0, 2)];
    }

    return suggestions;
  };

  // Detect query intent from natural language
  const detectIntent = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('security') || lowerQuery.includes('vulnerabilit') || 
        lowerQuery.includes('exploit') || lowerQuery.includes('authentication')) {
      return 'security';
    }
    if (lowerQuery.includes('performance') || lowerQuery.includes('speed') || 
        lowerQuery.includes('optimize') || lowerQuery.includes('slow')) {
      return 'performance';
    }
    if (lowerQuery.includes('test') || lowerQuery.includes('coverage') || 
        lowerQuery.includes('unit') || lowerQuery.includes('integration')) {
      return 'testing';
    }
    if (lowerQuery.includes('quality') || lowerQuery.includes('refactor') || 
        lowerQuery.includes('clean') || lowerQuery.includes('maintainab')) {
      return 'quality';
    }
    
    return 'general';
  };

  // Optimized submit handler with debouncing to prevent spam
  const handleSubmit = useOptimizedEventHandler(
    async (queryText: string, detectedIntent?: string) => {
      if (!queryText.trim() || isProcessing) return;

      const intent = detectedIntent || detectIntent(queryText);
      const newQuery: ConversationalQuery = {
        id: Date.now().toString(),
        query: queryText.trim(),
        intent: intent as any,
        timestamp: new Date(),
        isProcessing: true
      };

      setQueries(prev => [...prev, newQuery]);
      setInput('');
      setIsProcessing(true);
      setShowSuggestions(false);

      try {
        await onQuerySubmit(queryText.trim(), intent);
        
        // Simulate processing response (in real implementation, this would come from the analysis)
        setTimeout(() => {
          setQueries(prev => prev.map(q => 
            q.id === newQuery.id 
              ? { ...q, isProcessing: false, response: 'Analysis complete. Check the detailed results above.' }
              : q
          ));
          setIsProcessing(false);
        }, 2000);
      } catch (error) {
        setQueries(prev => prev.map(q => 
          q.id === newQuery.id 
            ? { ...q, isProcessing: false, response: 'Sorry, there was an error processing your request.' }
            : q
        ));
        setIsProcessing(false);
      }
    },
    [isProcessing, onQuerySubmit],
    { debounce: 500 } // Prevent spam submissions
  );

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(input);
    }
  };

  const handleSuggestionClick = (suggestion: { text: string; intent: string }) => {
    handleSubmit(suggestion.text, suggestion.intent);
  };

  useEffect(() => {
    // Focus input when component mounts
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <div className={`bg-[var(--card-background-color)] rounded-lg border border-[var(--border-color)] ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-[var(--border-color)]">
        <div className="flex items-center space-x-2">
          <span className="text-xl">💬</span>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            Ask about your code
          </h3>
        </div>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Use natural language to analyze specific aspects of {repository.name}
        </p>
      </div>

      {/* Query History */}
      {queries.length > 0 && (
        <div className="p-4 border-b border-[var(--border-color)] max-h-40 overflow-y-auto">
          <div className="space-y-3">
            {queries.slice(-3).map((query) => (
              <div key={query.id} className="space-y-2">
                <div className="flex items-start space-x-2">
                  <span className="text-blue-400 mt-1">👤</span>
                  <div className="flex-1">
                    <p className="text-sm text-[var(--text-primary)]">{query.query}</p>
                    <span className="text-xs text-[var(--text-secondary)]">
                      {query.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                </div>
                {query.isProcessing ? (
                  <div className="flex items-center space-x-2 ml-6">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-150"></div>
                    <span className="text-sm text-blue-400">AI analyzing...</span>
                  </div>
                ) : query.response && (
                  <div className="flex items-start space-x-2 ml-6">
                    <span className="text-green-400 mt-1">🤖</span>
                    <p className="text-sm text-[var(--text-primary)]">{query.response}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Smart Suggestions */}
      {showSuggestions && (
        <div className="p-4 border-b border-[var(--border-color)]">
          <p className="text-xs text-[var(--text-secondary)] mb-2">Quick suggestions:</p>
          <div className="grid grid-cols-1 gap-2">
            {getSmartSuggestions().slice(0, 4).map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                disabled={isProcessing}
                className="text-left p-2 text-sm bg-gray-800/50 hover:bg-gray-700/50 disabled:bg-gray-800/30 disabled:cursor-not-allowed rounded border border-gray-600/50 transition-colors"
              >
                <span className="mr-2">{suggestion.icon}</span>
                <span className="text-[var(--text-primary)]">{suggestion.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isProcessing}
              placeholder={`Ask about ${repository.name}... (e.g., "Find security issues in authentication")`}
              className="w-full bg-[var(--background-color)] border border-[var(--border-color)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            />
            {debouncedInput && (
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                <span className="text-xs text-[var(--text-secondary)]">
                  Intent: {detectIntent(debouncedInput)}
                </span>
              </div>
            )}
          </div>
          <button
            onClick={() => handleSubmit(input)}
            disabled={!input.trim() || isProcessing}
            className="bg-[var(--accent-blue)] hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {isProcessing ? '⏳' : '🔍'}
          </button>
        </div>
        
        <div className="mt-2 flex items-center justify-between text-xs text-[var(--text-secondary)]">
          <span>Press Enter to send • Shift+Enter for new line</span>
          {smartConfig && (
            <span>Context: {smartConfig.detectedLanguage} {smartConfig.detectedProjectType}</span>
          )}
        </div>
      </div>
    </div>
  );
}