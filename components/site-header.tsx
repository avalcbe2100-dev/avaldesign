'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { getWhatsAppBookingUrl } from '@/lib/studio-info'

const links = [
  { href: '/', label: 'Home' },
  { href: '/story', label: 'Story' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Aval Designs home" onClick={() => setOpen(false)}>
          <Image className="brand-mark" src="/aval-logo-burgundy.png" alt="Aval Designs logo" width={52} height={52} priority />
          <span className="brand-copy font-serif"><span>AVAL</span><span>DESIGNS</span><small>KATTOOR, COIMBATORE</small></span>
        </Link>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <a
            className="button button-dark nav-appointment"
            href={getWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Book Appointment <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
