'use client'

import { useState } from 'react'
import { pexelsUrl, imgFallback } from '@/lib/utils'

const TIERS = [
  {
    key: 'essentials',
    name: 'Essentials',
    price: '$79',
    desc: 'A great starting point for first-timers.',
    features: [
      'Review your draft listing and improve it',
      'Identify 3–5 matching trades',
      'One round of edits',
    ],
    popular: false,
  },
  {
    key: 'advantage',
    name: 'Advantage',
    price: '$249',
    desc: 'Full-service from listing to handshake.',
    features: [
      'Write and manage your listing for you',
      'Find and vet matching trades',
      'Coordinate both sides of the trade',
      'Written trade summary',
    ],
    popular: true,
  },
  {
    key: 'premier',
    name: 'Premier',
    price: '$599',
    desc: 'For complex, high-value, or multi-leg trades.',
    features: [
      'Everything in Advantage',
      'Dedicated concierge advisor',
      'Unlimited rounds',
      'Escrow coordination',
      'Priority support',
    ],
    popular: false,
  },
]

export default function ConciergePage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', have: '', want: '', location: '', travel: '', dates: '', guests: '', manage: '', callTime: '' })
  const [tier, setTier] = useState('advantage')
  const [submitted, setSubmitted] = useState(false)

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      const { createClient } = await import('@/lib/supabase/client')
      const supabase = createClient()
      await (supabase as any).from('concierge_requests').insert({ tier, details: { ...form } })
    } catch {
      // Continue even if DB not connected
    }
    setSubmitted(true)
  }

  const heroFb = imgFallback('lodge')

  return (
    <>
      {/* Hero */}
      <div className="concierge-hero">
        <div className="photo" style={{ backgroundImage: `url('${pexelsUrl('lodge')}')`, backgroundColor: heroFb }} />
        <div className="scrim" />
        <div className="concierge-hero-in">
          <div className="kicker">Field & Fairway Concierge</div>
          <h1>Let us find, arrange, and manage your trade.</h1>
          <p>Not sure where to start? Tell us what you have and what you want — we&apos;ll do the heavy lifting.</p>
        </div>
      </div>

      {/* Pricing tiers */}
      <div className="section">
        <div className="section-head">
          <div>
            <div className="eyebrow">Pricing</div>
            <h2>Flat-rate, no surprises</h2>
            <p>We&apos;ll confirm your price before we begin. No charge until you approve.</p>
          </div>
        </div>
      </div>

      <div className="tier-grid">
        {TIERS.map((t) => (
          <div key={t.key} className={`tier${t.popular ? ' popular' : ''}`}>
            {t.popular && <div className="popular-badge">Most popular</div>}
            <div className="tier-name">{t.name}</div>
            <div className="price">{t.price}</div>
            <div className="tier-desc">{t.desc}</div>
            <ul>
              {t.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <button
              className={`btn ${t.popular ? 'btn-gold' : 'btn-light'} btn-block`}
              onClick={() => { setTier(t.key); document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth' }) }}
            >
              Get started
            </button>
          </div>
        ))}
      </div>

      {/* Intake form */}
      <div className="pad" id="intake">
        <h2 style={{ marginTop: 16 }}>Tell us what you&apos;re working with</h2>
        <p className="muted">We&apos;ll be in touch to confirm your price and timeline before we begin.</p>

        {submitted ? (
          <div className="notice gold">
            <h4>✅ Request received!</h4>
            A concierge team member will reach out within one business day to discuss your trade and confirm pricing.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>Selected tier</label>
              <select value={tier} onChange={(e) => setTier(e.target.value)}>
                {TIERS.map((t) => <option key={t.key} value={t.key}>{t.name} — {t.price}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="c-name">1. Your name</label>
              <input id="c-name" type="text" placeholder="First and last name" value={form.name} onChange={(e) => set('name', e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="c-email">2. Email</label>
              <input id="c-email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => set('email', e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="c-have">3. What are you offering?</label>
              <textarea id="c-have" placeholder="Describe your experience in detail" value={form.have} onChange={(e) => set('have', e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="c-want">4. What do you want in return?</label>
              <textarea id="c-want" placeholder="Be specific — location, activity, dates if known" value={form.want} onChange={(e) => set('want', e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="c-location">5. Where are you located?</label>
              <input id="c-location" type="text" placeholder="City, State" value={form.location} onChange={(e) => set('location', e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="c-dates">6. What dates work?</label>
              <input id="c-dates" type="text" placeholder="e.g. Oct–Jan weekends" value={form.dates} onChange={(e) => set('dates', e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="c-phone">7. Best phone number</label>
              <input id="c-phone" type="tel" placeholder="(555) 555-5555" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="c-calltime">8. Best time to call</label>
              <select id="c-calltime" value={form.callTime} onChange={(e) => set('callTime', e.target.value)}>
                <option value="">Select...</option>
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
                <option>Anytime</option>
              </select>
            </div>

            <div className="notice gold">
              <h4>✦ No surprises</h4>
              We&apos;ll show your price before we begin. No charge until you approve.
            </div>
            <div className="notice warn">
              <h4>⚠ Reminder</h4>
              Concierge doesn&apos;t replace your legal responsibility. You must verify licenses, tags, permits, seasons, and safety rules with your official state wildlife agency.
            </div>

            <button type="submit" className="btn btn-gold btn-lg btn-block">
              Send to Concierge →
            </button>
          </form>
        )}
      </div>
      <div className="spacer-lg" />
    </>
  )
}
