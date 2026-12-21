import Image from 'next/image'
import Link from 'next/link'
import { Gem, Heart, Scissors } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="page-shell inner-page">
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
        <Image src="/aval/portfolio-embroidery.png" alt="Embroidery detail from the supplied visual reference" fill sizes="(max-width: 760px) 100vw, 50vw" className="cover-image" />
        <div className="feature-message"><p className="eyebrow eyebrow-light">MADE WITH INTENTION</p><h2>Designed with Care,<br />Stitched with Love.</h2><Link className="text-link link-light" href="/portfolio">Explore the portfolio <span aria-hidden="true">→</span></Link></div>
      </section>
    </main>
  )
}
