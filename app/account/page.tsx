'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Profile = Record<string, unknown>;

export default function AccountPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(async response => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Please sign in.');
        if (active) setProfile(data);
      })
      .catch(err => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Please sign in.');
          router.replace('/account/login');
        }
      });
    return () => { active = false; };
  }, [router]);

  async function signOut() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.replace('/account/login');
    router.refresh();
  }

  if (error && !profile) return <section className="mx-auto max-w-3xl px-5 py-24 text-sm text-[#6d7d75]">{error}</section>;
  if (!profile) return <section className="mx-auto max-w-3xl px-5 py-24 text-sm text-[#6d7d75]">Loading your HANDLY account…</section>;

  const user = (profile.user && typeof profile.user === 'object' ? profile.user : profile) as Profile;
  const displayName = typeof user.fullName === 'string' ? user.fullName : 'HANDLY member';
  const role = typeof user.role === 'string' ? user.role : 'Member';

  return (
    <section className="min-h-[70vh] bg-[#f3f8f4] px-5 py-24">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#e0eae3] bg-white p-8 shadow-sm">
        <p className="section-kicker">Your account</p>
        <h1 className="mt-3 text-3xl font-extrabold text-[#0a3028]">Welcome, {displayName}</h1>
        <p className="mt-2 text-sm text-[#6d7d75]">Account type: {role}</p>
        <p className="mt-8 text-sm leading-7 text-[#6d7d75]">You are signed in with your HANDLY account. Role-specific tools will appear here as their backend services are connected and verified.</p>
        <button onClick={signOut} className="button-green mt-8">Sign out</button>
      </div>
    </section>
  );
}
