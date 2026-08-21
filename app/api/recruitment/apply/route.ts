// app/api/recruitment/apply/route.ts
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

import { NextRequest, NextResponse } from 'next/server';
import { validateApplication } from '@/app/lib/recruitmentSchema';
import { createApplication } from '@/app/lib/recruitment';
import { checkRateLimit } from '@/app/lib/ratelimit';

const MAX_REQUESTS = 3;
const WINDOW_MS = 10 * 60 * 1000;

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown';
  return `recruitment-apply:${ip}`;
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}

export async function POST(request: NextRequest) {
  const rateLimitKey = getRateLimitKey(request);
  const rateLimit = await checkRateLimit(rateLimitKey, MAX_REQUESTS, WINDOW_MS);

  if (!rateLimit.allowed) {
    const secondsUntilReset = Math.ceil((rateLimit.resetTime - Date.now()) / 1000);
    return NextResponse.json(
      { success: false, error: `Too many requests. Please try again in ${secondsUntilReset} seconds.` },
      {
        status: 429,
        headers: {
          'X-RateLimit-Limit': MAX_REQUESTS.toString(),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': rateLimit.resetTime.toString(),
          'Retry-After': secondsUntilReset.toString(),
        },
      }
    );
  }

  try {
    const body = await request.json();
    const result = validateApplication(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error, issues: result.issues },
        { status: 400 }
      );
    }

    const created = await createApplication(result.data);

    const headers = {
      'X-RateLimit-Limit': MAX_REQUESTS.toString(),
      'X-RateLimit-Remaining': rateLimit.remaining.toString(),
      'X-RateLimit-Reset': rateLimit.resetTime.toString(),
    };

    if (created.success) {
      return NextResponse.json(created, { status: 201, headers });
    }
    return NextResponse.json(created, { status: 500, headers });
  } catch (error) {
    console.error('Recruitment apply API error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}
