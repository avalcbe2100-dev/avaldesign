export type StoryCategoryId = 'kids-wear' | 'pongal-festival' | 'product-design'

export interface StoryPhoto {
  id: string
  title: string
  image: string
  width: number
  height: number
  caption: string
  storyText: string
  serviceInterest: string
}

export interface StoryChapter {
  id: StoryCategoryId
  chapterNumber: string
  category: string
  headline: string
  narrative: string
  photos: StoryPhoto[]
}

export interface HeirloomSlide {
  id: string
  slideNumber: string
  label: string
  title: string
  caption: string
  image: string
  width: number
  height: number
  alt: string
}

export const HEIRLOOM_SLIDES: HeirloomSlide[] = [
  {
    id: 'heirloom-1',
    slideNumber: '01',
    label: 'A Keepsake, Reimagined',
    title: "Amma's saree. Her lehenga.",
    caption: 'How 33 years of cherished memory became a custom engagement-day outfit.',
    image: '/aval/story/heirloom/slide-1.jpg',
    width: 701,
    height: 882,
    alt: "Amma's saree reimagined into Yashita's engagement lehenga — cover slide",
  },
  {
    id: 'heirloom-2',
    slideNumber: '02',
    label: 'Before It All',
    title: '33 years ago',
    caption: "Amma's pre-wedding Banaras Pattu — the one she wore as a bride-to-be.",
    image: '/aval/story/heirloom/slide-2.jpg',
    width: 666,
    height: 871,
    alt: "Vintage photographs of Amma wearing her pre-wedding Banaras Pattu saree 33 years ago",
  },
  {
    id: 'heirloom-3',
    slideNumber: '03',
    label: 'The Idea',
    title: 'Saved just as new.',
    caption: "Yashita wanted to wear something of Amma's on her engagement. This was the one.",
    image: '/aval/story/heirloom/slide-3.jpg',
    width: 666,
    height: 871,
    alt: 'Amma unfolding and admiring her preserved golden Banaras Pattu saree',
  },
  {
    id: 'heirloom-4',
    slideNumber: '04',
    label: 'Sourcing',
    title: 'Matching every thread.',
    caption: "Silks, linings and tissue organza chosen to honour the pattu's colour and weight.",
    image: '/aval/story/heirloom/slide-4.jpg',
    width: 666,
    height: 871,
    alt: 'Colour-matching silks, linings and tissue organza against the heirloom Banaras Pattu',
  },
  {
    id: 'heirloom-5',
    slideNumber: '05',
    label: 'The Trials',
    title: 'Fitting, draping, reworking.',
    caption: 'The skirt, pleats and borders placed with care — each fitting closer to her vision.',
    image: '/aval/story/heirloom/slide-5.jpg',
    width: 666,
    height: 871,
    alt: 'Studio fitting trials shaping the lehenga skirt, pleats and heirloom borders',
  },
  {
    id: 'heirloom-6',
    slideNumber: '06',
    label: 'The Details',
    title: 'Hand-embroidered florals',
    caption: 'Scalloped sleeves, a sweeping back neckline and zardozi-style work — new craft on old silk.',
    image: '/aval/story/heirloom/slide-6.jpg',
    width: 681,
    height: 867,
    alt: 'Close-up of scalloped sleeves, sweeping back neckline and hand-embroidered floral zardozi work',
  },
  {
    id: 'heirloom-7',
    slideNumber: '07',
    label: 'Engagement Day',
    title: "Amma's pattu, now her own.",
    caption: 'A mother’s wedding saree reborn for her daughter’s new beginning.',
    image: '/aval/story/heirloom/slide-7.jpg',
    width: 664,
    height: 863,
    alt: "Yashita and her fiancé smiling on engagement day in Amma's redesigned heirloom lehenga",
  },
]

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'kids-wear',
    chapterNumber: 'Chapter 01',
    category: 'Kids Wear',
    headline: 'Little Heirloom Moments',
    narrative:
      'Childhood celebrations deserve outfits as joyful and gentle as the children who wear them. From luminous champagne satin and playful double-ruffled pink frocks to sunlit yellow organza swirls and cloud-soft lavender tulle, every piece is tailored for carefree movement and treasured family portraits.',
    photos: [
      {
        id: 'kids-1',
        title: 'Champagne Sequin Party Frock',
        image: '/aval/story/kids-1.jpg',
        width: 246,
        height: 370,
        caption: 'Soft golden satin frock embellished with geometric hand-sewn sequin motifs.',
        storyText:
          'Tailored with soft cotton lining inside and luminous champagne satin outside, delicate sequin scroll embroidery catches the studio light as she steps into her celebration.',
        serviceInterest: 'Kids Wear',
      },
      {
        id: 'kids-2',
        title: 'Blush Pink Diamond-Ruffle Frock',
        image: '/aval/story/kids-2.jpg',
        width: 372,
        height: 520,
        caption: 'Textured diamond-patterned pink bodice paired with bold magenta-and-ivory ruffled tulle tiers.',
        storyText:
          'Playful and photogenic from every angle, this sleeveless party frock blends a delicately patterned blush bodice with voluminous tulle skirts edged in vibrant magenta-and-white ruffled borders.',
        serviceInterest: 'Kids Wear',
      },
      {
        id: 'kids-3',
        title: 'Buttercream Organza Swirl Frock',
        image: '/aval/story/kids-3.jpg',
        width: 372,
        height: 520,
        caption: 'Pastel yellow organza frock with structured ribbon straps, spiral ruffles, and a sheer wing drape.',
        storyText:
          'Designed to catch every breeze and twirl, crisp translucent organza ribbons spiral across the layered buttercream skirt, crowned by tailored bow-strap shoulders and a flowing sheer drape.',
        serviceInterest: 'Kids Wear',
      },
      {
        id: 'kids-4',
        title: 'Lavender Double-Ruffle Tulle',
        image: '/aval/story/kids-4.jpg',
        width: 800,
        height: 1200,
        caption: 'Lilac satin bodice topped with floral shoulder appliqués and twin frothy ruffles.',
        storyText:
          'Whimsical layered tulle meets hand-finished floral straps in pastel lavender—crafted light as air so little ones can play, smile, and shine all evening.',
        serviceInterest: 'Kids Wear',
      },
    ],
  },
  {
    id: 'pongal-festival',
    chapterNumber: 'Chapter 02',
    category: 'Pongal Festival',
    headline: 'Sunlit Harvest & Silk Traditions',
    narrative:
      'Pongal in Coimbatore begins with golden morning light, swaying coconut palms, and fresh handloom silks. Our Pongal story celebrates colour-blocked half-sarees, pearl-tassel puff sleeves, and vibrant crimson drapes tailored for joyful harvests shared together.',
    photos: [
      {
        id: 'pongal-1',
        title: 'Emerald & Magenta Half-Saree',
        image: '/aval/story/pongal-1.jpg',
        width: 800,
        height: 1200,
        caption: 'Knife-pleated forest-green silk skirt and geometric colour-blocked magenta blouse.',
        storyText:
          'Under tall coconut palms, bold temple-inspired sleeve colour-blocking bridges deep magenta and forest green, paired with a crisp gold-edged drape.',
        serviceInterest: 'Custom Tailoring',
      },
      {
        id: 'pongal-2',
        title: 'Rose & Sage Garden Morning',
        image: '/aval/story/pongal-2.jpg',
        width: 800,
        height: 1200,
        caption: 'Coordinated festive silks in rose-blush temple weave and sage-olive with pearl sleeves.',
        storyText:
          'Captured amid blooming garden roses, two complementary silhouettes weave together soft blush tissue, woven temple borders, and sage-green puff sleeves finished with pearl droplets.',
        serviceInterest: 'Fashion Designing',
      },
      {
        id: 'pongal-3',
        title: 'Olive & Antique Gold Harvest',
        image: '/aval/story/pongal-3.jpg',
        width: 800,
        height: 1200,
        caption: 'Warm olive and antique-gold silk half-sarees trimmed with coral-red borders.',
        storyText:
          'Designed for unhurried Pongal laughter, structured organza puff sleeves and coral-piped pleats bring fresh contemporary balance to timeless festive weaves.',
        serviceInterest: 'Custom Tailoring',
      },
      {
        id: 'pongal-4',
        title: 'Crimson Courtyard Silhouette',
        image: '/aval/story/pongal-4.jpg',
        width: 800,
        height: 1200,
        caption: 'Vermilion silk saree-skirt and scalloped cap-sleeve blouse in sunlit harvest warmth.',
        storyText:
          'Woven gold buttis sparkle across rich vermilion silk, tailored with a sweetheart neckline and petal-scalloped sleeves that celebrate rural Tamil harvest heritage.',
        serviceInterest: 'Blouse Stitching',
      },
    ],
  },
  {
    id: 'product-design',
    chapterNumber: 'Chapter 03',
    category: 'Product Design',
    headline: 'From Sketch to Sculpted Silhouette',
    narrative:
      'Every Aval Designs garment starts on the studio form—pinning, pleating, and testing drape until structure and softness align. These studio product pieces showcase our signature colour-blocked silk half-sarees, notched zari collars, and tailored puff-sleeve silhouettes.',
    photos: [
      {
        id: 'product-1',
        title: 'Magenta Silk & Purple Pleated Drape',
        image: '/aval/story/product-1.jpg',
        width: 374,
        height: 522,
        caption: 'Rani-magenta silk half-saree paired with puff sleeves and a deep plum-purple pleated drape.',
        storyText:
          'Tailored on the studio form for crisp movement, this jewel-toned silk pairing contrasts a woven gold-bordered magenta skirt and sweetheart puff-sleeve blouse with finely pleated royal purple silk.',
        serviceInterest: 'Fashion Designing',
      },
      {
        id: 'product-2',
        title: 'Crimson Zari Collar & Violet Skirt',
        image: '/aval/story/product-2.jpg',
        width: 374,
        height: 522,
        caption: 'Structured crimson jacket blouse with notched zari collar and puff sleeves over violet silk.',
        storyText:
          'A sharp notched zari collar, covered fabric buttons, and metallic-weave puff sleeves turn a classic box-pleated violet pattu skirt with crimson border into a bold bespoke statement.',
        serviceInterest: 'Custom Tailoring',
      },
      {
        id: 'product-3',
        title: 'Seafoam Silk & Crimson Zari Drape',
        image: '/aval/story/product-3.jpg',
        width: 374,
        height: 521,
        caption: 'Mint-seafoam silk half-saree with square-neck puff sleeves and a crimson gold-striped drape.',
        storyText:
          'Cool seafoam handloom silk meets dramatic warmth in this studio-finished half-saree, styled with soft gathered puff sleeves and a crisp crimson drape banded in antique gold zari.',
        serviceInterest: 'Custom Tailoring',
      },
      {
        id: 'product-4',
        title: 'Mustard Bustier & Ivory Draped Skirt',
        image: '/aval/story/product-4.jpg',
        width: 346,
        height: 511,
        caption: 'Structured yellow embroidered bustier corset paired with a fluid ivory twist-draped satin skirt.',
        storyText:
          'Modern studio draping meets delicate metallic-gold accents—this sculpted mustard bustier with sleek shoulder straps pairs effortlessly with a luminous ivory satin skirt gathered neatly at the waist.',
        serviceInterest: 'Fashion Designing',
      },
    ],
  },
]
