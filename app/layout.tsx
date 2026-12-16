import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatsAppButton } from '@/components/whatsapp-button'

const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', weight: ['400', '500', '600'] })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })

export const metadata: Metadata = {
  title: 'Aval Designs | Fashion, Tailoring & Blouse Stitching in Coimbatore',
  description: 'Aval Designs is a fashion design and tailoring studio in Kattoor, Coimbatore. Discover custom tailoring, blouse stitching, bridal and occasion wear.',
  icons: { icon: '/aval-logo-original.png', apple: '/aval-logo-original.png' },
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
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
