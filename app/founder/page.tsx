import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness, GraduationCap, Lightbulb, MapPinned } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Ibitoye Oluwasegun Emmanuel | Founder of HANDLY',
  description: 'Meet Ibitoye Oluwasegun Emmanuel, the founder of HANDLY, and learn about the professional experiences and product vision behind the Nigerian services and local-commerce marketplace.',
  alternates: { canonical: '/founder' },
};

export default function FounderPage() {
  return <main className="bg-white">
    <section className="bg-[#082b25] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-24 lg:pt-44"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">Founder</p><div className="mt-6 max-w-4xl"><h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">Building practical digital products for everyday African needs.</h1><p className="mt-7 max-w-3xl text-lg leading-relaxed text-emerald-50/80">Ibitoye Oluwasegun Emmanuel is a Nigerian technology entrepreneur and product builder. HANDLY is one of his founder-led projects: a marketplace connecting customers with service providers, businesses and product sellers.</p></div><p className="mt-8 text-sm font-semibold text-emerald-100">Ibitoye Oluwasegun Emmanuel · Founder, HANDLY</p></div></section>
    <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1fr_0.75fr] lg:px-8">
      <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">The path behind the product</p><h2 className="mt-4 text-3xl font-bold tracking-tight">A background shaped by planning, financial operations and product development.</h2>
        <div className="mt-7 space-y-5 text-base leading-relaxed text-gray-600">
          <p>Ibitoye’s academic background is in Urban and Regional Planning. He completed his National Diploma and Higher National Diploma in the discipline and is continuing his BSc studies. The field encourages structured thinking about people, places, access and how systems work together.</p>
          <p>His professional experience also includes customer-facing banking and branch operations. He has worked in transaction and teller roles, ATM custody and sales support at Polaris Bank, Ecobank and Guaranty Trust Bank. That experience brought him close to the practical side of financial services, customer needs and operational processes.</p>
          <p>Alongside this work, he has pursued digital product development—turning ideas into product requirements, coordinating development work and shaping user journeys across technology projects. His wider portfolio includes initiatives in payments, social commerce, caregiver support, fleet technology and digital media.</p>
          <p>HANDLY reflects that product-building approach. Rather than presenting every part of the long-term vision as already launched, the platform is being developed in stages. The current focus is on service-provider discovery and local businesses that can showcase services and list products.</p>
        </div>
      </div>
      <aside className="rounded-3xl bg-gray-50 p-8">
        <h3 className="text-xl font-bold">Professional background</h3>
        <div className="mt-7 space-y-6">
          <div className="flex gap-4"><span className="rounded-xl bg-white p-3 text-emerald-700"><GraduationCap size={22}/></span><div><p className="font-semibold">Urban and Regional Planning</p><p className="mt-1 text-sm text-gray-500">ND and HND completed; BSc studies in progress.</p></div></div>
          <div className="flex gap-4"><span className="rounded-xl bg-white p-3 text-emerald-700"><BriefcaseBusiness size={22}/></span><div><p className="font-semibold">Banking operations</p><p className="mt-1 text-sm text-gray-500">Experience across Polaris Bank, Ecobank and GTBank.</p></div></div>
          <div className="flex gap-4"><span className="rounded-xl bg-white p-3 text-emerald-700"><Lightbulb size={22}/></span><div><p className="font-semibold">Digital product building</p><p className="mt-1 text-sm text-gray-500">Product planning, requirements, user journeys and development coordination.</p></div></div>
          <div className="flex gap-4"><span className="rounded-xl bg-white p-3 text-emerald-700"><MapPinned size={22}/></span><div><p className="font-semibold">Nigeria-first perspective</p><p className="mt-1 text-sm text-gray-500">Building for local realities, with a wider African opportunity in view.</p></div></div>
        </div>
      </aside>
    </section>
    <section className="bg-emerald-50 py-20"><div className="mx-auto max-w-7xl px-6 lg:px-8"><div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-800">The founder’s approach</p><h2 className="mt-4 text-3xl font-bold tracking-tight">Start with what is useful. Expand when it is ready.</h2><p className="mt-5 leading-relaxed text-gray-700">The goal is not to announce a super-app and leave the details unclear. The goal is to build a dependable foundation, learn from real customer and business use, and introduce additional services only when the product, operations and partnerships can support them.</p><Link href="/roadmap" className="mt-7 inline-flex items-center gap-2 font-semibold text-emerald-900">See HANDLY’s roadmap <ArrowRight size={17}/></Link></div></div></section>
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8"><div className="rounded-3xl bg-[#082b25] p-8 text-white sm:p-12"><h2 className="text-3xl font-bold">Explore what is being built.</h2><p className="mt-4 max-w-2xl leading-relaxed text-emerald-50/75">HANDLY is currently focused on its service-provider and business marketplace, with further modules planned for later phases.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#082b25]">Explore HANDLY <ArrowRight size={17}/></Link><Link href="/contact" className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 font-semibold text-white">Contact the team</Link></div></div></section>
  </main>;
}
