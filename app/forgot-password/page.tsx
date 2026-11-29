'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Loader } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const response = await fetch('/api/handly/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'Could not process the request.');
      setMessage(result.message || 'If an account exists for this email, password reset instructions have been sent.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 pb-20 pt-36">
      <div className="mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-handly-600">HANDLY Account</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">Reset your password.</h1>
        <p className="mt-2 text-sm leading-6 text-gray-500">Enter the email address linked to your HANDLY account. If it exists, we’ll send password reset instructions.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="reset-email" className="mb-1 block text-sm font-medium text-gray-700">Email address</label>
            <input id="reset-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-handly-500 focus:outline-none focus:ring-2 focus:ring-handly-100" />
          </div>
          {message && <p role="status" className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">{message}</p>}
          {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-handly-600 py-3.5 font-semibold text-white transition-colors hover:bg-handly-700 disabled:opacity-60">
            {loading ? <><Loader size={18} className="animate-spin" /> Sending…</> : <>Send reset instructions <ArrowRight size={18} /></>}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-500"><Link href="/login" className="font-semibold text-handly-700 hover:underline">Back to sign in</Link></p>
      </div>
    </main>
  );
}
