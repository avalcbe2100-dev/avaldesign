import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Gem, Heart, Scissors } from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { buildPageMetadata, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo'

const PAGE_TITLE = 'About AVAL DESIGNS | Our Fashion Studio'
const PAGE_DESCRIPTION =
  'Meet Aval Designs in Kattoor, Coimbatore—a fashion studio blending traditional craftsmanship with contemporary style, tailored thoughtfully for you.'

export const metadata: Metadata = buildPageMetadata({
  path: '/about',
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  ogImage: {
    url: '/aval/studio-interior.jpg',
    width: 864,
    height: 1152,
    alt: 'Aval Designs studio interior featuring the gold logo on a fluted wooden panel against a greenery wall',
  },
})

export default function AboutPage() {
  return (
    <main className="page-shell inner-page">
      <JsonLd
        data={getWebPageJsonLd({
          path: '/about',
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
        })}
      />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
      <section className="about-intro split-panel">
        <div className="about-copy"><p className="eyebrow"><span /> ABOUT THE STUDIO <span /></p><h1>A Blend of<br />Tradition &amp; Style</h1><p>At Aval Designs, we believe fashion is more than clothing — it is a reflection of your personality. Our studio is a space where thoughtful craftsmanship meets contemporary elegance.</p><Link href="/services" className="button button-outline">Know More <span aria-hidden="true">→</span></Link></div>
        <div className="about-photo"><Image src="/aval/studio-interior.jpg" alt="Aval Designs studio interior featuring the gold logo and lettering on a fluted wooden panel set against a greenery wall" fill sizes="(max-width: 760px) 100vw, 50vw" className="cover-image" style={{ objectPosition: 'center 35%' }} /></div>
      </section>
      <section className="studio-values" aria-label="Studio values">
        <div><Scissors size={27} strokeWidth={1.3} /><p>Thoughtful<br />Craftsmanship</p></div>
        <div><Heart size={27} strokeWidth={1.3} /><p>Made with<br />Care</p></div>
        <div><Gem size={27} strokeWidth={1.3} /><p>Designs Crafted<br />with Care</p></div>
      </section>
      <section className="about-feature">
        <Image src="/aval/portfolio-embroidery.png" alt="Close-up of dark navy fabric with intricate gold floral embroidery alongside sequined blush fabric" fill sizes="(max-width: 760px) 100vw, 50vw" className="cover-image" />
        <div className="feature-message"><p className="eyebrow eyebrow-light">MADE WITH INTENTION</p><h2>Designed with Care,<br />Stitched with Love.</h2><Link className="text-link link-light" href="/portfolio">Explore the portfolio <span aria-hidden="true">→</span></Link></div>
      </section>
    </main>
  )
}
