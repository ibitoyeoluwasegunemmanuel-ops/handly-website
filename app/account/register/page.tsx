import type { Metadata } from 'next';
import RegisterForm from '@/components/auth/RegisterForm';

export const metadata: Metadata = { title: 'Create an account | HANDLY' };

export default function RegisterPage() {
  return (
    <section className="min-h-[75vh] bg-[#f3f8f4] px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-xl rounded-3xl border border-[#e0eae3] bg-white p-6 shadow-sm sm:p-10">
        <p className="section-kicker">Join the HANDLY community</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0a3028]">Create your account.</h1>
        <p className="mt-3 text-sm leading-6 text-[#6d7d75]">One HANDLY identity across the website and mobile app.</p>
        <RegisterForm />
      </div>
    </section>
  );
}
