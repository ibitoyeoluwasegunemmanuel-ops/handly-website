import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, Package, ShieldCheck, Store, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'How HANDLY Works | Services, Businesses and Product Listings',
  description: 'Learn how customers discover service providers, explore local businesses and find products listed on HANDLY.',
  alternates: { canonical: '/how-it-works' },
};

const paths = [
  { icon: Wrench, title: 'Find a service provider', text: 'Choose a service category, explore providers around your selected location, review available profile information and discuss the job before agreeing the work.' },
  { icon: Store, title: 'Discover a business', text: 'Explore business profiles and see what local shops, vendors and service businesses offer.' },
  { icon: Package, title: 'Browse product listings', text: 'Open product listings to review photos, descriptions and prices. Confirm availability and purchase arrangements with the seller using the options provided.' },
  { icon: ShieldCheck, title: 'Review payment conditions', text: 'For eligible transactions, use the supported escrow-style payment option and read the displayed amount, fees, release conditions and dispute process before confirming.' },
];

export default function HowItWorksPage() {
  return <main className="bg-white">
    <section className="bg-[#082b25] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-24 lg:pt-44"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">How HANDLY works</p><h1 className="mt-6 max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">One marketplace for finding services and discovering local businesses.</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed text-emerald-50/80">HANDLY brings service providers, business profiles and product listings together. Here is how the live marketplace is designed to help customers and sellers connect.</p></div></section>
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8"><div className="grid gap-6 md:grid-cols-2">{paths.map((item,index)=>{const Icon=item.icon;return <article key={item.title} className="rounded-3xl border border-gray-200 p-8"><div className="flex items-center justify-between"><span className="text-sm font-bold text-emerald-700">0{index+1}</span><div className="rounded-xl bg-emerald-50 p-3 text-emerald-700"><Icon size={23}/></div></div><h2 className="mt-6 text-2xl font-bold">{item.title}</h2><p className="mt-3 leading-relaxed text-gray-600">{item.text}</p></article>})}</div></section>
    <section className="bg-gray-50 py-20"><div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8"><div><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">For providers and businesses</p><h2 className="mt-4 text-3xl font-bold tracking-tight">Present what you do and make it easier to be discovered.</h2><p className="mt-5 leading-relaxed text-gray-600">Service providers can create a profile describing their skills and service areas. Businesses can set up a business presence, showcase services and publish product listings. Keep details, availability and prices accurate.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/workers" className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white">For service providers <ArrowRight size={16}/></Link><Link href="/businesses" className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-800">For businesses <ArrowRight size={16}/></Link></div></div><div className="rounded-3xl bg-white p-8"><MapPin size={25} className="text-emerald-700"/><h3 className="mt-5 text-xl font-bold">Designed around local discovery</h3><p className="mt-3 leading-relaxed text-gray-600">People can use categories and selected locations to find relevant providers and businesses. Actual results depend on the listings and provider supply available in each area.</p></div></div></section>
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8"><div className="rounded-3xl bg-emerald-50 p-8 sm:p-12"><h2 className="text-3xl font-bold tracking-tight">More services are planned.</h2><p className="mt-4 max-w-2xl leading-relaxed text-gray-700">HANDLY Ride, HANDLY Logistics, HANDLY Housing and HANDLY Pay are planned modules. They are not currently available as live services.</p><Link href="/roadmap" className="mt-7 inline-flex items-center gap-2 font-semibold text-emerald-900">See what is coming soon <ArrowRight size={17}/></Link></div></section>
  </main>;
}
