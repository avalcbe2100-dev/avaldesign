'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getWhatsAppBookingUrl } from '@/lib/studio-info'

const serviceOptions = [
  'Garment Designing',
  'Blouse Stitching',
  'Bridal & Occasion Wear',
  'Custom Tailoring',
  'Alterations & Fitting',
  'Embroidery & Embellishments',
]

export function ContactForm() {
  const searchParams = useSearchParams()
  const queryService = searchParams.get('service') ?? ''
  const [selectedService, setSelectedService] = useState(
    serviceOptions.includes(queryService) ? queryService : ''
  )
  const [whatsappUrl, setWhatsappUrl] = useState('')

  useEffect(() => {
    setSelectedService(serviceOptions.includes(queryService) ? queryService : '')
  }, [queryService])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const service = String(formData.get('service') ?? '').trim()
    const date = String(formData.get('date') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    const lines = [
      'Hi Aval Designs, I have a studio enquiry:',
      `Name: ${name}`,
      `Phone: ${phone}`,
      service ? `Service: ${service}` : '',
      date ? `Preferred Date: ${date}` : '',
      `Message: ${message}`,
    ].filter(Boolean)

    const url = getWhatsAppBookingUrl(lines.join('\n'))
    setWhatsappUrl(url)

    const opened = window.open(url, '_blank', 'noopener,noreferrer')
    if (!opened) {
      window.location.assign(url)
    }
  }

  return <form className="contact-form" onSubmit={handleSubmit}>
    <label>Your Name *<input name="name" autoComplete="name" required minLength={2} maxLength={80} /></label>
    <label>Your Phone *<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required minLength={7} maxLength={20} pattern="[+0-9() .-]{7,20}" /></label>
    <label>Service Interest<select name="service" value={selectedService} onChange={(e) => setSelectedService(e.target.value)}><option value="" disabled>Select a service</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
    <label>Preferred Date<input name="date" type="date" /></label>
    <label className="message-field">Your Message *<textarea name="message" required minLength={10} maxLength={1000} rows={4} /></label>
    <button className="button button-dark form-submit" type="submit">Send Enquiry on WhatsApp <span aria-hidden="true">↗</span></button>
    {whatsappUrl && (
      <p className="form-notice" role="status">
        Opening WhatsApp with your enquiry details.{' '}
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
      </p>
    )}
  </form>
}
