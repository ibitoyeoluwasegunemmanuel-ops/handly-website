import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import { getFAQSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'HANDLY FAQs | Services, Businesses, Products and Payments',
  description: 'Answers about HANDLY’s live service-provider and business marketplace, product listings, nearby discovery, escrow-supported payments and planned ecosystem modules.',
  alternates: { canonical: '/faq' },
};

const sections = [
  { title: 'About HANDLY', items: [
    { q: 'What is HANDLY?', a: 'HANDLY is a Nigerian-first digital marketplace where people can discover service providers, explore local businesses and browse products listed by businesses. The wider ecosystem is planned to expand in stages.' },
    { q: 'What is available on HANDLY today?', a: 'The current focus is the service-provider marketplace and the business marketplace. Businesses can present what they do and list products. Nearby discovery and escrow-supported payment flows are key parts of the current experience for eligible transactions.' },
    { q: 'Is HANDLY available across Africa?', a: 'HANDLY is being built with a wider African opportunity in view, starting from Nigeria. Availability depends on the services and supply in each location; do not assume every category is available in every city.' },
  ]},
  { title: 'For customers', items: [
    { q: 'How do I find a service provider?', a: 'Choose the service you need, explore available provider profiles around your selected location, review the information shown and contact or request a provider through the available app flow.' },
    { q: 'Can I discover businesses and buy products?', a: 'Yes. HANDLY’s business marketplace lets businesses present their offerings and list products for customers to discover. Check each listing for its description, price, seller information and the available way to complete a purchase.' },
    { q: 'How does escrow-supported payment work?', a: 'For eligible transactions, HANDLY supports an escrow-style payment flow intended to make payment and completion expectations clearer. The exact hold, release, refund and dispute conditions depend on the transaction terms shown in the app. Read those terms before paying.' },
  ]},
  { title: 'For service providers and businesses', items: [
    { q: 'How can I join as a service provider?', a: 'Create an account and select the service-provider role. Complete the information and any verification steps requested in the app, then keep your skills, service area and availability details current.' },
    { q: 'Can my business list both services and products?', a: 'Yes. A business can use its profile to explain its services and showcase products. Product details should be accurate and include clear photos, descriptions and prices where requested.' },
    { q: 'Can one person use HANDLY in more than one way?', a: 'HANDLY’s product direction supports people using one account for customer activity and additional approved roles, such as service provider or business. Access to role-specific tools depends on onboarding and permissions.' },
  ]},
  { title: 'Planned services', items: [
    { q: 'Are Ride, Logistics, Housing and Pay live now?', a: 'No. HANDLY Ride, HANDLY Logistics, HANDLY Housing and HANDLY Pay are planned modules. They are marked as coming soon and should not be treated as available services until HANDLY announces their launch.' },
    { q: 'When will the planned modules launch?', a: 'No public launch dates are being promised here. Availability will depend on product readiness, operating partners, security and applicable regulatory requirements.' },
  ]},
];

export default function FAQPage() {
  const faqSchema = getFAQSchema(sections.flatMap(section => section.items).map(item => ({ question: item.q, answer: item.a })));
  return <main className="bg-white"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /><section className="px-6 pb-14 pt-36 lg:px-8 lg:pt-44"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">Help centre</p><h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl">Questions about HANDLY.</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">Understand what is live today, how the marketplace works and which services are still planned.</p></div></section><section className="mx-auto max-w-4xl px-6 pb-24 lg:px-8">{sections.map(section=><div key={section.title} className="mb-14"><h2 className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">{section.title}</h2><div className="divide-y divide-gray-200 border-y border-gray-200">{section.items.map(item=><details key={item.q} className="group py-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-gray-900 [&::-webkit-details-marker]:hidden"><span>{item.q}</span><Plus size={20} className="shrink-0 text-gray-400 transition-transform group-open:rotate-45"/></summary><p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-gray-600">{item.a}</p></details>)}</div></div>)}<div className="rounded-2xl bg-emerald-50 p-7"><h2 className="text-xl font-bold">Need more help?</h2><p className="mt-2 text-sm leading-relaxed text-gray-600">Contact the HANDLY team for questions about accounts, listings, payments or support.</p><Link href="/contact" className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-800">Contact support <ArrowRight size={17}/></Link></div></section></main>;
}
