import type { Metadata } from 'next'
import { StoryShowcase } from '@/components/story-showcase'
import { STORY_CHAPTERS } from '@/lib/story-chapters'

export const metadata: Metadata = {
  title: 'Story | Aval Designs — Kids Wear, Pongal Festival & Product Design',
  description:
    'Explore the Aval Designs story across three chapters: handcrafted Kids Wear, Pongal Festival traditions, and studio Product Design silhouettes.',
}

export default function StoryPage() {
  return (
    <main className="page-shell inner-page story-page">
      <StoryShowcase chapters={STORY_CHAPTERS} />
    </main>
  )
}
