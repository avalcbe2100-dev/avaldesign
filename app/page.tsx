import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Clock3, Gem, MapPin, Phone, Scissors, Shirt, Sparkles } from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { buildPageMetadata, getWebPageJsonLd } from '@/lib/seo'
import { STUDIO_INFO, STUDIO_MAP_EMBED_URL, STUDIO_MAP_URL, getWhatsAppBookingUrl } from '@/lib/studio-info'

const PAGE_TITLE = 'AVAL DESIGNS | Fashion & Tailoring in Coimbatore'
const PAGE_DESCRIPTION =
  'Aval Designs is a fashion design and custom tailoring studio in Kattoor, Coimbatore. Bespoke blouse stitching, bridal wear, and occasion outfits.'

export const metadata: Metadata = buildPageMetadata({
  path: '/',
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  ogImage: {
    url: '/aval/hero-banner.jpg',
    width: 2048,
    height: 682,
    alt: 'Aval celebrates her — Aval Designs fashion and tailoring studio in Coimbatore',
  },
})

const highlights = [
  { label: 'Fashion\nDesigning', Icon: Shirt },
  { label: 'Custom\nTailoring', Icon: Scissors },
  { label: 'Blouse\nStitching', Icon: Sparkles },
  { label: 'Bridal Wear', Icon: Gem },
]

export default function HomePage() {
  return (
    <main>
      <JsonLd
        data={getWebPageJsonLd({
          path: '/',
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
        })}
      />
      <section className="home-hero page-shell">
        <h1 className="visually-hidden">Aval celebrates her — A mother who crafts for the women who wear their stories boldly.</h1>
        <Image
          src="/aval/hero-banner.jpg"
          alt="Aval celebrates her — A mother who crafts for the women who wear their stories boldly."
          width={1024}
          height={341}
          priority
          sizes="(max-width: 680px) calc(100vw - 28px), min(1456px, calc(100vw - 48px))"
          className="hero-banner-img"
        />
      </section>

      <section className="service-ribbon page-shell" id="studio-services" aria-label="Studio services">
        {highlights.map(({ label, Icon }) => <Link href="/services" className="ribbon-item" key={label}>
          <Icon size={27} strokeWidth={1.25} aria-hidden="true" />
          <span>{label.split('\n').map((line) => <span key={line}>{line}</span>)}</span>
        </Link>)}
      </section>

      <section className="home-intro page-shell">
        <div><p className="eyebrow">A STUDIO MADE FOR YOU</p><h2>Tradition, tailored<br />to your story.</h2></div>
        <div className="home-intro-copy"><p>Thoughtful design, careful craftsmanship, and a fit that feels like your own. Discover the Aval Designs studio in Kattoor, Coimbatore.</p><Link className="text-link" href="/about">Meet the studio <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="home-visit page-shell" id="visit-us" aria-labelledby="visit-us-heading">
        <div className="visit-card">
          <div className="visit-details">
            <p className="eyebrow"><span /> KATTOOR, COIMBATORE <span /></p>
            <h2 id="visit-us-heading">Visit Us</h2>
            <p className="visit-lead">Drop by our studio at Regal Complex for custom measurements, bridal consultations, and personal fittings.</p>

            <ul className="visit-info-list">
              <li>
                <span className="detail-icon"><MapPin size={16} strokeWidth={1.6} aria-hidden="true" /></span>
                <div>
                  <strong>Studio Address</strong>
                  <a href={STUDIO_MAP_URL} target="_blank" rel="noopener noreferrer">{STUDIO_INFO.address}</a>
                </div>
              </li>
              <li>
                <span className="detail-icon"><Phone size={16} strokeWidth={1.6} aria-hidden="true" /></span>
                <div>
                  <strong>Phone</strong>
                  <a href={STUDIO_INFO.phoneHref}>{STUDIO_INFO.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <span className="detail-icon"><Clock3 size={16} strokeWidth={1.6} aria-hidden="true" /></span>
                <div>
                  <strong>Working Hours</strong>
                  <span>Monday – Saturday: 10 AM – 7 PM · Sunday: Closed</span>
                </div>
              </li>
            </ul>

            <div className="visit-actions">
              <a className="button button-dark" href={STUDIO_MAP_URL} target="_blank" rel="noopener noreferrer">
                Open in Google Maps <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-outline" href={getWhatsAppBookingUrl()} target="_blank" rel="noopener noreferrer">
                Book on WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="visit-map-wrap">
            <iframe
              title="Map showing Aval Designs at No 82, Regal complex, Kattoor, Coimbatore"
              src={STUDIO_MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  )
}
