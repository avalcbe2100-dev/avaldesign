import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import { JsonLd } from '@/components/json-ld'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatsAppButton } from '@/components/whatsapp-button'
import {
  SITE_NAME,
  SITE_URL,
  getLocalBusinessJsonLd,
  getWebSiteJsonLd,
} from '@/lib/seo'

const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', weight: ['400', '500', '600'] })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'AVAL DESIGNS | Fashion & Tailoring in Coimbatore',
  description: 'Aval Designs is a fashion design and custom tailoring studio in Kattoor, Coimbatore. Bespoke blouse stitching, bridal wear, and occasion outfits.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: { icon: '/aval-logo-burgundy.png', apple: '/aval-logo-burgundy.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFF2E5',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${cormorant.variable} ${dmSans.variable} font-sans antialiased`}>
        <JsonLd data={getWebSiteJsonLd()} />
        <JsonLd data={getLocalBusinessJsonLd()} />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
