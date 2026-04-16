import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_PATHS = ['/', '/register', '/forgot-password']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('glassify_token')?.value

  const isPublic = PUBLIC_PATHS.includes(pathname)

  // Unauthenticated user trying to access a protected route → redirect to login
  if (!isPublic && !token) {
    const loginUrl = new URL('/', request.url)
    return NextResponse.redirect(loginUrl)
  }

  // Authenticated user trying to access the login page → redirect to dashboard
  if (pathname === '/' && token) {
    const dashboardUrl = new URL('/dashboard', request.url)
    return NextResponse.redirect(dashboardUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|glassify.png|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
