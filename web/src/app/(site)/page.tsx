import { getContent, groupBy, groupByArea } from '@/lib/site';
import SiteHeader from '@/components/site/SiteHeader';
import VideoCard from '@/components/site/VideoCard';
import PartnerMarquee from '@/components/site/PartnerMarquee';
import Socials from '@/components/site/Socials';
import Loader from '@/components/site/Loader';
import FeedbackCarousel from '@/components/site/FeedbackCarousel';
import InquiryForm from '@/components/site/InquiryForm';
import GalleryCarousel from '@/components/site/GalleryCarousel';

// Cached; saving in the /website editor refreshes it right away (revalidatePath). Hourly refresh as a backstop.
export const revalidate = 3600;

const GALLERY_FEATURED = 8; // photos per area in the home carousels; /gallery has the rest
const FEATURED = 3; // featured on the home page; "See more" opens all of them

export default async function Home() {
  const site = await getContent();
  const { cover, about, videos, feedback, gallery, faq, inquiry } = site;

  // One root element, not a fragment: Next scrolls to a fragment's last piece on navigation, so the logo landed at the bottom.
  return <div>
    <Loader />
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader site={site} home />

    <main id="main">
      <section className={`cover cover--${cover.layout}`} id="top" aria-label={site.meta.title}>
        {cover.layout === 'full' && (
          /* Layered charcoal slabs with orange rim light, behind the photo's faded left edge */
          <svg className="cover-panels" viewBox="0 0 900 900" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="slab" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#34343a" />
                <stop offset="1" stopColor="#0e0e10" />
              </linearGradient>
              <linearGradient id="slab-dark" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#26262b" />
                <stop offset="1" stopColor="#09090a" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
            </defs>
            <rect width="900" height="900" fill="#0b0b0c" />
            <polygon points="0,0 380,0 0,430" fill="url(#slab)" />
            <polygon points="80,0 330,0 900,700 900,900 760,900" fill="url(#slab)" opacity=".85" />
            <polygon points="380,0 640,0 900,320 900,580" fill="url(#slab-dark)" />
            <polygon points="0,120 0,520 300,900 520,900" fill="url(#slab-dark)" />
            <polygon points="0,560 0,900 210,900" fill="url(#slab)" opacity=".7" />
            <g stroke="#ff6600" fill="none" strokeLinecap="round">
              <g strokeWidth="7" opacity=".7" filter="url(#glow)">
                <path d="M120 672 L300 900" /><path d="M522 585 L760 900" /><path d="M0 560 L210 900" />
              </g>
              <g strokeWidth="1.6" stroke="#ff9a52">
                <path d="M120 672 L300 900" /><path d="M522 585 L760 900" /><path d="M0 560 L210 900" />
              </g>
            </g>
          </svg>
        )}
        <img className="cover-photo" src={cover.photo} alt={`${cover.title}, wedding and events host, in a black suit`} fetchPriority="high" style={{ objectPosition: cover.focus || "center 20%" }} />
        <div className="cover-text">
          <div className="cover-box">
            {cover.eyebrow && <p className="eyebrow">{cover.eyebrow}</p>}
            <h1>{cover.title}</h1>
          </div>
          {cover.lead && <p className="lead">{cover.lead}</p>}
          {cover.cta && site.socials.facebook && <a className="cover-cta" href={site.socials.facebook} target="_blank" rel="noopener noreferrer">{cover.cta}</a>}
        </div>
      </section>

      <section className="section" id="about" aria-labelledby="about-title">
        <div className="wrap about">
          <img src={about.photo} alt="" loading="lazy" />
          <div>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 id="about-title">{about.heading}</h2>
            {about.body.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
            <a className="more" href="/wedding-host-tagaytay">Weddings in Tagaytay &amp; Cavite</a>
          </div>
        </div>
        {about.partners.length > 0 && (
          <div className="wrap partners">
            <p className="eyebrow">{about.partnersLabel}</p>
            <PartnerMarquee rows={groupBy(about.partners, (p) => p.group || 'Others')} label={about.partnersLabel} />
          </div>
        )}
      </section>

      <section className="section section--alt" id="videos" aria-labelledby="videos-title">
        <div className="wrap">
          <p className="eyebrow">{videos.eyebrow}</p>
          <h2 id="videos-title">{videos.heading}</h2>
          <div className="video-grid">{videos.items.slice(0, FEATURED).map((v, i) => <VideoCard key={i} v={v} facebookLabel={videos.facebookLabel} />)}</div>
          <div className="more-row">
            <a className="more" href="/videos" target="_blank" rel="noopener">{videos.moreLabel}</a>
            <Socials socials={site.socials} />
          </div>
        </div>
      </section>

      <section className="section" id="feedback" aria-labelledby="feedback-title">
        <div className="wrap">
          <p className="eyebrow">{feedback.eyebrow}</p>
          <h2 id="feedback-title">{feedback.heading}</h2>
          <a className="stat" href={feedback.url} target="_blank" rel="noopener noreferrer">
            <span className="stat-quote" aria-hidden="true">&ldquo;</span>
            <span className="stat-bars" aria-hidden="true">
              {[25, 50, 75, 100].map((t) => <span key={t} className={(parseFloat(feedback.percent) || 0) >= t ? 'on' : ''} style={{ height: `${t}%` }} />)}
            </span>
            <span className="stat-num">{feedback.percent}</span>
            <span className="stat-label">{feedback.statLabel}</span>
          </a>
          <FeedbackCarousel items={feedback.items} label={feedback.heading} />
          {feedback.moreLabel && <a className="more" href={feedback.url} target="_blank" rel="noopener noreferrer">{feedback.moreLabel} &rarr;</a>}
        </div>
      </section>

      <section className="section" id="gallery" aria-label={gallery.heading}>
        <div className="wrap">
          {groupByArea(gallery.items).map(([area, photos]) => (
            <div className="gallery-block" key={area}>
              <p className="eyebrow">{gallery.eyebrow}</p>
              <h2>{area}</h2>
              <GalleryCarousel label={area} photos={photos.slice(0, GALLERY_FEATURED)} />
            </div>
          ))}
          <a className="more" href="/gallery" target="_blank" rel="noopener">{gallery.moreLabel}</a>
        </div>
      </section>

      {faq?.items.length ? (
        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="wrap narrow">
            <p className="eyebrow">{faq.eyebrow}</p>
            <h2 id="faq-title">{faq.heading}</h2>
            <div className="faq-list">
              {faq.items.map((f, i) => (
                <details key={i} className="faq-item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }).replace(/</g, '\\u003c') }} />
        </section>
      ) : null}

      <section className="section" id="inquire" aria-labelledby="inquire-title">
        <div className="wrap narrow">
          <p className="eyebrow">{inquiry.eyebrow}</p>
          <h2 id="inquire-title">{inquiry.heading}</h2>
          <InquiryForm inquiry={inquiry} />
        </div>
      </section>
    </main>

    <footer className="footer">
      <Socials socials={site.socials} />
      <p>&copy; {new Date().getFullYear()} {site.footer.copyright}</p>
    </footer>
  </div>;
}
