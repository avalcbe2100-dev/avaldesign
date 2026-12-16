import Image from 'next/image'
import { InstagramIcon } from '@/components/instagram-icon'
import { STUDIO_INFO, getWhatsAppBookingUrl } from '@/lib/studio-info'

export function WhatsAppButton() {
  return (
    <div className="floating-social-dock" aria-label="Quick social and booking actions">
      <a
        className="instagram-button"
        href={STUDIO_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Watch Aval Designs Reels on Instagram"
        title="Instagram Reels"
      >
        <InstagramIcon size={22} />
      </a>
      <a
        className="whatsapp-button"
        href={getWhatsAppBookingUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Aval Designs on WhatsApp"
        title="Chat on WhatsApp"
      >
        <Image src="/whatsapp-logo.png" alt="WhatsApp" width={48} height={48} className="whatsapp-logo-img" />
      </a>
    </div>
  )
}
