'use client'

import { signOut as nextAuthSignOut } from 'next-auth/react'

export function ProfileSignOutButton() {
  async function handleSignOut() {
    try {
      // First: Clear server-side session using our custom API route
      await fetch('/api/auth/server-signout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      // Second: Client-side signOut to update session state and redirect
      await nextAuthSignOut({ 
        redirectTo: '/login',
        redirect: true 
      })
    } catch (error) {
      console.error('Sign out error:', error)
      // Fallback to just client-side signOut
      await nextAuthSignOut({ 
        redirectTo: '/login',
        redirect: true 
      })
    }
  }

  return (
    <button 
      onClick={handleSignOut}
      className="w-full text-left text-sm text-[var(--text-secondary)] hover:text-red-400 transition-colors focus-visible:focus"
    >
      Sign out
    </button>
  )
} 