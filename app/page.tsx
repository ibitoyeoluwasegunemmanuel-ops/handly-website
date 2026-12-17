import Link from 'next/link';
import { ArrowRight, MapPin, Package, ShieldCheck, ShoppingBag, Store, Wrench } from 'lucide-react';

const appStoreUrl = 'https://apps.apple.com/us/app/handly-app/id6778122913';
const futureModules = [
  { name: 'HANDLY Ride', description: 'A planned mobility experience for getting around.', href: '/ride', icon: '🚘' },
  { name: 'HANDLY Logistics', description: 'A planned delivery network for parcels and goods.', href: '/logistics', icon: '📦' },
  { name: 'HANDLY Housing', description: 'A planned property and residential rental experience.', href: '/housing', icon: '🏠' },
  { name: 'HANDLY Pay', description: 'A planned payments and everyday bill-services layer.', href: '/pay', icon: '💳' },
];
const liveFeatures = [
  { icon: Wrench, title: 'Service providers', description: 'Discover people offering practical skills and professional services.' },
  { icon: Store, title: 'Local businesses', description: 'Explore shops, vendors and businesses across everyday categories.' },
  { icon: ShoppingBag, title: 'Product listings', description: 'Businesses can showcase products with photos, descriptions and prices.' },
  { icon: MapPin, title: 'Nearby discovery', description: 'Find providers and businesses around your selected location.' },
  { icon: ShieldCheck, title: 'Escrow-supported payments', description: 'Eligible transactions can use an escrow-style payment flow with clearer payment and completion expectations.' },
];

