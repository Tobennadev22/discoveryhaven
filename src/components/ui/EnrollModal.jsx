import { useState } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button'
import { usePaystack } from '../../hooks/usePaystack'

const INPUT = 'input-field'
const LABEL = 'mb-1.5 block font-body text-sm font-extrabold text-white'

// Registration for a confirmed event (see EVENTS in data/content.js).
export function EnrollModal({ isOpen, onClose, event }) {
  const [form, setForm] = useState({ name: '', email: '', childName: '', childAge: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const { pay } = usePaystack()

  if (!isOpen || !event) return null

  const update = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    pay({
      email: form.email,
      amount: event.price,
      name: form.name,
      metadata: {
        'Child Name': form.childName,
        'Child Age': form.childAge,
        'Event': event.title,
        'Event Id': event.id,
      },
      onSuccess: () => {
        setLoading(false)
        setSuccess(true)
        if (window.fbq) {
          window.fbq('track', 'Purchase', {
            value: Number(event.price),
            currency: 'NGN',
            content_name: event.title,
            content_type: 'product',
          })
        }
      },
      onClose: () => setLoading(false),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 py-10">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-title"
        className="relative z-10 my-auto w-full max-w-md rounded-4xl border border-white/15 bg-panel p-7 text-white sm:p-8"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X size={22} />
        </button>

        {success ? (
          <div className="py-8 text-center">
            <h3 className="mb-2 font-cherry text-h3">Payment received</h3>
            <p className="font-body text-white/80">
              We’ll send confirmation details to <strong>{form.email}</strong>.
            </p>
            <Button className="mt-6" onClick={onClose}>Close</Button>
          </div>
        ) : (
          <>
            <div className="mb-6 pr-10">
              <span className="mb-3 inline-block rounded-full bg-yellow px-3 py-1 font-body text-xs font-extrabold text-ink">
                {[event.date, event.duration, event.ages && `Ages ${event.ages}`].filter(Boolean).join(' · ')}
              </span>
              <h3 id="event-title" className="font-cherry text-h3">{event.title}</h3>
              {event.price ? (
                <p className="mt-1 font-body font-extrabold text-yellow">₦{event.price.toLocaleString()}</p>
              ) : null}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="ev-name" className={LABEL}>Your name</label>
                <input id="ev-name" required className={INPUT} value={form.name} onChange={update('name')} />
              </div>
              <div>
                <label htmlFor="ev-email" className={LABEL}>Your email</label>
                <input id="ev-email" required type="email" className={INPUT} value={form.email} onChange={update('email')} />
              </div>
              <div>
                <label htmlFor="ev-child" className={LABEL}>Child’s name</label>
                <input id="ev-child" required className={INPUT} value={form.childName} onChange={update('childName')} />
              </div>
              <div>
                <label htmlFor="ev-age" className={LABEL}>Child’s age</label>
                <input id="ev-age" required type="number" min="4" max="18" className={INPUT} value={form.childAge} onChange={update('childAge')} />
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? 'Processing…' : `Pay ₦${event.price?.toLocaleString()} and register`}
              </Button>
              <p className="text-center font-body text-xs text-white/60">Secure checkout with Paystack</p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
