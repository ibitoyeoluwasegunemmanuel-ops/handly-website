import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
const APP_STORE_URL = 'https://apps.apple.com/ng/app/handly-app/id6778122913';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.handly.app';
const columns = [
 { title: 'Discover', links: [{ href: '/customers', label: 'For customers' }, { href: '/workers', label: 'For professionals' }, { href: '/businesses', label: 'For businesses' }, { href: '/how-it-works', label: 'How HANDLY works' }] },
 { title: 'Build with us', links: [{ href: '/#partnerships', label: 'Partnerships' }, { href: '/careers', label: 'Careers' }, { href: '/investors', label: 'Investors' }, { href: '/contact', label: 'Contact the team' }] },
 { title: 'Company', links: [{ href: '/about', label: 'About HANDLY' }, { href: '/faq', label: 'FAQs' }, { href: '/community', label: 'Community' }, { href: '/privacy', label: 'Privacy' }, { href: '/terms', label: 'Terms' }] },
];
export default function Footer() {
 return (
  <footer className="relative overflow-hidden bg-[#042b24] text-white">
   <div className="pointer-events-none absolute -right-36 -top-48 h-[460px] w-[460px] rounded-full border border-white/10" />
   <div className="pointer-events-none absolute -right-16 -top-28 h-[300px] w-[300px] rounded-full border border-white/10" />
   <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-16 sm:px-8 sm:pt-20 xl:px-12">
    <div className="grid gap-14 border-b border-white/15 pb-14 lg:grid-cols-[1.2fr_2fr] lg:gap-20">
     <div className="max-w-sm">
      <Link href="/" className="inline-flex items-center gap-3" aria-label="HANDLY home">
       <Image src="/images/handly-mark.webp" alt="" width={54} height={54} className="h-12 w-12 rounded-[14px] object-contain" />
       <span className="text-2xl font-extrabold tracking-[-0.06em]">HANDLY</span>
      </Link>
      <p className="mt-6 max-w-[310px] text-[15px] leading-7 text-white/65">Connecting people, skilled professionals and businesses through one growing service and opportunity ecosystem.</p>
      <div className="mt-8 flex flex-wrap gap-3">
       <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="footer-store-link">App Store <ArrowUpRight size={15} /></a>
       <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="footer-store-link">Google Play <ArrowUpRight size={15} /></a>
      </div>
     </div>
     <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
      {columns.map((column) => <div key={column.title}>
       <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#a8e7c3]">{column.title}</h2>
       <ul className="mt-5 space-y-4">{column.links.map((link) => <li key={link.href}><Link href={link.href} className="text-[14px] text-white/65 transition-colors hover:text-white">{link.label}</Link></li>)}</ul>
      </div>)}
     </div>
    </div>
    <div className="flex flex-col gap-4 pt-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
     <p>© {new Date().getFullYear()} HANDLY. All rights reserved.</p>
     <p>Built with purpose for Nigeria and Africa.</p>
    </div>
   </div>
  </footer>
 );
}
