import { NextRequest, NextResponse } from 'next/server';
import {
  HANDLY_SESSION_COOKIE,
  handlyApiRequest,
} from '@/lib/handly-api';

const REGISTER_PATHS = {
  customer: '/auth/register/customer',
  worker: '/auth/register/worker',
  business: '/auth/register/business',
} as const;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const role = body.role as keyof typeof REGISTER_PATHS;
    if (!role || !(role in REGISTER_PATHS)) {
      return NextResponse.json({ message: 'Choose a valid account type.' }, { status: 400 });
    }

    const payload: Record<string, unknown> = { ...body };
    delete payload.role;

    const upstream = await handlyApiRequest(REGISTER_PATHS[role], {
      method: 'POST',
      body: JSON.stringify(payload),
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
      { message: 'Unable to create your account right now. Please try again.' },
      { status: 502 },
    );
  }
}
