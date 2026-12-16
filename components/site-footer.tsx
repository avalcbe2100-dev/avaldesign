import Image from 'next/image'
import Link from 'next/link'
import { Clock3, MapPin, Phone } from 'lucide-react'
import { InstagramIcon } from '@/components/instagram-icon'
import { STUDIO_INFO, STUDIO_MAP_URL, getWhatsAppBookingUrl } from '@/lib/studio-info'

const links = [
  { href: '/', label: 'Home' },
  { href: '/story', label: 'Story' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-grid">
          <div className="footer-col-brand">
            <Link href="/" className="brand footer-brand" aria-label="Aval Designs home">
              <Image className="brand-mark" src="/aval-logo-burgundy.png" alt="" width={48} height={48} />
              <span className="brand-copy">
                <span>AVAL</span>
                <span>DESIGNS</span>
                <small>KATTOOR, COIMBATORE</small>
              </span>
            </Link>
            <p className="footer-tagline">
              Fashion <i>·</i> Elegance <i>·</i> You
            </p>
            <nav className="footer-nav" aria-label="Footer navigation">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-col-contact">
            <h2 className="footer-heading">Visit &amp; Contact</h2>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
                <a href={STUDIO_MAP_URL} target="_blank" rel="noopener noreferrer">
                  {STUDIO_INFO.address}
                </a>
              </li>
              <li>
                <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
                <a href={STUDIO_INFO.phoneHref}>{STUDIO_INFO.phoneDisplay}</a>
              </li>
              <li>
                <InstagramIcon size={15} />
                <a href={STUDIO_INFO.instagramUrl} target="_blank" rel="noopener noreferrer">
                  @avaldesigns · Instagram Reels
                </a>
              </li>
            </ul>
            <div className="footer-cta-row">
              <a
                className="button button-gold footer-wa-cta"
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Appointment on WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button footer-ig-cta"
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch Aval Designs Reels on Instagram"
              >
                <InstagramIcon size={16} />
                <span>Reels</span>
              </a>
            </div>
          </div>

          <div className="footer-col-hours">
            <h2 className="footer-heading">
              <Clock3 size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>Working Hours</span>
            </h2>
            <dl className="footer-hours">
              {STUDIO_INFO.hours.map(({ day, time }) => (
                <div key={day} className={time === 'Closed' ? 'is-closed' : undefined}>
                  <dt>{day}</dt>
                  <dd>{time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Aval Designs · Kattoor, Coimbatore</p>
          <div className="footer-credit">
            <span>Designed by</span>
            <Image
              className="footer-credit-logo"
              src="/designed-by-logo.png"
              alt="Designer logo"
              width={20}
              height={20}
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
