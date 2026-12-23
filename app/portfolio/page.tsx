import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { PortfolioGallery } from '@/components/portfolio-gallery'
import { PORTFOLIO_VIDEOS } from '@/lib/portfolio-videos'
import { buildPageMetadata, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo'

const PAGE_TITLE = 'Fashion Design Portfolio | AVAL DESIGNS'
const PAGE_DESCRIPTION =
  'View real client fittings, embroidered bridal blouses, festive cotton dresses, and custom occasion wear reels by Aval Designs in Coimbatore.'

export const metadata: Metadata = buildPageMetadata({
  path: '/portfolio',
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  ogImage: {
    url: '/aval/portfolio/posters/emerald-zardozi-bridal-blouse.jpg',
    width: 480,
    height: 818,
    alt: 'Emerald zardozi bridal blouse tailored by Aval Designs in Coimbatore',
  },
})

export default function PortfolioPage() {
  return (
    <main className="page-shell inner-page portfolio-page">
      <JsonLd
        data={getWebPageJsonLd({
          path: '/portfolio',
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
        })}
      />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ])}
      />
      <PortfolioGallery items={PORTFOLIO_VIDEOS} />
    </main>
  )
}
