import type { Metadata } from 'next';
import LoginForm from '@/components/auth/LoginForm';

export const metadata: Metadata = { title: 'Sign in | HANDLY' };

export default function LoginPage() {
  return (
    <section className="min-h-[75vh] bg-[#f3f8f4] px-5 py-24">
      <div className="mx-auto max-w-md rounded-3xl border border-[#e0eae3] bg-white p-8 shadow-sm sm:p-10">
        <p className="section-kicker">Your HANDLY account</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0a3028]">Welcome back.</h1>
        <p className="mt-3 text-sm leading-6 text-[#6d7d75]">Sign in with the same account you use on the HANDLY mobile app.</p>
        <LoginForm />
      </div>
    </section>
  );
}
