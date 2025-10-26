import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Add any routes that don't require authentication
const publicRoutes = [
  '/',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password'
]

// Paths that require profile completion
const PROTECTED_PATHS = [
  "/dashboard/jobs",
  "/dashboard/interviews",
  "/dashboard/resume",
  "/dashboard/applications",
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow public routes
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }

  // Check if the path requires profile completion
  const requiresProfileCompletion = PROTECTED_PATHS.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  )

  if (requiresProfileCompletion) {
    // Get profile completion status from cookies or localStorage
    const isProfileComplete = request.cookies.get("profile_complete")?.value === "true"

    if (!isProfileComplete) {
      // Redirect to profile completion page with return URL
      const returnUrl = encodeURIComponent(request.nextUrl.pathname)
      return NextResponse.redirect(new URL(`/dashboard/profile/setup?returnUrl=${returnUrl}`, request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
} 