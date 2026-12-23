import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { StoryShowcase } from '@/components/story-showcase'
import { buildPageMetadata, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo'
import { STORY_CHAPTERS } from '@/lib/story-chapters'

const PAGE_TITLE = 'Our Story | AVAL DESIGNS Coimbatore'
const PAGE_DESCRIPTION =
  'Explore Aval Designs stories: a 33-year-old Banaras Pattu redesigned into a lehenga, kids party frocks, Pongal silks, and custom studio creations.'

export const metadata: Metadata = buildPageMetadata({
  path: '/story',
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  ogImage: {
    url: '/aval/story/heirloom/slide-1.jpg',
    width: 701,
    height: 882,
    alt: "Amma's saree reimagined into Yashita's engagement lehenga by Aval Designs",
  },
})

export default function StoryPage() {
  return (
    <main className="page-shell inner-page story-page">
      <JsonLd
        data={getWebPageJsonLd({
          path: '/story',
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
        })}
      />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Story', path: '/story' },
        ])}
      />
      <StoryShowcase chapters={STORY_CHAPTERS} />
    </main>
  )
}
