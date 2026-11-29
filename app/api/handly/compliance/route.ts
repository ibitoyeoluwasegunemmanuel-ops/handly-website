import { NextResponse } from 'next/server';
import { handlyApiRequest } from '@/lib/handly-api';

export async function GET() {
  try {
    const upstream = await handlyApiRequest('/auth/compliance');
    const body = await upstream.json().catch(() => null);
    return NextResponse.json(body ?? { error: 'Invalid compliance response' }, {
      status: upstream.status,
    });
  } catch {
    return NextResponse.json(
      { error: 'HANDLY services are temporarily unavailable. Please try again.' },
      { status: 502 },
    );
  }
}
