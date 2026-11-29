import 'server-only';

import { cookies } from 'next/headers';

export const HANDLY_SESSION_COOKIE = 'handly_session';
const SESSION_MAX_AGE = 60 * 60 * 24;

export function getHandlyApiBaseUrl(): string {
  const value = process.env.HANDLY_API_URL?.trim().replace(/\/+$/, '');
  if (!value) {
    throw new Error('HANDLY_API_URL is not configured on the website deployment.');
  }
  const parsed = new URL(value);
  if (process.env.NODE_ENV === 'production' && parsed.protocol !== 'https:') {
    throw new Error('HANDLY_API_URL must use HTTPS in production.');
  }
  return parsed.toString().replace(/\/$/, '');
}

export async function getHandlyAccessToken(): Promise<string | undefined> {
  const jar = await cookies();
  return jar.get(HANDLY_SESSION_COOKIE)?.value;
}

export async function saveHandlyAccessToken(token: string): Promise<void> {
  const jar = await cookies();
  jar.set(HANDLY_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearHandlyAccessToken(): Promise<void> {
  const jar = await cookies();
  jar.set(HANDLY_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}
