'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(''); setMessage('');
    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not request a reset link.');
      setMessage(typeof data.message === 'string' ? data.message : 'If an account exists for this email, reset instructions have been sent.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not request a reset link.');
    } finally { setBusy(false); }
  }

  return (
    <section className="min-h-[75vh] bg-[#f3f8f4] px-5 py-24">
      <div className="mx-auto max-w-md rounded-3xl border border-[#e0eae3] bg-white p-8 shadow-sm sm:p-10">
        <p className="section-kicker">Account recovery</p>
        <h1 className="mt-3 text-3xl font-extrabold text-[#0a3028]">Reset your password.</h1>
        <p className="mt-3 text-sm leading-6 text-[#6d7d75]">Enter the email address on your HANDLY account. If the account exists, we will send reset instructions.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <label className="block text-sm font-semibold text-[#173c32]">Email address
            <input type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-[#d8e5dc] px-4 py-3 outline-none focus:border-[#0e6b55]" />
          </label>
          {message && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-800">{message}</p>}
          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button disabled={busy} className="button-green w-full justify-center disabled:opacity-60">{busy ? 'Sending…' : 'Send reset instructions'}</button>
        </form>
        <Link href="/account/login" className="mt-6 inline-block text-sm font-semibold text-[#0e6b55]">Back to sign in</Link>
      </div>
    </section>
  );
}
