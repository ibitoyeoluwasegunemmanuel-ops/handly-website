import { NextRequest, NextResponse } from 'next/server';
import { HANDLY_SESSION_COOKIE, handlyApiRequest } from '@/lib/handly-api';

export async function POST(request: NextRequest) {
  const token = request.cookies.get(HANDLY_SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ message: 'Not signed in' }, { status: 401 });
  try {
    const upstream = await handlyApiRequest('/auth/me/verify/email/send', {
      method: 'POST',
      body: JSON.stringify({}),
    }, token);
    const body = await upstream.json().catch(() => ({}));
    // Do not expose development OTPs or other internal fields to the browser.
    const { devCode: _devCode, ...safeBody } = body ?? {};
    const response = NextResponse.json(safeBody, { status: upstream.status });
    if (upstream.status === 401) response.cookies.delete(HANDLY_SESSION_COOKIE);
    return response;
  } catch {
    return NextResponse.json({ message: 'Unable to send a verification code right now.' }, { status: 502 });
  }
}
