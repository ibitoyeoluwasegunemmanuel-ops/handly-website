import { NextRequest, NextResponse } from 'next/server';
import { HANDLY_SESSION_COOKIE, handlyApiRequest } from '@/lib/handly-api';

export async function POST(request: NextRequest) {
  const token = request.cookies.get(HANDLY_SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ message: 'Not signed in' }, { status: 401 });
  try {
    const body = await request.json();
    const code = typeof body?.code === 'string' ? body.code.trim() : '';
    if (!/^\d{6}$/.test(code)) {
      return NextResponse.json({ message: 'Enter the 6-digit verification code.' }, { status: 400 });
    }
    const upstream = await handlyApiRequest('/auth/me/verify/email', {
      method: 'POST',
      body: JSON.stringify({ code }),
    }, token);
    const result = await upstream.json().catch(() => ({}));
    const response = NextResponse.json(result, { status: upstream.status });
    if (upstream.status === 401) response.cookies.delete(HANDLY_SESSION_COOKIE);
    return response;
  } catch {
    return NextResponse.json({ message: 'Unable to verify your email right now.' }, { status: 502 });
  }
}
