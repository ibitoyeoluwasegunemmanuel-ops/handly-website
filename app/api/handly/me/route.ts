import { NextRequest, NextResponse } from 'next/server';
import {
  HANDLY_SESSION_COOKIE,
  handlyApiRequest,
} from '@/lib/handly-api';

export async function GET(request: NextRequest) {
  const token = request.cookies.get(HANDLY_SESSION_COOKIE)?.value;
  if (!token) {
    return NextResponse.json({ message: 'Not signed in' }, { status: 401 });
  }

  try {
    const upstream = await handlyApiRequest('/auth/me', { method: 'GET' }, token);
    const body = await upstream.json().catch(() => ({}));
    const response = NextResponse.json(body, { status: upstream.status });
    if (upstream.status === 401) response.cookies.delete(HANDLY_SESSION_COOKIE);
    return response;
  } catch {
    return NextResponse.json(
      { message: 'Unable to verify your session right now.' },
      { status: 502 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(HANDLY_SESSION_COOKIE);
  return response;
}
