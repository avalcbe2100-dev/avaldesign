import Image from 'next/image'
import Link from 'next/link'
import { getWhatsAppBookingUrl } from '@/lib/studio-info'

const services = [
  { title: 'Fashion Designing', detail: 'Express your style.', image: 'service-fashion.png', alt: 'Fashion design image from the supplied visual reference' },
  { title: 'Custom Tailoring', detail: 'Perfect fit, always.', image: 'portfolio-blouse.png', alt: 'Custom-tailored emerald silk bodice fitted on a dressmaker mannequin', position: 'center 42%' },
  { title: 'Blouse Stitching', detail: 'Elegant detailing.', image: 'service-blouse.png', alt: 'Blouse stitching image from the supplied visual reference' },
  { title: 'Occasion & Bridal Wear', detail: 'For your special moments.', image: 'service-bridal.png', alt: 'Occasion wear image from the supplied visual reference' },
  { title: 'Alterations & Perfect Fit', detail: 'Because you deserve it.', image: 'service-alterations.png', alt: 'Tailoring detail from the supplied visual reference' },
  { title: 'Finishing Details', detail: 'The final touch.', image: 'service-finishing.png', alt: 'Finishing detail image from the supplied visual reference' },
]

export default function ServicesPage() {
  return (
    <main className="page-shell inner-page">
      <section className="services-hero">
        <div><p className="eyebrow eyebrow-light"><span /> OUR SERVICES <span /></p><h1>Tailored Services<br />for Every Occasion</h1><p>From everyday elegance to life&apos;s grandest moments.</p></div>
        <div className="services-hero-image"><Image src="/aval/service-tailoring.png" alt="Textile craftsmanship shown in the supplied design reference" fill sizes="(max-width: 760px) 100vw, 45vw" className="cover-image" /></div>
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
