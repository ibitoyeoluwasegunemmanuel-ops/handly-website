import type { Metadata } from 'next';

/**
 * HANDLY currently uses its Vercel hostname. Replace this only after a domain
 * has been purchased, connected, and verified as the official canonical host.
 */
export const siteConfig = {
  name: 'HANDLY',
  url: 'https://handly-website.vercel.app',
  description: 'Discover service providers, local businesses and products on HANDLY. A Nigerian-first marketplace with additional services planned in stages.',
  ogImage: '/opengraph-image',
  email: 'handlysupport@gmail.com',
};

export interface PageMetadata {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  author?: string;
  publishedDate?: string;
  modifiedDate?: string;
}

export function generateMetadata(page: PageMetadata): Metadata {
  const canonical = page.url || '/';
  const image = page.image || siteConfig.ogImage;
  return {
    title: page.title,
    description: page.description,
    authors: [{ name: page.author || 'HANDLY' }],
    creator: 'HANDLY',
    publisher: 'HANDLY',
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      type: page.type || 'website',
      url: canonical,
      title: page.title,
      description: page.description,
      images: [{ url: image, width: 1200, height: 630, alt: page.title }],
      siteName: siteConfig.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [image],
    },
  };
}
