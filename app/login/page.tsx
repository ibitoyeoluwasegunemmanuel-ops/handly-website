'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Loader } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/handly/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = Array.isArray(result.message) ? result.message.join(', ') : result.message;
        throw new Error(message || 'Login failed. Check your details and try again.');
      }
      router.push('/account');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 pb-20 pt-36">
      <div className="mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-handly-600">HANDLY Account</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">Welcome back.</h1>
        <p className="mt-2 text-sm leading-6 text-gray-500">Sign in with the same email and password you use in the HANDLY mobile app.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="login-email" className="mb-1 block text-sm font-medium text-gray-700">Email address</label>
            <input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-handly-500 focus:outline-none focus:ring-2 focus:ring-handly-100" />
          </div>
          <div>
            <label htmlFor="login-password" className="mb-1 block text-sm font-medium text-gray-700">Password</label>
            <input id="login-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-handly-500 focus:outline-none focus:ring-2 focus:ring-handly-100" />
          </div>
          {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-handly-600 py-3.5 font-semibold text-white transition-colors hover:bg-handly-700 disabled:opacity-60">
            {loading ? <><Loader size={18} className="animate-spin" /> Signing in…</> : <>Sign in <ArrowRight size={18} /></>}
          </button>
        </form>
        <p className="mt-4 text-center text-sm"><Link href="/forgot-password" className="font-semibold text-handly-700 hover:underline">Forgot your password?</Link></p>
        <p className="mt-6 text-center text-sm text-gray-500">New to HANDLY? <Link href="/waitlist" className="font-semibold text-handly-700 hover:underline">Create an account</Link></p>
      </div>
    </main>
  );
}
