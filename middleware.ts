import { NextResponse, type NextRequest } from 'next/server';
import { redis } from '@/lib/upstash/client';

// ✅ Increased from 60 to 180 requests per minute
const RATE_LIMIT = 180;
const WINDOW = 60; // seconds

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

  // Get IP address
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? request.ip ?? 'anonymous';

  try {
    // Use Upstash Redis for shared rate limiting
    const key = `rate_limit:${ip}`;
    const current = (await redis.get<number>(key)) ?? 0;

    if (current >= RATE_LIMIT) {
      console.log(`Rate limit exceeded for IP: ${ip}`);
      return new NextResponse('Too Many Requests', {
        status: 429,
        headers: {
          'X-RateLimit-Limit': RATE_LIMIT.toString(),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': new Date(Date.now() + WINDOW * 1000).toISOString(),
        },
      });
    }

    // Increment the counter with TTL
    await redis.set(key, current + 1, { ex: WINDOW });

    const response = NextResponse.next();
    const remaining = Math.max(0, RATE_LIMIT - (current + 1));

    response.headers.set('X-RateLimit-Limit', RATE_LIMIT.toString());
    response.headers.set('X-RateLimit-Remaining', remaining.toString());
    response.headers.set(
      'X-RateLimit-Reset',
      new Date(Date.now() + WINDOW * 1000).toISOString()
    );

    return response;
  } catch (error) {
    // Fallback to in-memory if Redis fails
    console.warn('Upstash Redis unavailable, using in-memory fallback');
    return handleInMemoryRateLimit(request);
  }
}

// In-memory fallback
const ipMap = new Map<string, { count: number; reset: number }>();

function handleInMemoryRateLimit(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? request.ip ?? 'anonymous';
  const now = Date.now();
  const windowMs = 60000; // 1 minute
  const limit = 180; // ✅ Increased from 60 to 180

  if (!ipMap.has(ip)) {
    ipMap.set(ip, { count: 1, reset: now + windowMs });
  } else {
    const record = ipMap.get(ip)!;
    if (now > record.reset) {
      record.count = 1;
      record.reset = now + windowMs;
    } else if (record.count >= limit) {
      return new NextResponse('Too Many Requests', { status: 429 });
    } else {
      record.count++;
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
  matcher: ['/((?!_next/static|_next/image|favicon.ico|logo.png).*)'],
};