import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { blogPosts } from '@/lib/blog-posts';

export const metadata: Metadata = {
  title: 'HANDLY Journal | Product Updates, Marketplace Guides and Founder Notes',
  description: 'Read HANDLY founder notes, practical guides for finding service providers and advice for local businesses listing products online.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return <main className="bg-white"><section className="bg-[#082b25] px-6 pb-16 pt-36 text-white lg:px-8 lg:pb-20 lg:pt-44"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">HANDLY Journal</p><h1 className="mt-6 max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">Ideas, practical guides and updates from HANDLY.</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-emerald-50/80">Explore the thinking behind the product, learn how to use local marketplaces more effectively and get practical tips for service providers and businesses.</p></div></section><section className="mx-auto max-w-7xl px-6 py-16 lg:px-8"><div className="mb-8 flex items-center gap-3 text-sm text-gray-500"><BookOpen size={18} className="text-emerald-700"/>Founder notes and useful marketplace guides</div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{blogPosts.map(post=><article key={post.slug} className="flex flex-col rounded-3xl border border-gray-200 p-7"><p className="text-xs font-bold uppercase tracking-wider text-emerald-700">{post.category}</p><h2 className="mt-4 text-xl font-bold leading-snug">{post.title}</h2><p className="mt-4 flex-1 text-sm leading-relaxed text-gray-600">{post.excerpt}</p><div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5"><span className="text-xs text-gray-400">{new Date(post.datePublished+'T12:00:00').toLocaleDateString('en-NG',{day:'numeric',month:'short',year:'numeric'})}</span><Link href={'/blog/'+post.slug} className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-900">Read article <ArrowUpRight size={16}/></Link></div></article>)}</div></section></main>;
}
