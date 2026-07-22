import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ratelimit } from './lib/upstash';

const { auth } = NextAuth(authConfig);

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Rate limit culinary AI endpoints
  if (
    pathname.startsWith('/api/') &&
    (pathname.includes('/generate') ||
      pathname.includes('/batch') ||
      pathname.includes('/chat') ||
      pathname.includes('/debug-dish'))
  ) {
    try {
      const session = await auth();
      // Identify user by session ID, session email, or falling back to remote IP
      const identifier = session?.user?.id || session?.user?.email || request.headers.get('x-forwarded-for') || 'anonymous';
      
      const { success, limit, remaining, reset } = await ratelimit.limit(
        `ratelimit:${identifier}:${pathname}`
      );

      if (!success) {
        return new NextResponse(
          JSON.stringify({ 
            error: 'Too many culinary requests. Kitchen is backed up! Please wait a moment.' 
          }),
          {
            status: 429,
            headers: {
              'Content-Type': 'application/json',
              'X-RateLimit-Limit': limit.toString(),
              'X-RateLimit-Remaining': remaining.toString(),
              'X-RateLimit-Reset': reset.toString(),
            },
          }
        );
      }
    } catch (e) {
      console.error('Rate limiting failed open:', e);
    }
  }

  // NextAuth auth middleware handles protected pages (non-API)
  if (!pathname.startsWith('/api')) {
    return auth(request as any);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

