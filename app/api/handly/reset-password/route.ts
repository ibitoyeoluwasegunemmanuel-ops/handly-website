import { NextRequest, NextResponse } from 'next/server';
import { handlyApiRequest } from '@/lib/handly-api';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const token = typeof body?.token === 'string' ? body.token : '';
    const newPassword = typeof body?.newPassword === 'string' ? body.newPassword : '';
    if (!token || newPassword.length < 8) {
      return NextResponse.json(
        { message: 'A valid reset link and a password of at least 8 characters are required.' },
        { status: 400 },
      );
    }

    const upstream = await handlyApiRequest('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    });
    const result = await upstream.json().catch(() => ({}));
    return NextResponse.json(result, { status: upstream.status });
  } catch {
    return NextResponse.json(
      { message: 'Unable to reset your password right now. Please try again.' },
      { status: 502 },
    );
  }
}
