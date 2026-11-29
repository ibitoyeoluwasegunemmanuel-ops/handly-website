import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Building2, CarFront, Check, Handshake, House, Search, ShieldCheck, Sparkles, Truck, Users, WalletCards, Wrench } from 'lucide-react';

const APP_STORE_URL = 'https://apps.apple.com/ng/app/handly-app/id6778122913';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.handly.app';

const audiences = [
 { number: '01', title: 'Customers', text: 'Find a professional, book a service or post a job and compare the people who respond.', href: '/customers', action: 'Find a service', icon: Search },
 { number: '02', title: 'Professionals', text: 'Put your skills to work, build your profile and connect with people who need your service.', href: '/workers', action: 'Offer your services', icon: Wrench },
 { number: '03', title: 'Businesses', text: 'Give your business a place to be discovered and connect with a wider customer network.', href: '/businesses', action: 'Grow your business', icon: Building2 },
 { number: '04', title: 'Partners', text: 'Collaborate with HANDLY while continuing to operate under your own business or personal brand.', href: '/#partnerships', action: 'Explore partnerships', icon: Handshake },
];
const categories = [
 { name: 'Home & skilled services', detail: 'Repairs, maintenance and everyday help', icon: House },
 { name: 'Fashion & beauty', detail: 'Personal care, style and creative skills', icon: Sparkles },
 { name: 'Technology & digital', detail: 'Technical, creative and digital expertise', icon: BriefcaseBusiness },
 { name: 'Retail & business', detail: 'Local businesses, trade and consulting', icon: Building2 },
];
const productSteps = [
 { title: 'Choose how to hire', copy: 'Book now for a direct match, or post a job and let professionals apply.' },
 { title: 'Connect and agree', copy: 'Review the available details, communicate and agree on the work.' },
 { title: 'Get the work done', copy: 'Follow the job through the app and complete the experience.' },
];
const futureEcosystem = [
 { title: 'Logistics & delivery', description: 'Connect with independent logistics operators and delivery partners.', icon: Truck },
 { title: 'Mobility & transport', description: 'A wider network for transport and mobility opportunities.', icon: CarFront },
 { title: 'Housing', description: 'Explore future property, rentals and short-stay services.', icon: House },
 { title: 'Emergency support', description: 'A future connection point for nearby emergency and safety services.', icon: ShieldCheck },
];

