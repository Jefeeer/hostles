import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { getContent } from '@/lib/site';
import './site.css';

const manrope = localFont({ src: '../fonts/manrope.woff2', weight: '200 800', variable: '--font-manrope' });
const anton = localFont({ src: '../fonts/anton.woff2', variable: '--font-anton' });

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getContent();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hostlester.com';
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: '/' },
    // Google Search needs a square icon larger than 48px; 32px showed a globe instead.
    icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/assets/favicon-192.png', type: 'image/png', sizes: '192x192' }], apple: '/assets/apple-touch-icon.png' },
    openGraph: {
      type: 'website', locale: 'en_PH', siteName: 'Host Lester', url: '/',
      title: 'Host Lester | Wedding Host & Emcee in Tagaytay, Cavite',
      description: 'Wedding host, emcee and voice-over for weddings, debuts, corporate events and private celebrations in Tagaytay, Cavite and Batangas.',
      images: [{ url: '/assets/lester-social-2026.jpg', width: 1200, height: 630, alt: 'Host Lester, events host and voice-over, in a black suit' }],
    },
    twitter: { card: 'summary_large_image', title: 'Host Lester | Wedding Host & Emcee in Tagaytay, Cavite', description: 'Wedding host, emcee and voice-over for weddings, debuts and corporate events in Tagaytay, Cavite and Batangas.', images: ['/assets/lester-social-2026.jpg'] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hostlester.com';
  const square = `${siteUrl}/assets/lester-square.jpg`; // Google's result thumbnail is square; the social image is a wide banner
  const structuredData = { '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${siteUrl}/#business`, name: 'Host Lester', alternateName: ['Lester Events Host', 'Mark Lester Servida Agellon', 'Mark Lester S. Agellon'], foundingDate: '2014', url: `${siteUrl}/`, logo: `${siteUrl}/assets/lester-script-orange.png`, image: [square, `${siteUrl}/assets/lester-social-2026.jpg`], description: 'Professional wedding host, events emcee and voice-over talent for weddings, debuts, corporate events and private celebrations in Tagaytay, Cavite and Batangas.', email: 'mailto:mlagellon@gmail.com', areaServed: [{ '@type': 'City', name: 'Tagaytay' }, { '@type': 'City', name: 'Dasmariñas' }, { '@type': 'AdministrativeArea', name: 'Cavite' }, { '@type': 'AdministrativeArea', name: 'Batangas' }], knowsAbout: ['Wedding host', 'Wedding emcee', 'Debut host', 'Corporate event host', 'Events emcee', 'Private event hosting', 'Voice-over'], sameAs: ['https://www.facebook.com/LesterEventsHost', 'https://www.instagram.com/hostlester/', 'https://www.tiktok.com/@hostlester', 'https://www.youtube.com/channel/UCBSL9niW9ocYY7gjwONZUsg'] };
  // Site name shown above the result in Google.
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Host Lester', alternateName: ['Lester Events Host', 'hostlester.com'], url: `${siteUrl}/`, publisher: { '@id': `${siteUrl}/#business` } };
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} ${anton.variable}`} suppressHydrationWarning>
      <head>
        {/* "js" lets CSS show the intro curtain; "no-curtain" skips it after the first visit this session or for reduced motion */}
        <script dangerouslySetInnerHTML={{ __html: 'var d=document.documentElement;d.classList.add("js");try{if(sessionStorage.getItem("lester-curtain")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("no-curtain")}catch(e){}' }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([website, structuredData, { '@context': 'https://schema.org', '@type': 'WebPage', isPartOf: { '@id': website['@id'] }, primaryImageOfPage: { '@type': 'ImageObject', url: square, width: 1200, height: 1200 } }]) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
