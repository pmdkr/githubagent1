import { auth } from "./src/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth

  // Skip middleware for API routes
  if (nextUrl.pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  // Handle root route with smart redirection
  if (nextUrl.pathname === '/') {
    if (isLoggedIn) {
      // Redirect authenticated users directly to repositories
      return NextResponse.redirect(new URL('/repositories', nextUrl))
    } else {
      // Redirect unauthenticated users to login
      return NextResponse.redirect(new URL('/login', nextUrl))
    }
  }

  // Handle login route
  if (nextUrl.pathname === '/login') {
    // Only redirect from login if logged in AND not coming from a sign-out flow
    if (isLoggedIn) {
      // Check if this is a sign-out scenario
      const hasSignOutParam = nextUrl.searchParams.has('signout')
      const isSignOutRequest = req.headers.get('referer')?.includes('/repositories') || 
                               req.headers.get('referer')?.includes('signout')
      
      // Allow access to login page during sign-out flows
      if (hasSignOutParam || isSignOutRequest) {
        return NextResponse.next()
      }
      
      // Otherwise redirect authenticated users to repositories
      return NextResponse.redirect(new URL('/repositories', nextUrl))
    }
    return NextResponse.next()
  }

  // Protected routes
  const isProtectedRoute = nextUrl.pathname.startsWith('/repositories') || 
                          nextUrl.pathname.startsWith('/review') || 
                          nextUrl.pathname.startsWith('/fixes')

  // Redirect unauthenticated users to login for protected routes
  if (isProtectedRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL('/login', nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
} 