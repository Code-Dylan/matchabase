import { NextResponse, type NextRequest } from 'next/server';

// In-memory rate limiter (fallback when Redis is unavailable)
const ipMap = new Map<string, { count: number; reset: number }>();

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Skip rate limiting for static assets and admin routes
  if (
    path.startsWith('/_next') ||
    path.startsWith('/favicon.ico') ||
    path.startsWith('/logo.png') ||
    path.startsWith('/admin')
  ) {
    return NextResponse.next();
  }

  // Get IP
  const ip = request.ip ?? request.headers.get('x-forwarded-for') ?? 'anonymous';

  // Simple in-memory rate limiter (60 requests per minute)
  const now = Date.now();
  const window = 60000; // 1 minute
  const limit = 60;

  if (!ipMap.has(ip)) {
    ipMap.set(ip, { count: 1, reset: now + window });
  } else {
    const record = ipMap.get(ip)!;
    if (now > record.reset) {
      record.count = 1;
      record.reset = now + window;
    } else if (record.count >= limit) {
      return new NextResponse('Too Many Requests', {
        status: 429,
        headers: {
          'X-RateLimit-Limit': limit.toString(),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': new Date(record.reset).toISOString(),
        },
      });
    } else {
      record.count++;
    }
  }

  const response = NextResponse.next();
  const remaining = Math.max(0, limit - (ipMap.get(ip)?.count || 0));
  response.headers.set('X-RateLimit-Limit', limit.toString());
  response.headers.set('X-RateLimit-Remaining', remaining.toString());
  response.headers.set('X-RateLimit-Reset', new Date(ipMap.get(ip)?.reset || now + window).toISOString());

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|logo.png).*)',
  ],
};