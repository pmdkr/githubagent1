'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-[var(--background-color)] text-[var(--text-primary)] flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-color)] mx-auto mb-4"></div>
        <h1 className="text-2xl font-bold mb-2 text-[var(--primary-color)]">
          GitHub AI Agent
        </h1>
        <p className="text-[var(--text-secondary)]">
          Redirecting to the right place...
        </p>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    // Wait for session status to be determined
    if (status === 'loading') return;

    // Prevent multiple redirects
    if (isRedirecting) return;
    
    setIsRedirecting(true);

    if (session) {
      // User is authenticated, redirect to repositories
      router.replace('/repositories');
    } else {
      // User is not authenticated, redirect to login
      router.replace('/login');
    }
  }, [session, status, router, isRedirecting]);

  // Show loading spinner while determining auth status or redirecting
  return <LoadingSpinner />;
}
