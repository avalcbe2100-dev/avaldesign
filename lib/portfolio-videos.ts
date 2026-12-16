export type PortfolioShowcaseGroup = 'Our Work' | 'Customers'
export type PortfolioCraftCategory = 'Bridal' | 'Blouse Stitching' | 'Occasion Wear'

export interface PortfolioVideoItem {
  slug: string
  title: string
  showcase: PortfolioShowcaseGroup
  category: PortfolioCraftCategory
  serviceParam: string
  duration: string
  videoSrc: string
  posterSrc: string
  width: number
  height: number
  summary: string
  craftDetails: string[]
  featured?: boolean
}

export const PORTFOLIO_VIDEOS: PortfolioVideoItem[] = [
  {
    slug: 'emerald-zardozi-bridal-blouse',
    title: 'Emerald Zardozi Bridal Blouse',
    showcase: 'Our Work',
    category: 'Bridal',
    serviceParam: 'Occasion & Bridal Wear',
    duration: '0:11',
    videoSrc: '/aval/portfolio/emerald-zardozi-bridal-blouse.mp4',
    posterSrc: '/aval/portfolio/posters/emerald-zardozi-bridal-blouse.jpg',
    width: 480,
    height: 818,
    summary: 'Deep emerald silk bridal blouse finished with hand-worked peacock zardozi, lattice aari motifs, and pearl-beaded sleeve hems.',
    craftDetails: [
      'Handcrafted peacock & floral zardozi back motif',
      'Honeycomb aari lattice across the upper back',
      'Tailored elbow-length sleeves paired with crimson kanjivaram silk',
    ],
    featured: true,
  },
  {
    slug: 'ebony-crimson-zari-anarkali',
    title: 'Ebony & Crimson Zari Anarkali',
    showcase: 'Customers',
    category: 'Occasion Wear',
    serviceParam: 'Fashion Designing',
    duration: '0:16',
    videoSrc: '/aval/portfolio/ebony-crimson-zari-anarkali.mp4',
    posterSrc: '/aval/portfolio/posters/ebony-crimson-zari-anarkali.jpg',
    width: 480,
    height: 818,
    summary: 'Happy client wearing a bespoke full-flare black Anarkali gown accented with handloom crimson zari sleeves and hem border.',
    craftDetails: [
      'Full-circle kalidar flare for effortless movement',
      'Contrast crimson zari-woven sleeves and border hem',
      'Contoured sweetheart bodice tailored to client measurements',
    ],
    featured: true,
  },
  {
    slug: 'lilac-cutwork-bridal-blouse',
    title: 'Lilac Lattice Cutwork Blouse',
    showcase: 'Our Work',
    category: 'Blouse Stitching',
    serviceParam: 'Blouse Stitching',
    duration: '0:15',
    videoSrc: '/aval/portfolio/lilac-cutwork-bridal-blouse.mp4',
    posterSrc: '/aval/portfolio/posters/lilac-cutwork-bridal-blouse.jpg',
    width: 480,
    height: 818,
    summary: 'Soft lilac bridal silk blouse showcasing geometric back cutwork, hand-strung bead trellis, and scalloped sleeve borders.',
    craftDetails: [
      'Precision keyhole back with hand-strung crystal trellis',
      'Beaded neckline & scalloped cuff finishing',
      'Custom-fitted to complement a magenta pattu saree',
    ],
  },
  {
    slug: 'emerald-magenta-half-saree',
    title: 'Emerald & Magenta Half-Saree',
    showcase: 'Customers',
    category: 'Occasion Wear',
    serviceParam: 'Custom Tailoring',
    duration: '0:07',
    videoSrc: '/aval/portfolio/emerald-magenta-half-saree.mp4',
    posterSrc: '/aval/portfolio/posters/emerald-magenta-half-saree.jpg',
    width: 480,
    height: 818,
    summary: 'Client outdoor look in a knife-pleated forest-green silk skirt paired with a colour-blocked magenta and emerald blouse.',
    craftDetails: [
      'Signature geometric sleeve colour-blocking',
      'Crisp knife-pleated floor-length silk skirt',
      'Gold-zari bordered drape tailored for clean shoulder fall',
    ],
  },
  {
    slug: 'coral-silk-bridal-blouse',
    title: 'Coral Silk Dori-Back Blouse',
    showcase: 'Our Work',
    category: 'Blouse Stitching',
    serviceParam: 'Blouse Stitching',
    duration: '0:06',
    videoSrc: '/aval/portfolio/coral-silk-bridal-blouse.mp4',
    posterSrc: '/aval/portfolio/posters/coral-silk-bridal-blouse.jpg',
    width: 480,
    height: 818,
    summary: 'Vibrant coral silk saree blouse featuring a deep rounded back, tassel dori tie-up, and floral metallic border embroidery.',
    craftDetails: [
      'Deep U-neck back cut with balanced shoulder support',
      'Hand-embroidered floral vine along neckline and sleeves',
      'Scattered gold buttis with custom silk dori tie',
    ],
  },
  {
    slug: 'mustard-gold-lehenga',
    title: 'Mustard Gold Scalloped Lehenga',
    showcase: 'Customers',
    category: 'Bridal',
    serviceParam: 'Occasion & Bridal Wear',
    duration: '0:07',
    videoSrc: '/aval/portfolio/mustard-gold-lehenga.mp4',
    posterSrc: '/aval/portfolio/posters/mustard-gold-lehenga.jpg',
    width: 480,
    height: 818,
    summary: 'Smiling client styled in a warm mustard-gold choli with scalloped zari-embroidered neckline and matching polka-motif lehenga.',
    craftDetails: [
      'Hand-finished scalloped neckline and waist hem',
      'Delicate zari & mirror floral detailing on sheer sleeves',
      'Coordinated pleated skirt and gold-edged dupatta',
    ],
  },
  {
    slug: 'brocade-one-shoulder-drape',
    title: 'Crimson Brocade One-Shoulder',
    showcase: 'Our Work',
    category: 'Occasion Wear',
    serviceParam: 'Fashion Designing',
    duration: '0:11',
    videoSrc: '/aval/portfolio/brocade-one-shoulder-drape.mp4',
    posterSrc: '/aval/portfolio/posters/brocade-one-shoulder-drape.jpg',
    width: 480,
    height: 818,
    summary: 'Contemporary crimson-and-gold woven brocade bodice tailored with an asymmetrical one-shoulder silhouette and pleated drape.',
    craftDetails: [
      'Structured one-shoulder bodice with clean dart shaping',
      'Rich floral Banarasi brocade with metallic zari weave',
      'Pre-pleated shoulder drape for fuss-free festive wear',
    ],
  },
  {
    slug: 'pearl-halter-reception-gown',
    title: 'Pearl-Embellished Halter Gown',
    showcase: 'Customers',
    category: 'Occasion Wear',
    serviceParam: 'Occasion & Bridal Wear',
    duration: '0:06',
    videoSrc: '/aval/portfolio/pearl-halter-reception-gown.mp4',
    posterSrc: '/aval/portfolio/posters/pearl-halter-reception-gown.jpg',
    width: 480,
    height: 818,
    summary: 'Reception client radiant in an ivory high-neck halter ensemble richly encrusted with hand-sewn pearls and tonal shimmer.',
    craftDetails: [
      'High-collar halter neckline beaded with graduated pearls',
      'Seamless armhole & shoulder shaping for comfortable wear',
      'Soft ivory-gold shimmer overlay tailored for evening lighting',
    ],
  },
]
