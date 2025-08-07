'use client';

import { useState, useEffect, Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import { GitHubIcon } from '@/components/ui/icons';

function LoginContent() {
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const signout = searchParams?.get('signout');

  useEffect(() => {
    if (signout === 'true') {
      // Force a client-side sign out to clear any lingering session state
      signIn('github').catch(() => {
        // Handle sign-in errors silently
      });
    }
  }, [signout]);

  const handleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn('github', { 
        callbackUrl: '/repositories',
        redirect: true 
      });
    } catch (error) {
      console.error('Sign in error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[var(--secondary-color)] text-[var(--text-primary)]">
      <div className="relative flex size-full min-h-screen flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="flex flex-1 items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
            <div className="layout-content-container flex sm-w-full max-w-md flex-col items-center space-y-8 rounded-xl bg-[var(--accent-color)] p-8 shadow-2xl">
              <div className="text-center">
                <GitHubIcon 
                  className="mx-auto h-12 w-auto text-[var(--primary-color)]" 
                  size={48}
                />
                <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  GitHub AI Agent
                </h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  AI-powered code analysis, security scanning, and test generation for your repositories.
                </p>
              </div>
              
              <button 
                onClick={handleSignIn}
                disabled={isLoading}
                className="group relative flex w-full items-center justify-center rounded-md border border-transparent bg-[var(--primary-color)] px-4 py-3 text-base font-semibold text-white hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2 focus:ring-offset-[var(--accent-color)] transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <GitHubIcon className="mr-3" size={24} />
                {isLoading ? 'Signing in...' : 'Sign in with Github'}
              </button>
              
              <p className="text-xs text-[var(--text-secondary)] text-center">
                By continuing, you agree to our{' '}
                <a className="font-medium text-[var(--primary-color)] hover:text-opacity-80" href="#">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a className="font-medium text-[var(--primary-color)] hover:text-opacity-80" href="#">
                  Privacy Policy
                </a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="bg-[var(--secondary-color)] text-[var(--text-primary)] min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--primary-color)]"></div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
} 