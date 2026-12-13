// Save as middleware.ts at the root of your Next.js / Vercel repo
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

export function middleware(req: NextRequest, event: NextFetchEvent) {
  const endpoint = process.env.SIEM_COLLECTOR_URL || 'http://127.0.0.1:52599/api/ingest';
  const ip =
    req.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    '127.0.0.1';
  event.waitUntil(
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'www.muneeb1st.me',
        ip,
        method: req.method,
        path: req.nextUrl.pathname + req.nextUrl.search,
        status: 200,
        userAgent: req.headers.get('user-agent') || '-',
        referrer: req.headers.get('referer') || '-',
        timestamp: new Date().toISOString(),
      }),
    }).catch(() => {})
  );
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
