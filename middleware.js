import { NextResponse } from 'next/server';

const rateLimit = new Map();

export function middleware(request) {
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    const key = `${ip}:${request.nextUrl.pathname}`;
    const now = Date.now();
    const windowMs = 60 * 1000;
    const maxRequests = 10;

    const entry = rateLimit.get(key);
    if (entry) {
      const { count, start } = entry;
      if (now - start < windowMs) {
        if (count >= maxRequests) {
          return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
        }
        rateLimit.set(key, { count: count + 1, start });
      } else {
        rateLimit.set(key, { count: 1, start: now });
      }
    } else {
      rateLimit.set(key, { count: 1, start: now });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/api/:path*',
};
