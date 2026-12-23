import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'
import { Clock3, MapPin, Phone, Star } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { JsonLd } from '@/components/json-ld'
import { buildPageMetadata, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo'

const PAGE_TITLE = 'Contact AVAL DESIGNS | Coimbatore'
const PAGE_DESCRIPTION =
  'Visit Aval Designs at Regal Complex, Kattoor, Coimbatore. Call 099440 33618 or enquire on WhatsApp for custom tailoring and bridal fittings.'

export const metadata: Metadata = buildPageMetadata({
  path: '/contact',
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  ogImage: {
    url: '/aval/studio-interior.jpg',
    width: 864,
    height: 1152,
    alt: 'Aval Designs boutique interior in Kattoor, Coimbatore',
  },
})

const hours = [
  ['Wednesday', '10 AM–7 PM'], ['Thursday', '10 AM–7 PM'], ['Friday', '10 AM–7 PM'], ['Saturday', '10 AM–7 PM'], ['Sunday', 'Closed'], ['Monday', '10 AM–7 PM'], ['Tuesday', '10 AM–7 PM'],
]
const address = 'No 82, Regal complex, Ranga Konar St, Kattoor, Anupperpalayam, Ram Nagar, Coimbatore, Tamil Nadu 641009'
const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(address)}`

export default function ContactPage() {
  return <main className="page-shell inner-page contact-page">
    <JsonLd
      data={getWebPageJsonLd({
        path: '/contact',
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
      })}
    />
    <JsonLd
      data={getBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ])}
    />
    <section className="contact-layout">
      <div className="contact-photo"><Image src="/aval/studio-interior.jpg" alt="Aval Designs studio interior featuring the gold logo and lettering on a fluted wooden panel set against a greenery wall" fill sizes="(max-width: 850px) 100vw, 42vw" className="cover-image" style={{ objectPosition: 'center 35%' }} /><span className="photo-caption">AVAL DESIGNS · KATTOOR</span></div>
      <div className="contact-content">
        <p className="eyebrow"><span /> GET IN TOUCH <span /></p>
        <h1>Let&apos;s Create<br />Something Beautiful Together</h1>
        <div className="contact-details">
          <a href="tel:+919944033618"><span className="detail-icon"><Phone size={17} /></span><span>099440 33618</span></a>
          <a href={mapUrl} target="_blank" rel="noreferrer"><span className="detail-icon"><MapPin size={17} /></span><span>{address}</span></a>
          <div className="detail-rating"><span className="detail-icon"><Star size={17} /></span><span><strong>5.0</strong> · 5 Reviews</span></div>
          <div className="detail-hours"><span className="detail-icon"><Clock3 size={17} /></span><details><summary>Studio hours</summary><dl>{hours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl></details></div>
        </div>
        <Suspense fallback={<div className="contact-form" aria-busy="true" />}>
          <ContactForm />
        </Suspense>
        <Link className="suggest-hours" href={mapUrl} target="_blank">Suggest new hours <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  </main>
}
