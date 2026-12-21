import type { Metadata } from 'next'
import { StoryShowcase } from '@/components/story-showcase'
import { STORY_CHAPTERS } from '@/lib/story-chapters'

export const metadata: Metadata = {
  title: 'Story | Aval Designs — Heirloom Redesign, Kids Wear, Pongal & Product Design',
  description:
    'Explore the Aval Designs story: a 33-year-old Banaras Pattu reimagined into an engagement lehenga, plus Kids Wear party frocks, festive Pongal silks, and studio Product Design pieces.',
}

export default function StoryPage() {
  return (
    <main className="page-shell inner-page story-page">
      <StoryShowcase chapters={STORY_CHAPTERS} />
    </main>
  )
}
