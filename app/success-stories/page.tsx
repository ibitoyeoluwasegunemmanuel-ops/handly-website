import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'How HANDLY Helps – Illustrative Use Cases',
  description: 'Examples of how customers, skilled workers and businesses can use HANDLY.',
};

const examples = [
  {
    title: 'An electrician finding more customers',
    role: 'Skilled worker',
    location: 'Illustrative example',
    description: 'An independent electrician creates a profile, lists services and service areas, responds to relevant job requests, and builds a reputation through completed work and customer reviews.',
    outcome: 'A clearer way to get discovered and manage incoming work',
  },
  {
    title: 'A cleaner building repeat business',
    role: 'Skilled worker',
    location: 'Illustrative example',
    description: 'A home-cleaning professional shares availability, reviews job details before accepting, and uses customer feedback to improve their profile and service.',
    outcome: 'A more organised way to win and manage bookings',
  },
  {
    title: 'A customer comparing service offers',
    role: 'Customer',
    location: 'Illustrative example',
    description: 'A customer describes a plumbing or repair job, reviews responses from available professionals, and compares the details before choosing who to hire.',
    outcome: 'More information before making a hiring decision',
  },
  {
    title: 'A small business reaching new clients',
    role: 'Business',
    location: 'Illustrative example',
    description: 'A local service business presents its offerings and contact information so potential customers can discover the business and enquire.',
    outcome: 'An additional channel for discovery and enquiries',
  },
  {
    title: 'A technician showcasing specialist skills',
    role: 'Skilled worker',
    location: 'Illustrative example',
    description: 'A technician adds service categories, work samples and relevant experience to help customers understand the work they can take on.',
    outcome: 'A profile that communicates skills and experience',
  },
  {
    title: 'A customer planning a home project',
    role: 'Customer',
    location: 'Illustrative example',
    description: 'A customer posts a planned home project, reviews proposals and discusses the scope with a professional before agreeing on the work.',
    outcome: 'A more structured way to organise planned work',
  },
];

export default function SuccessStoriesPage() {
  return (
    <div className="bg-white">
      <section className="pt-40 pb-16 lg:pt-48">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-handly-600 uppercase tracking-widest mb-6">How HANDLY helps</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-8">
              Practical ways to find and provide services.
            </h1>
            <p className="text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl">
              Explore examples of how customers, skilled workers and businesses can use HANDLY.
            </p>
            <p className="text-sm text-gray-500 mt-6 border-l-2 border-handly-500 pl-4">
              Transparency note: these are illustrative product scenarios, not verified customer testimonials, named users, earnings claims or measured platform results.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {examples.map((example) => (
              <article key={example.title} className="rounded-3xl border border-gray-900/10 p-8 flex flex-col">
                <p className="text-xs font-semibold text-handly-600 uppercase tracking-widest mb-4">{example.role}</p>
                <h2 className="text-xl font-bold text-gray-900 mb-4">{example.title}</h2>
                <p className="text-[15px] text-gray-500 leading-relaxed flex-1">{example.description}</p>
                <div className="mt-7 pt-6 border-t border-gray-900/5">
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Potential benefit</p>
                  <p className="text-sm font-semibold text-gray-800">{example.outcome}</p>
                  <p className="text-xs text-gray-400 mt-3">{example.location}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-handly-900 px-8 py-20 sm:px-16 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-handly-800 via-handly-900 to-[#031a17]" />
            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6">
                Explore HANDLY.
              </h2>
              <p className="text-lg text-handly-100/80 mb-10">
                See how the platform can help you find services or connect with customers.
              </p>
              <Link
                href="/waitlist"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-gray-900 rounded-full font-semibold hover:bg-handly-50 transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-black/10"
              >
                Get early access
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
