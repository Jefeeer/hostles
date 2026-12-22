import type { Metadata } from 'next';
import Link from 'next/link';
import { getContent } from '@/lib/site';
import SiteHeader from '@/components/site/SiteHeader';

// Search page for "wedding host / emcee in Tagaytay, Cavite". Reviews, venues and photos come from the site content.
export const revalidate = 3600; // see ../page.tsx

const PATH = '/wedding-host-tagaytay';
const title = 'Wedding Host & Emcee in Tagaytay, Cavite | Host Lester';
const description = 'Looking for a wedding host in Tagaytay or Cavite? Host Lester has hosted Filipino and interracial weddings since 2014. Read real couples\u2019 reviews and check your date.';

export const metadata: Metadata = {
  title, description, alternates: { canonical: PATH },
  openGraph: { type: 'website', locale: 'en_PH', siteName: 'Host Lester', url: PATH, title, description, images: [{ url: '/assets/lester-social-2026.jpg', width: 1200, height: 630, alt: 'Host Lester, wedding host and emcee' }] },
};

export default async function WeddingHostPage() {
  const site = await getContent();
  const reviews = site.feedback.items.filter((f) => /wedding/i.test(f.event));
  const partners = site.about.partners;
  const photos = ['Filipino Weddings', 'Interracial Wedding'].flatMap((area) => site.gallery.items.filter((p) => p.area === area).slice(0, 6));
  const service = {
    '@context': 'https://schema.org', '@type': 'Service', name: 'Wedding hosting and emcee', serviceType: 'Wedding host',
    url: `https://hostlester.com${PATH}`, provider: { '@id': 'https://hostlester.com/#business' },
    areaServed: ['Tagaytay', 'Cavite', 'Batangas'].map((name) => ({ '@type': 'Place', name })),
  };

  return <div>
    <SiteHeader site={site} />
    <main className="section page">
      <div className="wrap narrow prose">
        <p className="eyebrow">Weddings</p>
        <h1>Wedding host &amp; emcee in Tagaytay, Cavite</h1>
        <p>Host Lester (Mark Lester Agellon) is a professional wedding host and emcee serving Tagaytay, Cavite and Batangas. He has been hosting weddings and special occasions since 2014, with a style that is elegant, warm and engaging.</p>
        <Link className="btn" href="/#inquire">Check your date</Link>

        <h2>What couples can expect</h2>
        <p>Hosting is more than reading a program. Lester gets to know your story, sets the right tone, and keeps the reception moving. Couples who booked him mention:</p>
        <ul>
          <li>Ideas and suggestions for the program while you are still planning</li>
          <li>Planning around the language you prefer, how to address VIPs, and whether to be formal or fun</li>
          <li>Games that get guests involved</li>
          <li>Flexibility with last-minute changes</li>
        </ul>

        <h2>Filipino and interracial weddings</h2>
        <p>Lester hosts both Filipino and interracial weddings. One couple wrote that everyone, &ldquo;even our foreign guests&rdquo;, felt included and enjoyed the program.</p>
        <div className="photo-grid">{photos.map((p, i) => <img key={i} src={p.src} alt={p.alt} loading="lazy" className={p.wide ? 'wide' : undefined} />)}</div>

        {partners.length > 0 && <>
          <h2>Venues and suppliers Lester works with</h2>
          <p>{partners.map((v) => v.name).join(', ')}.</p>
        </>}

        {reviews.length > 0 && <>
          <h2>What couples say</h2>
          {reviews.map((r, i) => (
            <figure key={i}>
              <blockquote>{r.text}</blockquote>
              <figcaption>{r.name}</figcaption>
            </figure>
          ))}
          <p><a href={site.feedback.url} target="_blank" rel="noopener noreferrer">Read more reviews on Facebook</a></p>
        </>}

        <h2>How to book</h2>
        <p>Send your date, venue and ceremony time through the <Link href="/#inquire">inquiry form</Link>. If the date is open, it is held for you while Lester gets back to you. Rates depend on the date, venue and length of the program. You can also <Link href="/videos">watch his videos</Link> first.</p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
    </main>
  </div>;
}
