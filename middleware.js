import { NextResponse } from 'next/server'

export async function middleware(request) {
    // TEMPORARILY DISABLED FOR TESTING
    // Once auth is working, we'll re-enable this
    return NextResponse.next()

    /* 
    const { pathname } = request.nextUrl
  
    // Allow access to auth pages and static assets
    if (
      pathname.startsWith('/login') ||
      pathname.startsWith('/signup') ||
      pathname.startsWith('/_next') ||
      pathname.startsWith('/api') ||
      pathname.includes('.')
    ) {
      return NextResponse.next()
    }
  
    // Check for Supabase auth token in cookies
    const authToken = request.cookies.get('sb-access-token') || 
                      request.cookies.get('supabase-auth-token')
  
    // If no auth token, redirect to login
    if (!authToken) {
      const redirectUrl = request.nextUrl.clone()
      redirectUrl.pathname = '/login'
      return NextResponse.redirect(redirectUrl)
    }
  
    return NextResponse.next()
    */
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
