import { NextResponse, type NextRequest } from 'next/server';

// In-memory rate limiter (per instance – works locally, not across Vercel instances)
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
  console.log('Middleware - IP:', ip);

  // Simple in-memory rate limiter (60 requests per minute)
  const now = Date.now();
  const window = 60000; // 1 minute
  const limit = 60;

  if (!ipMap.has(ip)) {
    ipMap.set(ip, { count: 1, reset: now + window });
    console.log('New IP, count: 1');
  } else {
    const record = ipMap.get(ip)!;
    if (now > record.reset) {
      record.count = 1;
      record.reset = now + window;
      console.log('Reset window, count: 1');
    } else if (record.count >= limit) {
      console.log('Rate limit exceeded for IP:', ip, 'count:', record.count);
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
      console.log('Increment count:', record.count);
    }
  }

  const response = NextResponse.next();
  const record = ipMap.get(ip);
  const remaining = record ? Math.max(0, limit - record.count) : limit;
  response.headers.set('X-RateLimit-Limit', limit.toString());
  response.headers.set('X-RateLimit-Remaining', remaining.toString());
  if (record) {
    response.headers.set('X-RateLimit-Reset', new Date(record.reset).toISOString());
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|logo.png).*)',
  ],
};