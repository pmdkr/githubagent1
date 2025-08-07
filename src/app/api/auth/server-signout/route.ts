import { signOut } from '@/auth'
import { NextResponse } from 'next/server'

export async function POST() {
  try {
    // Server-side signOut without redirect
    await signOut({ 
      redirect: false 
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Server signout error:', error)
    return NextResponse.json({ error: 'Sign out failed' }, { status: 500 })
  }
} 