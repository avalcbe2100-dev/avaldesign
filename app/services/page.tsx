import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Scissors } from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { buildPageMetadata, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo'
import { getWhatsAppBookingUrl } from '@/lib/studio-info'

const PAGE_TITLE = 'Tailoring & Blouse Stitching in Coimbatore | AVAL DESIGNS'
const PAGE_DESCRIPTION =
  'Custom tailoring, blouse stitching, bridal & occasion wear, alterations, and embroidery by founder Rajitha Suresh at Aval Designs, Coimbatore.'

export const metadata: Metadata = buildPageMetadata({
  path: '/services',
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  ogImage: {
    url: '/aval/founder-rajitha-suresh.jpg',
    width: 1024,
    height: 1024,
    alt: 'Portrait of Rajitha Suresh, founder of Aval Designs in Coimbatore',
  },
})

const founderSpecialties = [
  'Bespoke Bridal Blouses',
  'Indo-Western Bridal Wear',
  'Customised Designer Outfits',
  "Kids' Wear",
]

const services = [
  { title: 'Garment Designing', detail: 'Creating unique outfit styles and designs.', image: 'service-fashion.png', alt: 'Magenta designer outfit with gold floral embroidery fitted on a dressmaker mannequin' },
  { title: 'Blouse Stitching', detail: 'Blouse stitching in various styles.', image: 'service-blouse.png', alt: 'Red silk designer blouse with intricate gold floral embroidery and a sweetheart neckline' },
  { title: 'Bridal & Occasion Wear', detail: 'Wedding and party outfits.', image: 'service-bridal.png', alt: 'Crimson bridal fabric draped with ornate gold embroidered borders and sequin detailing' },
  { title: 'Custom Tailoring', detail: 'Stitching garments to individual body measurements.', image: 'portfolio-blouse.png', alt: 'Custom-tailored emerald silk bodice fitted on a dressmaker mannequin', position: 'center 42%' },
  { title: 'Alterations & Fitting', detail: 'Size and fit adjustments.', image: 'service-alterations.png', alt: "Tailor's hands tracing garment pattern lines on paper over blue fabric" },
  { title: 'Embroidery & Embellishments', detail: 'Decorative embroidery and detailing.', image: 'service-finishing.png', alt: 'Close-up of hand-beaded gold embroidery and sequins along a sheer peach neckline' },
]

export default function ServicesPage() {
  return (
    <main className="page-shell inner-page services-page">
      <JsonLd
        data={getWebPageJsonLd({
          path: '/services',
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
        })}
      />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <section className="founder-section" aria-labelledby="founder-heading">
        <div className="founder-visual">
          <div className="founder-frame-backdrop" aria-hidden="true" />
          <div className="founder-frame-accent" aria-hidden="true" />
          <div className="founder-frame">
            <div className="founder-portrait">
              <Image
                src="/aval/founder-rajitha-suresh.jpg"
                alt="Portrait of Rajitha Suresh, founder of Aval Designs"
                fill
                sizes="(max-width: 680px) 280px, (max-width: 900px) 300px, 340px"
                className="cover-image founder-portrait-img"
                priority
              />
            </div>
          </div>
          <p className="founder-caption">Rajitha Suresh &middot; Founder &amp; Designer</p>
        </div>

        <div className="founder-copy">
          <div className="founder-eyebrow-row">
            <p className="eyebrow"><span /> MEET THE FOUNDER <span /></p>
            <span className="founder-since-badge">
              <Scissors size={11} strokeWidth={1.7} aria-hidden="true" />
              Since 2011
            </span>
          </div>
          <h1 id="founder-heading">Rajitha Suresh</h1>
          <p className="founder-subtitle">Founder &amp; Creative Director &middot; Aval Designs</p>
          <div className="founder-story">
            <p>
              Founded in 2011 by Rajitha Suresh, Aval Designs is a reflection of her passion for fashion, creativity and the art of bespoke tailoring. With over a decade of experience in the industry, Rajitha has built the brand around the idea of creating thoughtfully designed, beautifully tailored outfits that celebrate every individual&apos;s style.
            </p>
            <p>
              Specialising in bespoke bridal blouses, Indo-Western bridal wear, customised designer outfits and kids&apos; wear, she brings together intricate detailing, quality craftsmanship and a keen eye for design. From bringing a customer&apos;s vision to life to adding the perfect finishing touches, her approach is rooted in personalisation and attention to detail.
            </p>
            <p>
              What began as a passion for stitching and designing in 2011 has grown into a space where every outfit is thoughtfully created, every detail matters, and every design tells its own story.
            </p>
          </div>
          <ul className="founder-specialties" aria-label="Specialisations">
            {founderSpecialties.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="services-hero">
        <div><p className="eyebrow eyebrow-light"><span /> OUR SERVICES <span /></p><h2>Tailored Services<br />for Every Occasion</h2><p>From everyday elegance to life&apos;s grandest moments.</p></div>
        <div className="services-hero-image"><Image src="/aval/service-tailoring.png" alt="Vintage yellow tailor's measuring tape draped across dark brown fabric" fill sizes="(max-width: 760px) 100vw, 45vw" className="cover-image" /></div>
      </section>
      <section className="service-grid" aria-label="Services">
        {services.map((service) => <Link href={`/contact?service=${encodeURIComponent(service.title)}`} key={service.title} className="service-card">
          <div className="service-card-image"><Image src={`/aval/${service.image}`} alt={service.alt} fill sizes="(max-width: 760px) 50vw, 30vw" className="cover-image" style={service.position ? { objectPosition: service.position } : undefined} /></div>
          <div className="service-card-copy"><h2>{service.title}</h2><p>{service.detail}</p><span className="service-arrow" aria-hidden="true">↗</span></div>
        </Link>)}
      </section>
      <section className="consultation-cta"><p>Thoughtful details. A fit made for you.</p><a className="button button-gold" href={getWhatsAppBookingUrl('Hi Aval Designs, I would like to book a consultation.')} target="_blank" rel="noopener noreferrer">Book a Consultation <span aria-hidden="true">↗</span></a></section>
    </main>
  )
}
