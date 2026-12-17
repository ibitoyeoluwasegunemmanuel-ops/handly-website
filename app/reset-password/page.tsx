'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader } from 'lucide-react';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setToken(new URLSearchParams(window.location.search).get('token') || '');
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (!token) {
      setError('This reset link is missing its token. Request a new password reset link.');
      return;
    }
    if (password.length < 8) {
      setError('Your new password must contain at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('/api/handly/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword: password }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'The reset link may have expired. Request a new one.');
      setSuccess(true);
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reset your password.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 pb-20 pt-36">
      <div className="mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-handly-600">HANDLY Account</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">Choose a new password.</h1>
        {success ? (
          <div className="mt-6 space-y-4">
            <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">Your password has been updated. You can now sign in with your new password on the website or mobile app.</p>
            <button onClick={() => router.push('/login')} className="flex w-full items-center justify-center gap-2 rounded-lg bg-handly-600 py-3.5 font-semibold text-white hover:bg-handly-700">Go to sign in <ArrowRight size={18} /></button>
          </div>
        ) : (
          <>
            <p className="mt-2 text-sm leading-6 text-gray-500">Use at least 8 characters. Reset links expire after 30 minutes and can only be used once.</p>
            <form onSubmit={submit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="new-password" className="mb-1 block text-sm font-medium text-gray-700">New password</label>
                <input id="new-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" minLength={8} required className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-handly-500 focus:outline-none focus:ring-2 focus:ring-handly-100" />
              </div>
              <div>
                <label htmlFor="confirm-password" className="mb-1 block text-sm font-medium text-gray-700">Confirm new password</label>
                <input id="confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" minLength={8} required className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-handly-500 focus:outline-none focus:ring-2 focus:ring-handly-100" />
              </div>
              {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
              <button type="submit" disabled={loading || !token} className="flex w-full items-center justify-center gap-2 rounded-lg bg-handly-600 py-3.5 font-semibold text-white transition-colors hover:bg-handly-700 disabled:opacity-60">
                {loading ? <><Loader size={18} className="animate-spin" /> Updating…</> : <>Update password <ArrowRight size={18} /></>}
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-gray-500"><Link href="/forgot-password" className="font-semibold text-handly-700 hover:underline">Request another reset link</Link></p>
          </>
        )}
      </div>
    </main>
  );
}
