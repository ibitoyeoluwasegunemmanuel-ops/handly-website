import Link from 'next/link';
import { ArrowLeft, Bell, CheckCircle2 } from 'lucide-react';

type ComingSoonPageProps = {
  name: string;
  headline: string;
  description: string;
  plannedFeatures: string[];
  note?: string;
};

export default function ComingSoonPage({ name, headline, description, plannedFeatures, note }: ComingSoonPageProps) {
  return (
    <main className="bg-white">
      <section className="bg-[#082b25] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-24 lg:pt-44">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-emerald-100/75 hover:text-white"><ArrowLeft size={16}/> Back to HANDLY</Link>
          <div className="mt-12 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-amber-200/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-100"><Bell size={14}/> Coming soon</span>
            <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl">{headline}</h1>
            <p className="mt-6 text-lg leading-relaxed text-emerald-50/80">{description}</p>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">Planned HANDLY module</p><h2 className="mt-4 text-3xl font-bold">{name}</h2><p className="mt-4 leading-relaxed text-gray-600">This module is part of the wider HANDLY vision. It is not available for booking or transactions yet. We will publish availability details when the service is ready for launch.</p>{note ? <p className="mt-4 text-sm leading-relaxed text-gray-500">{note}</p> : null}</div>
        <div className="rounded-3xl bg-gray-50 p-8 sm:p-10"><h3 className="text-xl font-bold">What the planned experience may include</h3><ul className="mt-6 space-y-4">{plannedFeatures.map(item=><li key={item} className="flex gap-3 text-gray-700"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-700"/><span className="leading-relaxed">{item}</span></li>)}</ul><Link href="/roadmap" className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-700 hover:text-emerald-900">See the full product roadmap <span aria-hidden="true">→</span></Link></div>
      </section>
    </main>
  );
}
