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

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'kids-wear',
    chapterNumber: 'Chapter 01',
    category: 'Kids Wear',
    headline: 'Little Heirloom Moments',
    narrative:
      'Childhood celebrations deserve outfits as joyful and gentle as the children who wear them. From handloom pattu pavadai woven with antique zari to cloud-soft tulle and twinkling satin frocks, every piece is measured for carefree movement and treasured family portraits.',
    photos: [
      {
        id: 'kids-1',
        title: 'Plum Silk & Checked Pattu',
        image: '/aval/story/kids-1.jpg',
        width: 800,
        height: 1200,
        caption: 'Keyhole plum raw silk bodice paired with handloom checked pattu and antique gold zari.',
        storyText:
          'Designed for temple mornings and family milestones, this classic pattu silhouette pairs a deep plum raw-silk bodice with a dark handloom-checked skirt bordered in traditional woven gold.',
        serviceInterest: 'Kids Wear',
      },
      {
        id: 'kids-2',
        title: 'Teal Silk & Brocade Waistband',
        image: '/aval/story/kids-2.jpg',
        width: 800,
        height: 1200,
        caption: 'Box-pleated teal handloom silk framed by maroon-and-gold brocade trim.',
        storyText:
          'Rich maroon zari borders frame the V-neckline, cap sleeves, and waist of this breathable teal silk dress—tailored with deep box pleats for effortless twirls.',
        serviceInterest: 'Kids Wear',
      },
      {
        id: 'kids-3',
        title: 'Champagne Sequin Party Frock',
        image: '/aval/story/kids-3.jpg',
        width: 800,
        height: 1200,
        caption: 'Soft golden satin frock embellished with geometric hand-sewn sequin motifs.',
        storyText:
          'Tailored with soft cotton lining inside and luminous champagne satin outside, delicate sequin scroll embroidery catches the studio light as she steps into her celebration.',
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
      'Every Aval Designs garment starts on the studio form—pinning, pleating, and testing drape until structure and softness align. These studio product pieces showcase our signature architectural petals, scalloped brocade yokes, and delicate handwork.',
    photos: [
      {
        id: 'product-1',
        title: 'Crimson Sculpted-Petal Gown',
        image: '/aval/story/product-1.jpg',
        width: 800,
        height: 1200,
        caption: 'Hand-layered 3D crimson silk petals cascading from a boned sweetheart bodice.',
        storyText:
          'Each oversized silk petal is individually shaped, edge-finished, and accented with metallic beadwork to build rich dimensional texture across the full-length skirt.',
        serviceInterest: 'Fashion Designing',
      },
      {
        id: 'product-2',
        title: 'Mauve & Scalloped Brocade Halter',
        image: '/aval/story/product-2.jpg',
        width: 800,
        height: 1200,
        caption: 'Fluid dusty-mauve pleated georgette paired with a scalloped ivory-gold brocade yoke.',
        storyText:
          'Fine knife-gathers fall seamlessly from a custom-cut scalloped brocade collar—blending effortless Indo-Western movement with classic Banarasi motifs.',
        serviceInterest: 'Fashion Designing',
      },
      {
        id: 'product-3',
        title: 'Olive Organza Starburst Kurta',
        image: '/aval/story/product-3.jpg',
        width: 800,
        height: 1200,
        caption: 'Moss-olive silk kurta with sheer organza sleeves and cascading starburst handwork.',
        storyText:
          'Delicate metallic vines and starburst sequins radiate around the scoop neckline and sheer organza cuffs, offering understated evening poise.',
        serviceInterest: 'Custom Tailoring',
      },
      {
        id: 'product-4',
        title: 'Crimson Collar & Zari Puff Set',
        image: '/aval/story/product-4.jpg',
        width: 800,
        height: 1200,
        caption: 'Structured crimson jacket blouse with zari collar and puff sleeves over violet silk.',
        storyText:
          'A sharp notched zari collar, covered fabric buttons, and metallic-weave puff sleeves turn a classic pattu skirt pairing into a bold bespoke statement.',
        serviceInterest: 'Custom Tailoring',
      },
    ],
  },
]
