import { NextResponse } from 'next/server';
import { HANDLY_SESSION_COOKIE } from '@/lib/handly-api';

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(HANDLY_SESSION_COOKIE);
  return response;
}
