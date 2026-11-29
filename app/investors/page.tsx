import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Investors – HANDLY',
  description: 'Join us in transforming work across Africa. Explore investment opportunities with HANDLY.',
};

export default function InvestorsPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="pt-40 pb-24 lg:pt-48 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-handly-600 uppercase tracking-widest mb-6">Investor Relations</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-8">
              Building a better way to find and deliver local services.
            </h1>
            <p className="text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mb-10">
              HANDLY is building a two-sided marketplace that helps people find trusted local service providers. We are opening conversations with strategic investors and partners.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-handly-600 text-white rounded-full font-semibold hover:bg-handly-700 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              Request the Deck
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Current status */}
      <section className="py-20 border-y border-gray-900/5 bg-gray-50/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-sm font-semibold text-handly-600 uppercase tracking-widest mb-8">Current status</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              'Mobile app availability: confirm current store status',
              'Android launch in progress',
              'Product development and marketplace operations',
              'Expanding across Nigeria',
              'Seeking strategic investors & partners',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-handly-100 text-handly-700 flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5">✓</span>
                <span className="text-[15px] font-medium text-gray-800">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Market */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-semibold text-handly-600 uppercase tracking-widest mb-4">The opportunity</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
              A large, fragmented services economy.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {[
              { value: '$100B', label: 'Total addressable market', desc: 'Africa\'s services economy, growing 15%+ annually as urbanization accelerates.' },
              { value: '$5B', label: 'Serviceable market', desc: 'Platform-enabled services across our target geographies and verticals.' },
              { value: '$50M', label: 'Revenue at 1% share', desc: 'Our conservative five-year target at just 1% market penetration.' },
            ].map((m) => (
              <div key={m.label}>
                <p className="text-5xl font-bold text-handly-600 tracking-tight mb-4">{m.value}</p>
                <div className="h-px bg-gray-900/10 mb-6" />
                <h3 className="text-lg font-bold text-gray-900 mb-2.5">{m.label}</h3>
                <p className="text-[15px] text-gray-500 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why now */}
      <section className="py-28 bg-gray-50/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-semibold text-handly-600 uppercase tracking-widest mb-4">Why HANDLY</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
              Why this problem matters.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
            {[
              {
                title: 'Local-market opportunity',
                desc: 'No mature competitor is doing this across Africa. We\'re setting the standard while the market is still forming.',
              },
              {
                title: 'Network effects',
                desc: 'Every new worker makes the platform more valuable to customers — and vice versa. Growth compounds on both sides.',
              },
              {
                title: 'Built for the market',
                desc: 'Local payments, verification designed for African context, and a team that lives the problem daily.',
              },
              {
                title: 'Two products in one',
                desc: 'Instant booking for urgent needs, marketplace bidding for planned work. Two demand engines, one supply base.',
              },
            ].map((item, idx) => (
              <div key={item.title} className="flex gap-6">
                <p className="text-sm font-bold text-handly-600 pt-1">{String(idx + 1).padStart(2, '0')}</p>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2.5">{item.title}</h3>
                  <p className="text-[15px] text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-semibold text-handly-600 uppercase tracking-widest mb-4">Roadmap</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
              Where this goes.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
            {[
              { phase: 'Phase 1', title: 'Scale across Nigeria', desc: 'Deepen supply and demand in every major state.' },
              { phase: 'Phase 2', title: 'Expand across Africa', desc: 'Replicate the playbook in new markets.' },
              { phase: 'Phase 3', title: 'AI matching', desc: 'Smarter dispatch, pricing, and quality prediction.' },
              { phase: 'Phase 4', title: 'Business tools', desc: 'Management tools for workers and SMEs.' },
              { phase: 'Phase 5', title: 'Pan-African marketplace', desc: 'The default way Africa hires local services.' },
            ].map((item, idx) => (
              <div key={item.phase}>
                <p className="text-sm font-bold text-handly-600 mb-5">{String(idx + 1).padStart(2, '0')}</p>
                <div className="h-px bg-gray-900/10 mb-7" />
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">{item.phase}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-2.5">{item.title}</h3>
                <p className="text-[14px] text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding approach */}
      <section className="py-28 bg-gray-50/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-handly-600 uppercase tracking-widest mb-4">Funding approach</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">Capital tied to execution.</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-gray-500">
              HANDLY is exploring strategic investment to strengthen the product, improve marketplace
              operations, grow verified customer and worker participation, and expand responsibly.
              Funding amount, valuation, and round structure will be shared directly with qualified
              prospective investors once confirmed.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-handly-900 px-8 py-20 sm:px-16 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-handly-800 via-handly-900 to-[#031a17]" />
            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6">
                Let's talk.
              </h2>
              <p className="text-lg text-handly-100/80 mb-10">
                We're speaking with potential investors and strategic partners. Contact us to discuss the opportunity and request further information.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-gray-900 rounded-full font-semibold hover:bg-handly-50 transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-black/10"
              >
                Schedule a Call
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
