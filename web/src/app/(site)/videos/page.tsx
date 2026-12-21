import type { Metadata } from 'next';
import { getContent } from '@/lib/site';
import SiteHeader from '@/components/site/SiteHeader';
import VideoCard from '@/components/site/VideoCard';

export const revalidate = 3600; // see page.tsx

export async function generateMetadata(): Promise<Metadata> {
  const site = await getContent();
  return {
    title: `${site.videos.pageHeading} — ${site.cover.title}, wedding host & emcee`,
    description: `Watch ${site.cover.title} hosting weddings, debuts and corporate events: video reels and highlights from Tagaytay, Cavite and beyond.`,
    alternates: { canonical: '/videos' },
  };
}

export default async function VideosPage() {
  const site = await getContent();
  const { videos } = site;
  return <>
    <SiteHeader site={site} />
    <main className="section page">
      <div className="wrap">
        <p className="eyebrow">{videos.pageEyebrow}</p>
        <h1>{videos.pageHeading}</h1>
        <div className="video-grid">{videos.items.map((v, i) => <VideoCard key={i} v={v} facebookLabel={videos.facebookLabel} />)}</div>
      </div>
    </main>
  </>;
}
