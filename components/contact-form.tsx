'use client'

import { useState } from 'react'

const serviceOptions = ['Fashion Designing', 'Custom Tailoring', 'Blouse Stitching', 'Occasion & Bridal Wear', 'Alterations & Perfect Fit', 'Finishing Details']

export function ContactForm({ selectedService = '' }: { selectedService?: string }) {
  const [notice, setNotice] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('Your details are valid, but online enquiry delivery is not configured yet. Please call the studio to send your enquiry.')
  }

  return <form className="contact-form" onSubmit={handleSubmit}>
    <label>Your Name *<input name="name" autoComplete="name" required minLength={2} maxLength={80} /></label>
    <label>Your Phone *<input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={20} pattern="[+0-9() .-]{7,20}" /></label>
    <label>Service Interest<select name="service" defaultValue={serviceOptions.includes(selectedService) ? selectedService : ''}><option value="" disabled>Select a service</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
    <label>Preferred Date<input name="date" type="date" /></label>
    <label className="message-field">Your Message *<textarea name="message" required minLength={10} maxLength={1000} rows={4} /></label>
    <button className="button button-dark form-submit" type="submit">Send Enquiry <span aria-hidden="true">→</span></button>
    {notice && <p className="form-notice" role="status">{notice} <a href="tel:+919944033618">Call 099440 33618</a></p>}
  </form>
}
