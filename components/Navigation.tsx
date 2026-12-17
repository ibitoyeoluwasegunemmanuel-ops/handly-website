'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const links = [
  { href: '/services', label: 'Services' },
  { href: '/businesses', label: 'Businesses' },
  { href: '/roadmap', label: 'Coming soon' },
  { href: '/about', label: 'About' },
  { href: '/founder', label: 'Founder' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  return <nav className="fixed inset-x-0 top-0 z-50 border-b border-gray-900/5 bg-white/90 backdrop-blur-xl">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700"><span className="text-base font-bold text-white">H</span></div><span className="text-lg font-bold tracking-tight text-gray-900">HANDLY</span></Link>
        <div className="hidden items-center gap-8 lg:flex">{links.map(link=><Link key={link.href} href={link.href} className="text-sm font-medium text-gray-600 transition hover:text-emerald-800">{link.label}</Link>)}<Link href="/investors" className="text-sm font-medium text-gray-600 transition hover:text-emerald-800">Investors</Link></div>
        <div className="hidden items-center gap-3 lg:flex"><Link href="/login" className="px-3 py-2 text-sm font-semibold text-gray-700 hover:text-gray-900">Log in</Link><Link href="/waitlist" className="rounded-full border border-emerald-700 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50">Create account</Link><a href="https://apps.apple.com/us/app/handly-app/id6778122913" target="_blank" rel="noopener noreferrer" className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800">App Store</a></div>
        <button className="p-2 lg:hidden" onClick={()=>setIsOpen(!isOpen)} aria-label={isOpen?'Close menu':'Open menu'} aria-expanded={isOpen}>{isOpen?<X size={24}/>:<Menu size={24}/>}</button>
      </div>
      {isOpen?<div className="border-t border-gray-100 pb-7 pt-3 lg:hidden"><div className="flex flex-col">{links.map(link=><Link key={link.href} href={link.href} className="border-b border-gray-100 py-3.5 text-base font-medium text-gray-800" onClick={()=>setIsOpen(false)}>{link.label}</Link>)}<Link href="/investors" className="border-b border-gray-100 py-3.5 text-base font-medium text-gray-800" onClick={()=>setIsOpen(false)}>Investors</Link><Link href="/login" className="border-b border-gray-100 py-3.5 text-base font-medium text-gray-800" onClick={()=>setIsOpen(false)}>Log in</Link><Link href="/waitlist" className="mt-5 rounded-full bg-emerald-700 px-5 py-3.5 text-center font-semibold text-white" onClick={()=>setIsOpen(false)}>Create account</Link><a href="https://apps.apple.com/us/app/handly-app/id6778122913" target="_blank" rel="noopener noreferrer" className="mt-3 rounded-full border border-gray-300 px-5 py-3.5 text-center font-semibold text-gray-900" onClick={()=>setIsOpen(false)}>View on App Store</a></div></div>:null}
    </div>
  </nav>;
}
