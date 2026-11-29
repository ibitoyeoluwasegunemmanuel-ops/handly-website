'use client';

import { useEffect, useState } from 'react';
import { Loader, MailCheck, ShieldCheck } from 'lucide-react';

type VerificationStatus = {
  email?: string;
  emailVerified?: boolean;
};

export default function EmailVerification() {
  const [status, setStatus] = useState<VerificationStatus | null>(null);
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [codeSent, setCodeSent] = useState(false);

  async function refreshStatus() {
    const response = await fetch('/api/handly/verify/status', { cache: 'no-store' });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.message || 'Could not check email verification.');
    setStatus(result);
  }

  useEffect(() => {
    let active = true;
    fetch('/api/handly/verify/status', { cache: 'no-store' })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.message || 'Could not check email verification.');
        if (active) setStatus(result);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Could not check email verification.');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function sendCode() {
    setError('');
    setMessage('');
    setSending(true);
    try {
      const response = await fetch('/api/handly/verify/send', { method: 'POST' });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'Could not send the verification code.');
      setCodeSent(true);
      setMessage('A verification code has been sent to your email. It expires in 10 minutes.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send the verification code.');
    } finally {
      setSending(false);
    }
  }

  async function verifyCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    setVerifying(true);
    try {
      const response = await fetch('/api/handly/verify/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'The code could not be verified.');
      await refreshStatus();
      setCode('');
      setCodeSent(false);
      setMessage('Your email address has been verified.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The code could not be verified.');
    } finally {
      setVerifying(false);
    }
  }

  return (
    <section className="mt-8 rounded-2xl border border-gray-200 p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-handly-50 text-handly-700">
          {status?.emailVerified ? <ShieldCheck size={20} /> : <MailCheck size={20} />}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold text-gray-900">Email verification</h2>
          {loading ? (
            <p className="mt-1 text-sm text-gray-500">Checking your verification status…</p>
          ) : !status ? (
            <p className="mt-1 text-sm text-gray-600">We could not load your verification status. Please sign in again and refresh this page.</p>
          ) : status.emailVerified ? (
            <p className="mt-1 text-sm text-green-700">Your email address is verified.</p>
          ) : (
            <>
              <p className="mt-1 text-sm text-gray-600">
                Verify {status?.email ? status.email : 'your email address'} to help secure your HANDLY account.
              </p>
              <button type="button" onClick={sendCode} disabled={sending} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-handly-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-handly-700 disabled:opacity-60">
                {sending ? <><Loader size={16} className="animate-spin" /> Sending…</> : 'Send verification code'}
              </button>
              {codeSent && (
                <form onSubmit={verifyCode} className="mt-4 space-y-3">
                  <label htmlFor="handly-email-code" className="block text-sm font-medium text-gray-700">6-digit email code</label>
                  <input id="handly-email-code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} required className="w-full max-w-xs rounded-lg border border-gray-300 px-4 py-3 tracking-[0.3em] focus:border-handly-500 focus:outline-none focus:ring-2 focus:ring-handly-100" placeholder="000000" />
                  <button type="submit" disabled={verifying || code.length !== 6} className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-gray-500 disabled:opacity-60">
                    {verifying ? <><Loader size={16} className="animate-spin" /> Verifying…</> : 'Verify email'}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
      {message && <p role="status" className="mt-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">{message}</p>}
      {error && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    </section>
  );
}
