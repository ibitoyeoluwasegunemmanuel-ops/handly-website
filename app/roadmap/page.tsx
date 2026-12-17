import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock3 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'HANDLY Product Roadmap | Live and Planned Services',
  description: 'See what is available on HANDLY today and what is planned next: service providers, businesses and product listings now; Ride, Logistics, Housing and Pay in later phases.',
  alternates: { canonical: '/roadmap' },
};

const phases = [
  { status: 'Live now', title: 'Service-provider marketplace', description: 'Customers can discover service providers and explore profiles for practical and professional services.' },
  { status: 'Live now', title: 'Business and product marketplace', description: 'Businesses can present their profile, showcase services and list products for customers to discover.' },
  { status: 'Coming soon', title: 'HANDLY Ride', description: 'A dedicated mobility and ride-request experience with driver and vehicle workflows.' },
  { status: 'Coming soon', title: 'HANDLY Logistics', description: 'A delivery and carrier marketplace for parcels and goods.' },
  { status: 'Coming soon', title: 'HANDLY Housing', description: 'A residential rental discovery and enquiry experience.' },
  { status: 'Coming soon', title: 'HANDLY Pay', description: 'A planned payments and everyday bill-services experience, subject to provider integration and applicable approvals.' },
];

export default function RoadmapPage() {
  return <main className="bg-white">
    <section className="bg-[#082b25] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-24 lg:pt-44"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">Product roadmap</p><h1 className="mt-6 max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">A clear view of what is live—and what comes next.</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed text-emerald-50/80">HANDLY is being developed in stages. The current public focus is the service-provider marketplace and the business/product marketplace. The modules below are planned and should not be treated as available until officially launched.</p></div></section>
    <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8"><div className="space-y-5">{phases.map((phase,index)=>{const live=phase.status==='Live now';const Icon=live?CheckCircle2:Clock3;return <article key={phase.title} className="flex gap-5 rounded-2xl border border-gray-200 p-6 sm:p-7"><div className="mt-1 rounded-xl bg-gray-50 p-3"><Icon size={22} className={live?'text-emerald-700':'text-amber-700'}/></div><div className="flex-1"><div className="flex flex-wrap items-center gap-3"><span className="text-xs font-bold uppercase tracking-wider text-gray-500">0{index+1}</span><span className={live?'rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800':'rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800'}>{phase.status}</span></div><h2 className="mt-3 text-xl font-bold">{phase.title}</h2><p className="mt-2 leading-relaxed text-gray-600">{phase.description}</p></div></article>})}</div><p className="mt-8 text-sm leading-relaxed text-gray-500">No public delivery dates are shown for planned modules. Launch order and timing depend on product readiness, operations, partnerships, security and applicable regulatory requirements.</p><Link href="/contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-700">Talk to HANDLY <ArrowRight size={17}/></Link></section>
  </main>;
}
