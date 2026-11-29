import { NextRequest, NextResponse } from 'next/server';
import { HANDLY_SESSION_COOKIE } from '@/lib/handly-api';

export async function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/', request.url));
  response.cookies.delete(HANDLY_SESSION_COOKIE);
  return response;
}
