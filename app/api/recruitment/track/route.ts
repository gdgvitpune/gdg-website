// app/api/recruitment/track/route.ts
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

import { NextRequest, NextResponse } from 'next/server';
import { getApplicationById } from '@/app/lib/recruitment';
import { checkRateLimit } from '@/app/lib/ratelimit';

const MAX_REQUESTS = 20;
const WINDOW_MS = 60 * 1000;

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown';
  return `recruitment-track:${ip}`;
}

export async function GET(request: NextRequest) {
  const rateLimitKey = getRateLimitKey(request);
  const rateLimit = await checkRateLimit(rateLimitKey, MAX_REQUESTS, WINDOW_MS);

  if (!rateLimit.allowed) {
    const secondsUntilReset = Math.ceil((rateLimit.resetTime - Date.now()) / 1000);
    return NextResponse.json(
      { success: false, error: `Too many requests. Please try again in ${secondsUntilReset} seconds.` },
      { status: 429, headers: { 'Retry-After': secondsUntilReset.toString() } }
    );
  }

  const applicationId = request.nextUrl.searchParams.get('id');

  if (!applicationId || applicationId.trim().length === 0) {
    return NextResponse.json({ success: false, error: 'Application ID is required.' }, { status: 400 });
  }

  const result = await getApplicationById(applicationId);

  if (!result.success) {
    return NextResponse.json(result, { status: 404 });
  }

  return NextResponse.json(result, { status: 200 });
}
