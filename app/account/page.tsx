import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import EmailVerification from '@/components/EmailVerification';
import { HANDLY_SESSION_COOKIE, handlyApiRequest } from '@/lib/handly-api';

export const dynamic = 'force-dynamic';

export default async function AccountPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(HANDLY_SESSION_COOKIE)?.value;
  if (!token) redirect('/login');

  let response: Response;
  try {
    response = await handlyApiRequest('/auth/me', { method: 'GET' }, token);
  } catch {
    redirect('/login');
  }

  if (!response.ok) redirect('/login');

  let profile: Record<string, unknown>;
  try {
    const data = await response.json();
    profile = (data?.user && typeof data.user === 'object' ? data.user : data) as Record<string, unknown>;
  } catch {
    redirect('/login');
  }

  const fullName = typeof profile.fullName === 'string' ? profile.fullName : 'HANDLY member';
  const email = typeof profile.email === 'string' ? profile.email : '';
  const role = typeof profile.role === 'string' ? profile.role : 'Account';
  const state = typeof profile.state === 'string' ? profile.state : '';
  const lga = typeof profile.lga === 'string' ? profile.lga : '';

  return (
    <main className="min-h-screen bg-gray-50 px-6 pb-20 pt-36">
      <section className="mx-auto max-w-2xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-handly-600">My HANDLY Account</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">Welcome, {fullName}.</h1>
        <p className="mt-2 text-gray-500">You are signed in to the same account system used by the HANDLY mobile app.</p>
        <dl className="mt-8 grid gap-5 border-t border-gray-100 pt-7 sm:grid-cols-2">
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-gray-400">Email</dt><dd className="mt-1 font-medium text-gray-900">{email || 'Not available'}</dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-gray-400">Account type</dt><dd className="mt-1 font-medium text-gray-900">{role === 'worker' ? 'Service provider' : role.charAt(0).toUpperCase() + role.slice(1)}</dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-gray-400">State</dt><dd className="mt-1 font-medium text-gray-900">{state || 'Not set'}</dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-gray-400">LGA</dt><dd className="mt-1 font-medium text-gray-900">{lga || 'Not set'}</dd></div>
        </dl>
        <EmailVerification />
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-handly-600 px-6 py-3 text-sm font-semibold text-white hover:bg-handly-700">Back to HANDLY</Link>
          <form action="/api/handly/logout" method="post"><button type="submit" className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:border-gray-500">Sign out</button></form>
        </div>
      </section>
    </main>
  );
}
