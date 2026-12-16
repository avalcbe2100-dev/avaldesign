export const STUDIO_INFO = {
  name: 'Aval Designs',
  phoneDisplay: '099440 33618',
  phoneHref: 'tel:+919944033618',
  whatsappNumber: '919944033618',
  instagramUrl: 'https://www.instagram.com/avaldesigns/reels/?hl=en',
  address:
    'No 82, Regal complex, Ranga Konar St, Kattoor, Anupperpalayam, Ram Nagar, Coimbatore, Tamil Nadu 641009',
  hours: [
    { day: 'Monday', time: '10 AM–7 PM' },
    { day: 'Tuesday', time: '10 AM–7 PM' },
    { day: 'Wednesday', time: '10 AM–7 PM' },
    { day: 'Thursday', time: '10 AM–7 PM' },
    { day: 'Friday', time: '10 AM–7 PM' },
    { day: 'Saturday', time: '10 AM–7 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
} as const

export const STUDIO_MAP_URL = `https://maps.google.com/?q=${encodeURIComponent(STUDIO_INFO.address)}`
export const STUDIO_MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(STUDIO_INFO.address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`

export function getWhatsAppBookingUrl(message?: string): string {
  const defaultMessage = 'Hi Aval Designs, I would like to book an appointment.'
  const text = encodeURIComponent(message ?? defaultMessage)
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${text}`
}
