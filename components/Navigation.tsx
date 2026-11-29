'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
const APP_STORE_URL = 'https://apps.apple.com/ng/app/handly-app/id6778122913';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.handly.app';
const links = [
 { href: '/customers', label: 'For customers' },
 { href: '/workers', label: 'For professionals' },
 { href: '/businesses', label: 'For businesses' },
 { href: '/#partnerships', label: 'Partnerships' },
 { href: '/about', label: 'About' },
];
export default function Navigation() {
 const [isOpen, setIsOpen] = useState(false);
 return (
  <header className="site-header">
   <nav aria-label="Main navigation" className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 xl:px-12">
    <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="HANDLY home">
     <Image src="/images/handly-mark.webp" alt="" width={48} height={48} priority className="h-11 w-11 rounded-[13px] object-contain" />
     <span className="text-[21px] font-extrabold tracking-[-0.055em] text-[#073d33]">HANDLY</span>
    </Link>
    <div className="hidden items-center gap-8 lg:flex">
     {links.map((link) => <Link key={link.href} href={link.href} className="nav-link">{link.label}</Link>)}
    </div>
    <div className="hidden items-center gap-3 lg:flex">
     <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="button-dark">Get the app <ArrowUpRight size={16} /></a>
    </div>
    <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dce9e3] text-[#073d33] lg:hidden" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={isOpen}>
     {isOpen ? <X size={21} /> : <Menu size={21} />}
    </button>
   </nav>
   {isOpen && (
    <div className="border-t border-[#e8f0eb] bg-white px-5 pb-6 pt-2 shadow-xl lg:hidden">
     <div className="mx-auto flex max-w-[1440px] flex-col">
      {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="border-b border-[#edf2ee] py-4 text-[15px] font-semibold text-[#193b32]">{link.label}</Link>)}
      <div className="mt-5 grid grid-cols-2 gap-3">
       <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="button-dark justify-center">App Store</a>
       <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="button-outline justify-center">Google Play</a>
      </div>
     </div>
    </div>
   )}
  </header>
 );
}
