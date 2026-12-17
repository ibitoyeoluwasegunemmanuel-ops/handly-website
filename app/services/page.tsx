import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, MapPin, MessageSquareText, ShieldCheck, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Find Service Providers Near You | HANDLY',
  description: 'Discover service providers in your area on HANDLY. Explore profiles, compare available information and connect with skilled professionals for everyday jobs.',
  alternates: { canonical: '/services' },
};

const examples = ['Home repairs and maintenance', 'Plumbing and electrical work', 'Cleaning and laundry', 'Beauty and personal care', 'Installation and assembly', 'Creative and professional services'];

export default function ServicesPage() {
  return (
    <main className="bg-white">
      <section className="bg-[#082b25] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-24 lg:pt-44">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">Live marketplace</p>
          <div className="mt-5 max-w-3xl">
            <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">Find the service provider you need.</h1>
            <p className="mt-6 text-lg leading-relaxed text-emerald-50/80">HANDLY helps customers discover service providers by what they do and where they operate. Explore nearby options, review the information available on each profile and make contact for the job you need done.</p>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/waitlist" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-[#082b25]">Get started <ArrowRight size={18} /></Link>
            <Link href="/how-it-works" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-4 font-semibold text-white hover:bg-white/10">How it works</Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">For customers</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight">A more organised way to find help.</h2>
            <p className="mt-5 leading-relaxed text-gray-600">Instead of depending only on scattered referrals, use a marketplace to discover providers and compare the information they make available.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 p-6"><MapPin className="text-emerald-700" size={24}/><h3 className="mt-4 font-bold">Nearby discovery</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">Explore providers based on your selected location and service need.</p></div>
            <div className="rounded-2xl border border-gray-200 p-6"><BadgeCheck className="text-emerald-700" size={24}/><h3 className="mt-4 font-bold">Profile information</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">Review skills, experience, service areas and verification details where displayed.</p></div>
            <div className="rounded-2xl border border-gray-200 p-6"><MessageSquareText className="text-emerald-700" size={24}/><h3 className="mt-4 font-bold">Request and discuss</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">Share the work required and agree the scope, timing and price with the provider.</p></div>
            <div className="rounded-2xl border border-gray-200 p-6"><ShieldCheck className="text-emerald-700" size={24}/><h3 className="mt-4 font-bold">Payment clarity</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">Use the payment option and transaction protection terms shown for the eligible job.</p></div>
          </div>
        </div>
      </section>
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">Examples of services</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight">Different skills. One place to start looking.</h2>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {examples.map((item) => <div key={item} className="flex items-center gap-3 rounded-xl bg-white p-5 text-sm font-semibold text-gray-800"><Wrench size={18} className="text-emerald-700"/>{item}</div>)}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="rounded-3xl bg-emerald-50 p-8 sm:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-800">For service providers</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">Make your skills easier to find.</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-gray-700">Create a professional profile, describe the services you offer and the areas you cover, and make it easier for potential customers to discover you.</p>
          <Link href="/workers" className="mt-7 inline-flex items-center gap-2 font-semibold text-emerald-800">Learn about provider accounts <ArrowRight size={17}/></Link>
        </div>
      </section>
    </main>
  );
}
