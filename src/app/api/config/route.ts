import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Return available configuration that should be auto-populated
    // CRITICAL FIX: Return 'providers' structure expected by AnalysisConfigurationPanel
    // ENHANCEMENT: Include available models for each provider
    const providers = {
      // Only return that OpenAI is available, not the actual key for security
      openai: {
        available: !!process.env.OPENAI_API_KEY,
        defaultModel: 'gpt-4.1-mini', // Set as default per requirement for better performance
        models: ['gpt-4.1-mini', 'gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'o1-preview', 'o1-mini'], // Latest 2025 models with 4.1-mini first
        description: 'Most reliable for code analysis with excellent reasoning. GPT-4.1-mini provides optimized performance for development tasks.',
        icon: '🤖'
      },
      anthropic: {
        available: !!process.env.ANTHROPIC_API_KEY,
        defaultModel: 'claude-3-5-sonnet-20241022', // Updated to Sonnet as default for better performance
        models: ['claude-3-5-sonnet-20241022', 'claude-3-5-haiku-20241022', 'claude-3-opus-20240229'], // Reordered by performance
        description: 'Excellent for security analysis and detailed code explanations. Sonnet 3.5 offers the best reasoning capabilities.',
        icon: '🧠'
      },
      google: {
        available: !!process.env.GOOGLE_API_KEY,
        defaultModel: 'gemini-1.5-pro', // Updated to Pro as default for better analysis
        models: ['gemini-1.5-pro', 'gemini-1.5-flash', 'gemini-2.0-flash-exp'], // Added latest experimental model
        description: 'Fast processing with excellent code understanding. Gemini 1.5 Pro offers comprehensive analysis capabilities.',
        icon: '🔷'
      },
      groq: {
        available: !!process.env.GROQ_API_KEY,
        defaultModel: 'llama-3.3-70b-versatile', // Updated to latest Llama version
        models: ['llama-3.3-70b-versatile', 'llama-3.1-70b-versatile', 'llama-3.1-8b-instant', 'mixtral-8x7b-32768'],
        description: 'Ultra-fast inference for quick analysis. Llama 3.3 offers improved reasoning and code understanding.',
        icon: '⚡'
      },
      openrouter: {
        available: !!process.env.OPENROUTER_API_KEY,
        defaultModel: 'anthropic/claude-3.5-sonnet:beta',
        models: [
          'anthropic/claude-3.5-sonnet:beta',
          'openai/gpt-4o',
          'google/gemini-pro-1.5',
          'meta-llama/llama-3.1-405b-instruct',
          'qwen/qwen-2.5-72b-instruct'
        ],
        description: 'Access to multiple premium models through OpenRouter. Best for diverse analysis approaches.',
        icon: '🌐'
      },
    };

    return NextResponse.json({ providers });
  } catch (error) {
    console.error('Config API error:', error);
    return NextResponse.json(
      { error: 'Failed to get configuration' },
      { status: 500 }
    );
  }
}