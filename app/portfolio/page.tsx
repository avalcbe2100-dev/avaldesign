import type { Metadata } from 'next'
import { PortfolioGallery } from '@/components/portfolio-gallery'
import { PORTFOLIO_VIDEOS } from '@/lib/portfolio-videos'

export const metadata: Metadata = {
  title: 'Portfolio | Aval Designs — Our Work & Customer Showcase',
  description:
    'Watch real customer fittings, hand-embroidered bridal blouses, festive cotton dresses, and occasion wear tailored by Aval Designs in Kattoor, Coimbatore.',
}

export default function PortfolioPage() {
  return (
    <main className="page-shell inner-page portfolio-page">
      <PortfolioGallery items={PORTFOLIO_VIDEOS} />
    </main>
  )
}
