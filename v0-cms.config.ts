import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: 'Portfolio',
      schema: z.object({
        title: z.string().min(1),
        category: z.enum(['Bridal', 'Blouse', 'Embroidery', 'Occasion']),
        image: fields.image(),
        alt: z.string().min(1),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