export const metadata = {
  title: 'HANDLY | Discover Local Services, Businesses and Products',
  description: 'Find service providers near you, discover local businesses and browse products on HANDLY. A growing Nigerian marketplace built around nearby discovery and escrow-supported transactions.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <main className="bg-white text-gray-900">
      <section className="relative overflow-hidden bg-[#082b25] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(52,211,153,0.22),transparent_32%),radial-gradient(circle_at_10%_90%,rgba(16,185,129,0.14),transparent_30%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-32 lg:pt-44">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200/25 bg-emerald-200/10 px-4 py-2 text-sm font-semibold text-emerald-100"><span className="h-2 w-2 rounded-full bg-emerald-300" />Live now: Services and Businesses</div>
            <h1 className="text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">Find help. Discover businesses. Buy from local sellers.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-emerald-50/80 sm:text-xl">HANDLY brings service providers, businesses and product listings into one easy-to-explore marketplace—starting in Nigeria and designed to grow across Africa.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/services" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-[#082b25]">Explore services <ArrowRight size={18} /></Link>
              <Link href="/businesses" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white hover:bg-white/10">Explore businesses</Link>
            </div>
            <p className="mt-6 text-sm text-emerald-100/65">Ride, Logistics, Housing and Pay are planned modules—not currently advertised as live services.</p>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md rounded-[2rem] border border-white/15 bg-white/[0.08] p-5 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 pb-4"><div><p className="text-sm text-emerald-100/70">Explore HANDLY</p><p className="mt-1 text-lg font-bold">What are you looking for?</p></div><div className="rounded-2xl bg-emerald-300/15 p-3 text-emerald-200"><MapPin size={23} /></div></div>
              <div className="mt-5 space-y-3">
                <Link href="/services" className="flex items-center gap-4 rounded-2xl bg-white p-4 text-gray-900 hover:-translate-y-0.5"><span className="rounded-xl bg-emerald-50 p-3 text-emerald-700"><Wrench size={22} /></span><span className="flex-1"><strong className="block">Service providers</strong><small className="text-gray-500">Find skilled help nearby</small></span><ArrowRight size={18} className="text-gray-400" /></Link>
                <Link href="/businesses" className="flex items-center gap-4 rounded-2xl bg-white p-4 text-gray-900 hover:-translate-y-0.5"><span className="rounded-xl bg-amber-50 p-3 text-amber-700"><ShoppingBag size={22} /></span><span className="flex-1"><strong className="block">Businesses and products</strong><small className="text-gray-500">Discover shops, sellers and offers</small></span><ArrowRight size={18} className="text-gray-400" /></Link>
                <div className="rounded-2xl border border-dashed border-white/25 p-4"><p className="text-sm font-semibold text-emerald-100">One growing ecosystem</p><p className="mt-1 text-sm leading-relaxed text-white/65">More everyday services are planned. We’ll show each one clearly as it becomes available.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">Available today</p><h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">The two marketplace experiences HANDLY is focused on now.</h2><p className="mt-5 text-lg leading-relaxed text-gray-600">Start with the things people and businesses need every day: finding service providers and making local businesses easier to discover.</p></div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-gray-200 p-8"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Wrench size={24} /></div><h3 className="mt-6 text-2xl font-bold">Service providers</h3><p className="mt-3 leading-relaxed text-gray-600">Find skilled people for home, personal and professional tasks. Providers can present their skills, service areas and experience; customers can discover options and make informed decisions.</p><Link href="/services" className="mt-6 inline-flex items-center gap-2 font-semibold text-emerald-700">Explore services <ArrowRight size={17} /></Link></article>
          <article className="rounded-3xl border border-gray-200 p-8"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><Store size={24} /></div><h3 className="mt-6 text-2xl font-bold">Businesses and products</h3><p className="mt-3 leading-relaxed text-gray-600">Discover businesses across different categories. Owners can create a presence, showcase services and list products for customers to find—similar to a local online classifieds marketplace.</p><Link href="/businesses" className="mt-6 inline-flex items-center gap-2 font-semibold text-emerald-700">Explore businesses <ArrowRight size={17} /></Link></article>
        </div>
      </section>

      <section className="bg-gray-50 py-20"><div className="mx-auto max-w-7xl px-6 lg:px-8"><div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">How HANDLY helps</p><h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Discovery and transactions in one marketplace.</h2></div><div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{liveFeatures.map((feature,index)=>{const Icon=feature.icon;return <div key={feature.title} className="rounded-2xl bg-white p-7"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon size={22}/></div><p className="mt-5 text-xs font-bold uppercase tracking-wider text-gray-400">0{index+1}</p><h3 className="mt-2 text-lg font-bold">{feature.title}</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">{feature.description}</p></div>})}</div><p className="mt-7 max-w-4xl text-sm leading-relaxed text-gray-500">Payment availability and escrow handling can depend on the transaction type and the payment flow shown in the app. Review the displayed terms before confirming a transaction.</p></div></section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">The wider HANDLY vision</p><h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">More connected services, introduced in stages.</h2><p className="mt-4 text-gray-600">These are planned parts of the ecosystem. They are not presented as available today.</p></div><Link href="/roadmap" className="inline-flex items-center gap-2 font-semibold text-emerald-700">View the roadmap <ArrowRight size={17}/></Link></div><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{futureModules.map(module=><Link key={module.name} href={module.href} className="rounded-2xl border border-gray-200 p-6 transition hover:border-emerald-300 hover:shadow-sm"><div className="flex items-center justify-between"><span className="text-2xl">{module.icon}</span><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">Coming soon</span></div><h3 className="mt-5 font-bold">{module.name}</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">{module.description}</p></Link>)}</div></section>

      <section className="bg-[#082b25] py-20 text-white"><div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8"><div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">Built from a practical starting point</p><h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">A bigger vision, built one useful service at a time.</h2><p className="mt-5 leading-relaxed text-emerald-50/75">HANDLY was founded by Ibitoye Oluwasegun Emmanuel. The product is being developed around a simple principle: make it easier for people to find services and businesses, and make it easier for local providers and sellers to be discovered.</p><Link href="/founder" className="mt-6 inline-flex items-center gap-2 font-semibold text-white hover:text-emerald-200">Read the founder story <ArrowRight size={17}/></Link></div><div className="flex flex-col gap-3 sm:flex-row lg:flex-col"><Link href="/waitlist" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#082b25]">Create an account <ArrowRight size={17}/></Link><a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white hover:bg-white/10">View on the App Store</a></div></div></section>
    </main>
  );
}
