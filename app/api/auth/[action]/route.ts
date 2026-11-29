import { NextRequest, NextResponse } from 'next/server';
import {
  clearHandlyAccessToken,
  getHandlyAccessToken,
  getHandlyApiBaseUrl,
  saveHandlyAccessToken,
} from '@/lib/handly-session';

export const runtime = 'nodejs';

const PUBLIC_POST_ROUTES: Record<string, string> = {
  login: '/api/auth/login',
  'register-customer': '/api/auth/register/customer',
  'register-worker': '/api/auth/register/worker',
  'register-business': '/api/auth/register/business',
  'forgot-password': '/api/auth/forgot-password',
  'reset-password': '/api/auth/reset-password',
};

function errorResponse(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

async function parseUpstream(response: Response) {
  const text = await response.text();
  if (!text) return {};
  try { return JSON.parse(text) as Record<string, unknown>; }
  catch { return { message: 'The HANDLY service returned an unreadable response.' }; }
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ action: string }> },
) {
  const { action } = await context.params;
  if (action === 'logout') {
    await clearHandlyAccessToken();
    return NextResponse.json({ success: true });
  }

  const upstreamPath = PUBLIC_POST_ROUTES[action];
  if (!upstreamPath) return errorResponse('Unsupported authentication action.', 404);

  let payload: unknown;
  try { payload = await request.json(); }
  catch { return errorResponse('A valid JSON request body is required.', 400); }

  try {
    const upstream = await fetch(getHandlyApiBaseUrl() + upstreamPath, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
    const data = await parseUpstream(upstream);

    if (!upstream.ok) {
      return NextResponse.json(data, { status: upstream.status });
    }

    if (action === 'login' || action.startsWith('register-')) {
      const token = data.accessToken;
      if (typeof token !== 'string' || !token) {
        return errorResponse('HANDLY did not return a valid session token.', 502);
      }
      await saveHandlyAccessToken(token);
      const { accessToken: _discard, ...safeData } = data;
      return NextResponse.json(safeData);
    }

    return NextResponse.json(data, { status: upstream.status });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown connection error';
    const status = message.includes('HANDLY_API_URL') ? 503 : 502;
    return errorResponse(
      status === 503 ? 'Website authentication is not configured yet.' : 'Could not reach the HANDLY account service.',
      status,
    );
  }
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ action: string }> },
) {
  const { action } = await context.params;

  if (action === 'categories') {
    try {
      const upstream = await fetch(getHandlyApiBaseUrl() + '/categories', {
        headers: { accept: 'application/json' },
        cache: 'no-store',
        signal: AbortSignal.timeout(15000),
      });
      const data = await parseUpstream(upstream);
      return NextResponse.json(data, { status: upstream.status });
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      const status = message.includes('HANDLY_API_URL') ? 503 : 502;
      return errorResponse(
        status === 503 ? 'Website authentication is not configured yet.' : 'Could not load HANDLY service categories.',
        status,
      );
    }
  }

  if (action === 'compliance') {
    try {
      const upstream = await fetch(getHandlyApiBaseUrl() + '/api/auth/compliance', {
        headers: { accept: 'application/json' },
        cache: 'no-store',
        signal: AbortSignal.timeout(15000),
      });
      const data = await parseUpstream(upstream);
      return NextResponse.json(data, { status: upstream.status });
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      const status = message.includes('HANDLY_API_URL') ? 503 : 502;
      return errorResponse(
        status === 503 ? 'Website authentication is not configured yet.' : 'Could not load the HANDLY worker agreement.',
        status,
      );
    }
  }

  if (action !== 'me') return errorResponse('Unsupported authentication action.', 404);

  const token = await getHandlyAccessToken();
  if (!token) return errorResponse('You are not signed in.', 401);

  try {
    const upstream = await fetch(getHandlyApiBaseUrl() + '/api/auth/me', {
      headers: { authorization: 'Bearer ' + token, accept: 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
    const data = await parseUpstream(upstream);
    if (upstream.status === 401 || upstream.status === 403) {
      await clearHandlyAccessToken();
    }
    return NextResponse.json(data, { status: upstream.status });
  } catch {
    return errorResponse('Could not reach the HANDLY account service.', 502);
  }
}
