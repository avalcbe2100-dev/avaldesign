import type { Metadata } from 'next'
import { STUDIO_INFO } from '@/lib/studio-info'

export const SITE_URL = 'https://avaldesign.in'
export const SITE_NAME = 'AVAL DESIGNS'

const DEFAULT_OG_IMAGE = {
  url: '/aval/hero-banner.jpg',
  width: 2048,
  height: 682,
  alt: 'Aval Designs — Fashion design and custom tailoring studio in Coimbatore',
}

export interface PageSeoInput {
  path: string
  title: string
  description: string
  ogImage?: {
    url: string
    width: number
    height: number
    alt: string
  }
}

export function buildPageMetadata({
  path,
  title,
  description,
  ogImage = DEFAULT_OG_IMAGE,
}: PageSeoInput): Metadata {
  const canonicalUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: SITE_NAME,
      url: canonicalUrl,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  }
}

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: STUDIO_INFO.name,
    description:
      'Fashion design, custom tailoring, blouse stitching, bridal and occasion wear studio in Kattoor, Coimbatore.',
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${SITE_URL}/#localbusiness`,
    },
  }
}

export function getLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: STUDIO_INFO.name,
    description:
      'Fashion design and custom tailoring studio in Kattoor, Coimbatore, offering bespoke blouse stitching, bridal and occasion wear, alterations, and embroidery.',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/aval-logo-burgundy.png`,
    image: [
      `${SITE_URL}/aval/studio-interior.jpg`,
      `${SITE_URL}/aval/hero-banner.jpg`,
    ],
    telephone: '+919944033618',
    foundingDate: '2011',
    founder: {
      '@type': 'Person',
      name: 'Rajitha Suresh',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'No 82, Regal complex, Ranga Konar St, Kattoor, Anupperpalayam, Ram Nagar',
      addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu',
      postalCode: '641009',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'City',
      name: 'Coimbatore',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    sameAs: [STUDIO_INFO.instagramUrl],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Fashion Design & Tailoring Services',
      itemListElement: [
        'Garment Designing',
        'Blouse Stitching',
        'Bridal & Occasion Wear',
        'Custom Tailoring',
        'Alterations & Fitting',
        'Embroidery & Embellishments',
      ].map((serviceName) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: serviceName,
        },
      })),
    },
  }
}

export function getWebPageJsonLd({
  path,
  name,
  description,
}: {
  path: string
  name: string
  description: string
}) {
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-IN',
    isPartOf: {
      '@id': `${SITE_URL}/#website`,
    },
    about: {
      '@id': `${SITE_URL}/#localbusiness`,
    },
  }
}

export function getBreadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  }
}
