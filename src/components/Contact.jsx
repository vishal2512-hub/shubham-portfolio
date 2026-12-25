import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { contact } from '../data'
import SectionHeading from './SectionHeading'
import Button from './Button'

const fieldClass =
  'w-full rounded-lg border border-cream/15 bg-panel px-4 py-3 text-cream outline-none transition-colors focus:border-gold'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sent
  const today = new Date().toISOString().split('T')[0]

  // Opens WhatsApp (Shubham's number from data.js) with the enquiry already typed.
  // No backend needed. To use a real backend later:
  // fetch('/your-endpoint', { method: 'POST', body: JSON.stringify(values) })
  const handleSubmit = (event) => {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.currentTarget))
    const message = [
      'Hi Shubham, I would like to book a shoot.',
      '',
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Shoot type: ${values.shootType}`,
      `Date: ${values.date || 'Not decided'}`,
      '',
      values.message,
    ].join('\n')

    const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener')
    setStatus('sent')
  }

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-24">
      <SectionHeading eyebrow={contact.eyebrow} title={contact.title} />

      <form data-reveal onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-cream/70">
          Name
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm text-cream/70">
          Email
          <input name="email" type="email" required autoComplete="email" className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm text-cream/70">
          Phone
          <input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+\s\-]{8,15}" title="Enter a valid phone number" className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm text-cream/70">
          Shoot type
          <select name="shootType" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select one
            </option>
            {contact.shootTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm text-cream/70 md:col-span-2">
          Date
          <input name="date" type="date" min={today} className={`${fieldClass} [color-scheme:dark]`} />
        </label>
        <label className="grid gap-2 text-sm text-cream/70 md:col-span-2">
          Message
          <textarea name="message" rows={5} required className={fieldClass} />
        </label>

        <div className="flex items-center gap-4 md:col-span-2">
          <Button type="submit">Send on WhatsApp</Button>
          <AnimatePresence>
            {status === 'sent' && (
              <motion.p
                role="status"
                initial={{ opacity: 0, x: -16, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="text-sm text-gold"
              >
                ✓ Opening WhatsApp… if nothing opens, message {contact.whatsappDisplay}.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </form>
      <p data-reveal className="mt-8 text-sm text-cream/60">
        Prefer to talk? WhatsApp{' '}
        <a
          href={`https://wa.me/${contact.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="text-gold hover:underline"
        >
          {contact.whatsappDisplay}
        </a>
      </p>
    </section>
  )
}
