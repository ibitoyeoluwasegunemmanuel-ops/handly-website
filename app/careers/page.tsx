import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness, Bell, Handshake, Users } from 'lucide-react';

export const metadata: Metadata = {
 title: 'Careers at HANDLY',
 description: 'Explore career opportunities and ways to contribute to the HANDLY ecosystem.',
};

const pathways = [
 { title: 'Full-time roles', text: 'Join the team working on the HANDLY product, operations and growth.', icon: BriefcaseBusiness },
 { title: 'Internships & early careers', text: 'Build practical experience while contributing to meaningful work.', icon: Users },
 { title: 'Independent contributors', text: 'Explore project-based and specialist opportunities with HANDLY.', icon: Handshake },
];

export default function CareersPage() {
 return (
  <div className="bg-white">
   <section className="hero-surface relative overflow-hidden pt-40 pb-20 lg:pt-48 lg:pb-28">
    <div className="hero-orb hero-orb-one" />
    <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
     <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#b8f28a]">Careers at HANDLY</p>
     <h1 className="mt-6 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-[-0.07em] text-white sm:text-6xl lg:text-7xl">Help build a more connected way to work.</h1>
     <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">HANDLY brings customers, skilled professionals and businesses together. We are interested in people who want to help build useful products and real-world opportunities.</p>
     <Link href="/contact?topic=careers" className="button-lime mt-9">Talk to our team <ArrowRight size={17} /></Link>
    </div>
   </section>

   <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:py-24 xl:px-12">
    <div className="max-w-2xl">
     <p className="section-kicker">Ways to contribute</p>
     <h2 className="section-title mt-4">Bring your experience. Help move the work forward.</h2>
    </div>
    <div className="mt-12 grid gap-4 md:grid-cols-3">
     {pathways.map((pathway) => {
      const Icon = pathway.icon;
      return <article key={pathway.title} className="audience-card">
       <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f4ec] text-[#0e6b55]"><Icon size={22} /></span>
       <h3 className="mt-8 text-xl font-bold text-[#0a3028]">{pathway.title}</h3>
       <p className="mt-3 text-sm leading-7 text-[#6d7d75]">{pathway.text}</p>
      </article>;
     })}
    </div>
   </section>

   <section className="bg-[#f3f8f4] py-20 lg:py-24">
    <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
     <div className="rounded-[2rem] border border-[#dce9df] bg-white p-7 shadow-[0_18px_55px_rgba(7,61,51,.06)] sm:p-12">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f4ec] text-[#0e6b55]"><Bell size={22} /></span>
      <p className="section-kicker mt-7">Current vacancies</p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.055em] text-[#0a3028] sm:text-4xl">No published vacancies at the moment.</h2>
      <p className="mt-5 max-w-2xl text-[15px] leading-8 text-[#6d7d75]">We will list opportunities here when they have been confirmed and published by the HANDLY team. We do not want to advertise roles that are not currently open.</p>
      <Link href="/contact?topic=careers" className="button-green mt-8">Register your interest <ArrowRight size={17} /></Link>
      <p className="mt-4 text-xs leading-6 text-[#8a9890]">Submitting an enquiry is not a job application and does not guarantee a vacancy.</p>
     </div>
    </div>
   </section>

   <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:py-24 xl:px-12">
    <div className="flex flex-col gap-7 rounded-[2rem] bg-[#b9f188] px-7 py-10 sm:px-12 lg:flex-row lg:items-center lg:justify-between">
     <div className="max-w-2xl">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.19em] text-[#275b3a]">Work with us</p>
      <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.06em] text-[#073d33] sm:text-4xl">Have a skill or idea that could help HANDLY?</h2>
      <p className="mt-4 text-sm leading-7 text-[#315d43]">Tell us about your experience and the kind of opportunity you are interested in.</p>
     </div>
     <Link href="/contact?topic=careers" className="button-dark shrink-0">Contact HANDLY <ArrowRight size={17} /></Link>
    </div>
   </section>
  </div>
 );
}
