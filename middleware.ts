// Save as middleware.ts at the root of your Next.js / Vercel project
// Monitors ALL pages, API routes, and /admin logins in real time (zero slowdown)
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

export function middleware(req: NextRequest, event: NextFetchEvent) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    '127.0.0.1';

  event.waitUntil(
    fetch('https://ais-dev-hs3t4fqkffoxsmci73gxko-150316952534.asia-east1.run.app/api/ingest', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Optional if SIEM_INGEST_KEY is set:
        // Authorization: 'Bearer ' + process.env.SIEM_INGEST_KEY,
      },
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

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
