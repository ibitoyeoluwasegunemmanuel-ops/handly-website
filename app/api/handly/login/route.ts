import { NextRequest, NextResponse } from 'next/server';
import {
  HANDLY_SESSION_COOKIE,
  handlyApiRequest,
} from '@/lib/handly-api';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const upstream = await handlyApiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: body?.email,
        password: body?.password,
      }),
    });
    const result = await upstream.json().catch(() => ({}));
    const { accessToken, ...safeResult } = result ?? {};
    const response = NextResponse.json(safeResult, { status: upstream.status });

    if (upstream.ok && typeof accessToken === 'string') {
      response.cookies.set(HANDLY_SESSION_COOKIE, accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24,
      });
    }
    return response;
  } catch {
    return NextResponse.json(
      { message: 'Unable to sign in right now. Please try again.' },
      { status: 502 },
    );
  }
}
