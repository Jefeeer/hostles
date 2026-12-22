import type { MetadataRoute } from 'next';
import { getContent } from '@/lib/site';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hostlester.com';
  const { gallery, cover } = await getContent();
  const abs = (src: string) => new URL(src, siteUrl).href.replace(/&/g, '&amp;'); // Next doesn't escape image URLs
  return [
    { url: `${siteUrl}/`, images: [abs('/assets/lester-square.jpg'), abs(cover.photo)] },
    { url: `${siteUrl}/wedding-host-tagaytay` },
    { url: `${siteUrl}/videos` },
    { url: `${siteUrl}/gallery`, images: gallery.items.map((p) => abs(p.src)) },
    { url: `${siteUrl}/ai-info.html` },
    { url: `${siteUrl}/sitemap.html` },
  ];
}
