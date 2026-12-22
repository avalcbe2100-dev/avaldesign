import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const BASE_URL = 'https://avaldesign.in'

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/story',
  '/services',
  '/portfolio',
  '/contact',
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
  }))
}
