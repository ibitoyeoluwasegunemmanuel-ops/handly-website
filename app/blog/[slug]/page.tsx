import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/lib/blog-posts';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find(item => item.slug === slug);
  if (!post) return { title: 'Article not found | HANDLY' };
  return {
    title: post.title + ' | HANDLY Journal',
    description: post.excerpt,
    alternates: { canonical: '/blog/' + post.slug },
    openGraph: { type: 'article', title: post.title, description: post.excerpt, authors: [post.author], publishedTime: post.datePublished },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find(item => item.slug === slug);
  if (!post) notFound();
  const articleUrl = 'https://handly-website.vercel.app/blog/' + post.slug;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.datePublished,
    dateModified: post.datePublished,
    author: { '@type': post.author === 'HANDLY Editorial' ? 'Organization' : 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'HANDLY', url: 'https://handly-website.vercel.app' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
  };
  return <main className="bg-white"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/><section className="bg-[#082b25] px-6 pb-14 pt-36 text-white lg:px-8 lg:pb-16 lg:pt-44"><div className="mx-auto max-w-4xl"><Link href="/blog" className="inline-flex items-center gap-2 text-sm text-emerald-100/75 hover:text-white"><ArrowLeft size={16}/> Back to the journal</Link><p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">{post.category}</p><h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{post.title}</h1><p className="mt-6 text-lg leading-relaxed text-emerald-50/80">{post.excerpt}</p><div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-emerald-100/70"><span>By {post.author}</span><span>{new Date(post.datePublished+'T12:00:00').toLocaleDateString('en-NG',{day:'numeric',month:'long',year:'numeric'})}</span></div></div></section><article className="mx-auto max-w-3xl px-6 py-16 lg:px-8">{post.sections.map(section=><section key={section.heading} className="mb-10"><h2 className="text-2xl font-bold tracking-tight text-gray-900">{section.heading}</h2><div className="mt-4 space-y-5 text-[17px] leading-[1.85] text-gray-600">{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div></section>)}<div className="mt-14 rounded-3xl bg-emerald-50 p-8"><h2 className="text-2xl font-bold text-gray-900">Explore the HANDLY marketplace</h2><p className="mt-3 leading-relaxed text-gray-600">Find service providers, discover local businesses and browse products listed by businesses.</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/services" className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white">Explore services <ArrowRight size={16}/></Link><Link href="/businesses" className="inline-flex items-center gap-2 rounded-full border border-emerald-800/20 px-5 py-3 text-sm font-semibold text-emerald-900">Explore businesses <ArrowRight size={16}/></Link></div></div></article></main>;
}