export default function Home() {
 return (
  <div className="overflow-hidden bg-white">
   <section className="hero-surface relative">
    <div className="hero-orb hero-orb-one" />
    <div className="hero-orb hero-orb-two" />
    <div className="relative mx-auto grid min-h-[690px] max-w-[1440px] items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24 lg:pt-36 xl:px-12">
     <div className="relative z-10 max-w-[700px]">
      <div className="eyebrow-pill animate-fade-up"><span className="h-2 w-2 rounded-full bg-[#9cf36b]" />One growing service and opportunity ecosystem</div>
      <h1 className="mt-8 max-w-[760px] text-[clamp(3.2rem,7.4vw,6.9rem)] font-extrabold leading-[0.96] tracking-[-0.075em] text-white animate-fade-up animation-delay-100">
       One platform.<span className="block text-[#b8f28a]">More ways</span><span className="block">to get things done.</span>
      </h1>
      <p className="mt-7 max-w-[590px] text-base leading-8 text-white/72 sm:text-lg animate-fade-up animation-delay-200">
       HANDLY brings customers, skilled professionals, businesses and partners together—making it easier to find help, offer services and build new opportunities.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row animate-fade-up animation-delay-300">
       <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="button-lime">Explore the HANDLY app <ArrowUpRight size={18} /></a>
       <Link href="/how-it-works" className="button-glass">See how it works <ArrowRight size={17} /></Link>
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-7 text-sm text-white/60">
       <span className="inline-flex items-center gap-2"><BadgeCheck size={17} className="text-[#b8f28a]" /> Customer and professional journeys</span>
       <span className="inline-flex items-center gap-2"><WalletCards size={17} className="text-[#b8f28a]" /> App-based service experience</span>
      </div>
     </div>
     <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-4">
      <div className="absolute -inset-8 rounded-[3rem] bg-[#4ce6a4]/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-[2.3rem] border border-white/20 bg-[#eaf3ee] p-3 shadow-[0_35px_100px_rgba(0,0,0,0.32)] sm:p-4">
       <div className="flex items-center justify-between rounded-t-[1.6rem] bg-white px-5 py-4">
        <div className="flex items-center gap-2.5"><Image src="/images/handly-mark.webp" alt="" width={32} height={32} className="h-8 w-8 rounded-lg" /><span className="text-sm font-extrabold tracking-tight text-[#073d33]">HANDLY</span></div>
        <span className="rounded-full bg-[#e9f8ee] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.13em] text-[#08714f]">The app</span>
       </div>
       <div className="relative overflow-hidden bg-[#f4f7f5]">
        <Image src="/images/app-find-workers.webp" alt="HANDLY app feature showing how customers can find professionals and book services" width={300} height={650} priority className="mx-auto h-auto max-h-[570px] w-auto max-w-full object-contain" />
       </div>
       <div className="flex items-center justify-between rounded-b-[1.6rem] bg-white px-5 py-4">
        <div><p className="text-xs font-bold text-[#0a3e32]">Find help. Make progress.</p><p className="mt-1 text-[11px] text-[#75867f]">A clearer way to connect.</p></div>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0e6b55] text-white"><ArrowUpRight size={19} /></span>
       </div>
      </div>
      <div className="float-card absolute -left-6 top-[22%] hidden rounded-2xl border border-white/60 bg-white/95 p-4 shadow-xl sm:block">
       <span className="flex items-center gap-2 text-xs font-bold text-[#0c5944]"><Check size={15} /> Book or post a job</span><p className="mt-1 text-[11px] text-slate-500">Choose the way that works for you.</p>
      </div>
      <div className="float-card float-card-delay absolute -bottom-5 -right-3 hidden max-w-[205px] rounded-2xl bg-[#baf28a] p-4 shadow-xl sm:block">
       <p className="text-xs font-extrabold text-[#073d33]">A network built around people</p><p className="mt-1 text-[11px] leading-5 text-[#245544]">Customers, professionals, businesses and partners.</p>
      </div>
     </div>
    </div>
    <div className="relative mx-auto max-w-[1440px] px-5 pb-9 sm:px-8 xl:px-12">
     <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-[11px] font-bold uppercase tracking-[0.19em] text-white/50">
      <span>Find services</span><span className="hidden text-[#9cf36b] sm:inline">/</span><span>Offer skills</span><span className="hidden text-[#9cf36b] sm:inline">/</span><span>Grow a business</span><span className="hidden text-[#9cf36b] sm:inline">/</span><span>Build partnerships</span>
     </div>
    </div>
   </section>

   <section className="relative z-10 mx-auto -mt-1 max-w-[1440px] px-5 py-20 sm:px-8 lg:py-28 xl:px-12">
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
     <div><p className="section-kicker">A place to start</p><h2 className="section-title mt-4 max-w-[530px]">Different needs. One connected experience.</h2></div>
     <p className="max-w-[550px] text-base leading-8 text-[#65776f] lg:justify-self-end">Whether you need a service, have a skill to offer, run a business or want to collaborate, there is a place to begin with HANDLY.</p>
    </div>
    <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
     {audiences.map((item) => {
      const Icon = item.icon;
      return <Link key={item.number} href={item.href} className="audience-card group">
       <div className="flex items-center justify-between"><span className="text-[11px] font-extrabold tracking-[0.18em] text-[#97a89f]">{item.number}</span><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f4ec] text-[#0e6b55] transition-all duration-300 group-hover:bg-[#0e6b55] group-hover:text-white"><Icon size={21} /></span></div>
       <h3 className="mt-9 text-[22px] font-bold tracking-[-0.04em] text-[#0a3028]">{item.title}</h3>
       <p className="mt-3 min-h-[78px] text-[14px] leading-7 text-[#6d7d75]">{item.text}</p>
       <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0e6b55]">{item.action}<ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
      </Link>;
     })}
    </div>
   </section>

   <section className="bg-[#f3f8f4] py-20 lg:py-28">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
     <div className="grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
      <div><p className="section-kicker">Explore the possibilities</p><h2 className="section-title mt-4">Skills, services and businesses all have a place here.</h2><p className="mt-6 max-w-[500px] text-base leading-8 text-[#6a7c72]">HANDLY is designed to bring different service needs and professional capabilities into one connected network. Discover the categories available in the app.</p><Link href="/customers" className="button-green mt-8">Explore services <ArrowRight size={17} /></Link></div>
      <div className="grid gap-3 sm:grid-cols-2">
       {categories.map((category, index) => {
        const Icon = category.icon;
        return <Link key={category.name} href="/customers" className={'category-tile ' + (index === 0 ? 'sm:col-span-2' : '')}>
         <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0e6b55] shadow-sm"><Icon size={22} /></span>
         <div className="mt-7 flex items-start justify-between gap-4"><div><h3 className="text-[17px] font-bold text-[#113c2f]">{category.name}</h3><p className="mt-2 text-sm leading-6 text-[#75867d]">{category.detail}</p></div><ArrowUpRight size={17} className="mt-1 shrink-0 text-[#0e6b55]" /></div>
        </Link>;
       })}
      </div>
     </div>
    </div>
   </section>

   <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:py-28 xl:px-12">
    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
     <div className="relative mx-auto max-w-[440px]">
      <div className="absolute -inset-8 rounded-full bg-[#c8efd4] blur-3xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-[#e2ece5] bg-white p-3 shadow-[0_25px_65px_rgba(5,57,42,0.12)]">
       <Image src="/images/app-join-handly.webp" alt="HANDLY account creation experience showing customer, service provider, business and partner account options" width={300} height={650} className="mx-auto h-auto max-h-[610px] w-auto object-contain" />
      </div>
     </div>
     <div className="max-w-[630px]"><p className="section-kicker">Getting started</p><h2 className="section-title mt-4">Join the network in the way that fits you.</h2><p className="mt-6 text-base leading-8 text-[#65776f]">Start with the account type that matches what you want to do. Customers can find help, professionals can offer services, businesses can reach customers and partners can explore collaboration.</p>
      <div className="mt-9 space-y-5">
       {productSteps.map((step, index) => <div key={step.title} className="flex gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e4f3e9] text-xs font-extrabold text-[#0e6b55]">{String(index + 1).padStart(2, '0')}</span>
        <div><h3 className="text-[15px] font-bold text-[#173c30]">{step.title}</h3><p className="mt-1 text-sm leading-6 text-[#77867f]">{step.copy}</p></div>
       </div>)}
      </div>
      <Link href="/how-it-works" className="button-green mt-9">How HANDLY works <ArrowRight size={17} /></Link>
     </div>
    </div>
   </section>

   <section className="bg-[#052f27] py-20 text-white lg:py-28">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
     <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
      <div><p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#b8f28a]">Beyond the marketplace</p><h2 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-[-0.06em] sm:text-5xl">A wider ecosystem is taking shape.</h2><p className="mt-6 max-w-[450px] text-base leading-8 text-white/65">We are building relationships across more everyday needs. Some areas are still in development and will be introduced as they become available.</p><span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#b8f28a]">The HANDLY roadmap <ArrowDownRight size={17} /></span></div>
      <div className="grid gap-3 sm:grid-cols-2">
       {futureEcosystem.map((item) => {
        const Icon = item.icon;
        return <div key={item.title} className="future-card">
         <div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#b8f28a]"><Icon size={21} /></span><span className="rounded-full border border-[#b8f28a]/35 px-3 py-1 text-[9px] font-extrabold uppercase tracking-[0.13em] text-[#c7f4a5]">Coming soon</span></div>
         <h3 className="mt-7 text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-white/60">{item.description}</p>
        </div>;
       })}
      </div>
     </div>
    </div>
   </section>

   <section id="partnerships" className="scroll-mt-24 bg-[#eff7ef] py-20 lg:py-28">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-12">
     <div className="overflow-hidden rounded-[2.5rem] bg-[#b9f188]">
      <div className="grid gap-10 px-7 py-10 sm:px-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-16 lg:py-14">
       <div><p className="text-[11px] font-extrabold uppercase tracking-[0.19em] text-[#275b3a]">Work with HANDLY</p><h2 className="mt-5 max-w-[580px] text-4xl font-extrabold leading-[1.05] tracking-[-0.06em] text-[#073d33] sm:text-5xl">Let’s build opportunities together.</h2><p className="mt-5 max-w-[530px] text-base leading-8 text-[#315d43]">We welcome individuals, creators, employers, independent businesses, logistics operators and strategic organisations interested in collaborating with HANDLY.</p><Link href="/contact?topic=partnership" className="button-dark mt-8">Discuss a partnership <ArrowUpRight size={17} /></Link></div>
       <div className="grid gap-3 sm:grid-cols-2">
        {['Independent businesses', 'Creators & ambassadors', 'Employers & recruiters', 'Logistics operators', 'Technology collaborators', 'Institutional partners'].map((name) => <div key={name} className="flex items-center gap-3 rounded-2xl border border-[#2e774b]/15 bg-white/45 px-4 py-4 text-sm font-bold text-[#16432e]"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0e6b55] text-white"><Check size={14} /></span>{name}</div>)}
       </div>
      </div>
     </div>
    </div>
   </section>

   <section className="relative overflow-hidden bg-white py-20 lg:py-28">
    <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#def5e4] blur-3xl" />
    <div className="relative mx-auto flex max-w-[1440px] flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between xl:px-12">
     <div className="max-w-[650px]"><p className="section-kicker">Take HANDLY with you</p><h2 className="section-title mt-4">Your next connection starts here.</h2><p className="mt-5 text-base leading-8 text-[#6a7c72]">Explore the HANDLY mobile app and choose how you want to connect with the network.</p></div>
     <div className="flex flex-col gap-3 sm:flex-row"><a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="button-dark">Get it on Google Play <ArrowUpRight size={17} /></a><a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="button-outline">Download on the App Store <ArrowUpRight size={17} /></a></div>
    </div>
   </section>
  </div>
 );
}
