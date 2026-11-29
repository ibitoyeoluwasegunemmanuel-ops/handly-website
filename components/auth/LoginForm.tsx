'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to sign in.');
      router.replace('/account');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5">
      <label className="block text-sm font-semibold text-[#173c32]">
        Email address
        <input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-[#d8e5dc] px-4 py-3 outline-none focus:border-[#0e6b55]" />
      </label>
      <label className="block text-sm font-semibold text-[#173c32]">
        Password
        <input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-[#d8e5dc] px-4 py-3 outline-none focus:border-[#0e6b55]" />
      </label>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button disabled={busy} className="button-green w-full justify-center disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in to HANDLY'}</button>
      <div className="flex justify-between gap-4 text-sm">
        <Link href="/account/forgot-password" className="font-semibold text-[#0e6b55]">Forgot password?</Link>
        <Link href="/account/register" className="font-semibold text-[#0e6b55]">Create account</Link>
      </div>
    </form>
  );
}
