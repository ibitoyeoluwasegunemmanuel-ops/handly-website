import { NextRequest, NextResponse } from 'next/server';
import { handlyApiRequest } from '@/lib/handly-api';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!email) return NextResponse.json({ message: 'Enter your email address.' }, { status: 400 });

    const upstream = await handlyApiRequest('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
    const result = await upstream.json().catch(() => ({}));
    // Never expose development reset tokens through the public website.
    const { resetToken: _resetToken, ...safeResult } = result ?? {};
    return NextResponse.json(safeResult, { status: upstream.status });
  } catch {
    return NextResponse.json(
      { message: 'Unable to process your request right now. Please try again.' },
      { status: 502 },
    );
  }
}
