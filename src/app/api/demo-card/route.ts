import type { NextRequest } from 'next/server';
import { DEMO_LIMITS } from '@/constants/demo';
import { parseDemoFields, signDemoCard } from '@/lib/demo-card';
import { allowRequest } from '@/lib/rate-limit';
import type { DemoCardResponse } from '@/types/site';

function reply(body: DemoCardResponse, status: number): Response {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function GET(request: NextRequest): Promise<Response> {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (!allowRequest(ip, DEMO_LIMITS.requestsPerWindow, DEMO_LIMITS.windowMs)) {
    return reply({ ok: false, error: 'rate-limited' }, 429);
  }

  const fields = parseDemoFields(request.nextUrl.searchParams);
  if (!fields) return reply({ ok: false, error: 'invalid' }, 400);

  const url = signDemoCard(fields);
  if (!url) return reply({ ok: false, error: 'not-configured' }, 503);

  return reply({ ok: true, url }, 200);
}
