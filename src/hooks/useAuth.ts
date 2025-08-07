'use client';

import { useSession, signIn, signOut } from 'next-auth/react'
import { GitHubAPI, createGitHubAPI } from '@/lib/github'
import { useMemo } from 'react'

export function useAuth() {
  const { data: session, status } = useSession()

  const gitHubAPI = useMemo(() => {
    if (session?.accessToken) {
      return createGitHubAPI(session.accessToken)
    }
    return null
  }, [session?.accessToken])

  const handleSignOut = async () => {
    try {
      // First: Clear server-side session
      await fetch('/api/auth/server-signout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      // Second: Client-side signOut to update session state
      await signOut({ 
        callbackUrl: '/login',
        redirect: true 
      })
    } catch (error) {
      console.error('Sign out error:', error)
      // Fallback to just client-side signOut
      await signOut({ 
        callbackUrl: '/login',
        redirect: true 
      })
    }
  }

  return {
    user: session?.user || null,
    isLoading: status === 'loading',
    isAuthenticated: !!session,
    session,
    gitHubAPI,
    signIn: () => signIn('github'),
    signOut: handleSignOut,
  }
}

export function useGitHubAPI(): GitHubAPI | null {
  const { gitHubAPI } = useAuth()
  return gitHubAPI
} 