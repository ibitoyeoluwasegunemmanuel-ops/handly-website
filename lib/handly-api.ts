export const HANDLY_API_BASE = (
  process.env.HANDLY_API_URL || 'https://handly-production.up.railway.app'
).replace(/\/+$/, '');

export const HANDLY_SESSION_COOKIE = 'handly_session';

export async function handlyApiRequest(
  path: string,
  init: RequestInit = {},
  token?: string | null,
) {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) headers.set('Authorization', `Bearer ${token}`);

  return fetch(`${HANDLY_API_BASE}${path.startsWith('/') ? path : `/${path}`}`, {
    ...init,
    headers,
    cache: 'no-store',
  });
}
