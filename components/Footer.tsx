import Link from 'next/link';

const columns = [
  { title: 'Live marketplace', links: [
    { href: '/services', label: 'Service Providers' },
    { href: '/businesses', label: 'Businesses and Products' },
    { href: '/customers', label: 'For Customers' },
    { href: '/workers', label: 'For Service Providers' },
  ]},
  { title: 'Coming soon', links: [
    { href: '/ride', label: 'HANDLY Ride' },
    { href: '/logistics', label: 'HANDLY Logistics' },
    { href: '/housing', label: 'HANDLY Housing' },
    { href: '/pay', label: 'HANDLY Pay' },
  ]},
  { title: 'Company', links: [
    { href: '/about', label: 'About HANDLY' },
    { href: '/founder', label: 'Founder Story' },
    { href: '/investors', label: 'Investors and Partners' },
    { href: '/contact', label: 'Contact' },
  ]},
  { title: 'Resources', links: [
    { href: '/blog', label: 'Articles' },
    { href: '/roadmap', label: 'Product Roadmap' },
    { href: '/faq', label: 'FAQ' },
    { href: 'https://apps.apple.com/us/app/handly-app/id6778122913', label: 'App Store' },
  ]},
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return <footer className="border-t border-gray-900/5 bg-white"><div className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-8">
    <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-5">
      <div className="col-span-2"><Link href="/" className="mb-5 flex items-center gap-2.5"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700"><span className="text-base font-bold text-white">H</span></div><span className="text-lg font-bold tracking-tight text-gray-900">HANDLY</span></Link><p className="max-w-xs text-sm leading-relaxed text-gray-500">A Nigerian-first marketplace to discover service providers, local businesses and products—with more everyday services planned in stages.</p><p className="mt-5 text-sm text-gray-500"><a href="mailto:handlysupport@gmail.com" className="font-medium text-gray-700 hover:text-emerald-800">handlysupport@gmail.com</a></p><a href="https://apps.apple.com/us/app/handly-app/id6778122913" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800">View on the App Store</a><p className="mt-3 text-xs text-gray-400">Android availability will be announced separately.</p></div>
      {columns.map(col=><div key={col.title}><h3 className="mb-5 text-sm font-semibold text-gray-900">{col.title}</h3><ul className="space-y-3.5">{col.links.map(link=><li key={link.href}><Link href={link.href} className="text-sm text-gray-500 transition hover:text-emerald-800">{link.label}</Link></li>)}</ul></div>)}
    </div>
    <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gray-900/5 pt-8 sm:flex-row"><p className="text-sm text-gray-400">© {currentYear} HANDLY. All rights reserved.</p><div className="flex items-center gap-7"><Link href="/privacy" className="text-sm text-gray-400 hover:text-gray-900">Privacy</Link><Link href="/terms" className="text-sm text-gray-400 hover:text-gray-900">Terms</Link><span className="text-sm text-gray-400">Built for African realities.</span></div></div>
  </div></footer>;
}
