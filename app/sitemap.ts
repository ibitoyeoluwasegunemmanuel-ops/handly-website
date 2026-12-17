import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blog-posts';

const baseUrl = 'https://handly-website.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const publicRoutes = [
    '/', '/services', '/customers', '/workers', '/businesses',
    '/ride', '/logistics', '/housing', '/pay',
    '/roadmap', '/about', '/founder', '/blog', '/faq',
    '/how-it-works', '/contact', '/investors', '/privacy', '/terms'
  ];
  const staticEntries: MetadataRoute.Sitemap = publicRoutes.map((path) => ({
    url: baseUrl + path,
    lastModified: new Date('2026-12-17T00:00:00.000Z'),
    changeFrequency: path === '/' || path === '/blog' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path === '/services' || path === '/businesses' ? 0.9 : 0.6
  }));
  const articleEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: baseUrl + '/blog/' + post.slug,
    lastModified: new Date(post.datePublished + 'T00:00:00.000Z'),
    changeFrequency: 'yearly',
    priority: 0.7
  }));
  return [...staticEntries, ...articleEntries];
}
