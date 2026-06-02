'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { CATEGORIES } from '@/lib/utils'
import Icon from '@/components/ui/Icon'

const STEPS = ['What you have', 'What you want', 'Location', 'Pricing', 'Photos', 'Legal', 'Review & Publish']

const ATTEST = [
  'I have the legal right to offer this experience.',
  'No firearms, ammunition, tags, licenses, or permits are being sold or transferred.',
  'No guaranteed-kill or guaranteed-harvest claims are made.',
  'I have obtained all required landowner permission.',
  'Guests are responsible for their own valid licenses, tags, and permits.',
  'I am 18 years of age or older.',
]

export default function NewListingPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const [attestations, setAttestations] = useState<boolean[]>(ATTEST.map(() => false))

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '' as string,
    listing_type: 'trade' as 'trade' | 'host' | 'rent',
    what_you_have: '',
    what_you_want: '',
    location: '',
    price_per_day: '',
  })

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const allAttested = attestations.every(Boolean)

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files?.length) return
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    for (const file of Array.from(files)) {
      const path = `${user.id}/${Date.now()}-${file.name}`
      const { data, error } = await supabase.storage.from('listing-images').upload(path, file)
      if (!error && data) {
        setUploadedImages((prev) => [...prev, data.path])
      }
    }
  }

  async function handlePublish() {
    if (!form.title || !form.category) {
      setError('Please fill in the required fields.')
      return
    }
    if (!allAttested) {
      setError('Please confirm all legal attestations.')
      return
    }
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login?next=/listings/new'); return }

    const { data: listing, error: listingError } = await (supabase as any).from('listings').insert({
      user_id: user.id,
      title: form.title,
      description: form.description || null,
      category: form.category,
      listing_type: form.listing_type,
      location: form.location || null,
      what_you_have: form.what_you_have || null,
      what_you_want: form.what_you_want || null,
      price_per_day: form.price_per_day ? parseFloat(form.price_per_day) : null,
      status: 'active',
    }).select().single()

    if (listingError || !listing) {
      setError((listingError as any)?.message || 'Failed to create listing.')
      setLoading(false)
      return
    }

    if (uploadedImages.length > 0) {
      await (supabase as any).from('listing_images').insert(
        uploadedImages.map((path: string, i: number) => ({ listing_id: (listing as any).id, storage_path: path, sort_order: i }))
      )
    }

    router.push(`/listings/${(listing as any).id}`)
  }

  const canGoNext = () => {
    if (step === 0) return form.title.length > 3 && form.category && form.what_you_have
    if (step === 5) return allAttested
    return true
  }

  return (
    <div className="pad">
      {/* Step indicator */}
      <div style={{ marginBottom: 24 }}>
        <div className="eyebrow">Step {step + 1} of {STEPS.length}</div>
        <h1 style={{ fontSize: 24 }}>{STEPS[step]}</h1>
        <div style={{ display: 'flex', gap: 4, marginTop: 10 }}>
          {STEPS.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 4, borderRadius: 999,
              background: i <= step ? 'var(--forest)' : 'var(--line)',
              transition: 'background .3s',
            }} />
          ))}
        </div>
      </div>

      {error && <div className="notice safety">{error}</div>}

      {/* Step 0: What you have */}
      {step === 0 && (
        <>
          <div className="field">
            <label htmlFor="title">Listing title *</label>
            <input id="title" type="text" placeholder="e.g. Weekend golf for two at a private club" value={form.title} onChange={(e) => set('title', e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="category">Category *</label>
            <select id="category" value={form.category} onChange={(e) => set('category', e.target.value)} required>
              <option value="">Select a category...</option>
              {CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="listing_type">Type *</label>
            <select id="listing_type" value={form.listing_type} onChange={(e) => set('listing_type', e.target.value as any)}>
              <option value="trade">Trade only</option>
              <option value="host">Host / invite</option>
              <option value="rent">Rental (cash)</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="what_you_have">Describe what you&apos;re offering *</label>
            <textarea id="what_you_have" placeholder="e.g. Two rounds at my private club, cart & lunch included" value={form.what_you_have} onChange={(e) => set('what_you_have', e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="description">Full description</label>
            <textarea id="description" placeholder="Tell guests more about the experience, what's included, and what to expect." value={form.description} onChange={(e) => set('description', e.target.value)} style={{ minHeight: 120 }} />
          </div>
        </>
      )}

      {/* Step 1: What you want */}
      {step === 1 && (
        <div className="field">
          <label htmlFor="what_you_want">What are you looking to trade for?</label>
          <textarea
            id="what_you_want"
            placeholder="e.g. Guided duck hunt, fishing charter, or NFL tickets"
            value={form.what_you_want}
            onChange={(e) => set('what_you_want', e.target.value)}
            style={{ minHeight: 120 }}
          />
          <span className="hint">Be specific — it helps the right people find you.</span>
        </div>
      )}

      {/* Step 2: Location */}
      {step === 2 && (
        <div className="field">
          <label htmlFor="location">Your location</label>
          <input id="location" type="text" placeholder="City, State" value={form.location} onChange={(e) => set('location', e.target.value)} />
          <span className="hint" style={{ marginTop: 6, display: 'block' }}>Your exact address is never shown publicly.</span>
        </div>
      )}

      {/* Step 3: Pricing */}
      {step === 3 && (
        <>
          <p className="muted">Optional — only needed if you&apos;re open to a cash option alongside trading.</p>
          <div className="field">
            <label htmlFor="price">Cash option per day (optional)</label>
            <input id="price" type="number" placeholder="e.g. 150" value={form.price_per_day} onChange={(e) => set('price_per_day', e.target.value)} min="0" step="1" />
            <span className="hint">Leave blank for trade-only listings.</span>
          </div>
        </>
      )}

      {/* Step 4: Photos */}
      {step === 4 && (
        <>
          <p className="muted">Listings with photos get significantly more interest. Add up to 5 images.</p>
          <div className="field">
            <label htmlFor="photos">Upload photos</label>
            <input id="photos" type="file" accept="image/*" multiple onChange={handleImageUpload} />
          </div>
          {uploadedImages.length > 0 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
              {uploadedImages.map((path, i) => (
                <div key={i} style={{ width: 80, height: 60, borderRadius: 10, overflow: 'hidden', background: 'var(--forest-600)', fontSize: 11, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  ✓ Photo {i + 1}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Step 5: Legal */}
      {step === 5 && (
        <>
          <div className="notice safety">
            <h4><Icon name="shield" size={14} /> Before you publish</h4>
            Field &amp; Fairway is a marketplace. You must follow all applicable state and federal laws. Please confirm each item below.
          </div>
          {ATTEST.map((item, i) => (
            <div key={i} className="check-row">
              <input type="checkbox" id={`att-${i}`} checked={attestations[i]} onChange={(e) => {
                const next = [...attestations]
                next[i] = e.target.checked
                setAttestations(next)
              }} />
              <label htmlFor={`att-${i}`}>{item}</label>
            </div>
          ))}
        </>
      )}

      {/* Step 6: Review */}
      {step === 6 && (
        <>
          <div style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 'var(--r-sm)', padding: '20px 18px', marginBottom: 20 }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Your listing summary</div>
            <h3 style={{ marginBottom: 4 }}>{form.title}</h3>
            <p className="muted" style={{ fontSize: 14 }}>{form.category} · {form.location || 'No location set'}</p>
            {form.what_you_have && <p style={{ fontSize: 15 }}><strong>Offering:</strong> {form.what_you_have}</p>}
            {form.what_you_want && <p style={{ fontSize: 15 }}><strong>Seeking:</strong> {form.what_you_want}</p>}
            {form.price_per_day && <p style={{ fontSize: 15 }}><strong>Cash option:</strong> ${form.price_per_day}/day</p>}
            {uploadedImages.length > 0 && <p style={{ fontSize: 14, color: 'var(--ink-soft)' }}>{uploadedImages.length} photo{uploadedImages.length !== 1 ? 's' : ''} uploaded</p>}
          </div>
          <div className="notice gold">
            <h4>✅ Ready to go live</h4>
            Your listing will be visible to all Field &amp; Fairway members immediately. You can edit or deactivate it at any time from your profile.
          </div>
        </>
      )}

      {/* Navigation */}
      <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
        {step > 0 && (
          <button className="btn btn-light" style={{ flex: 1 }} onClick={() => setStep((s) => s - 1)}>
            ← Back
          </button>
        )}
        {step < STEPS.length - 1 ? (
          <button
            className="btn btn-primary"
            style={{ flex: 2 }}
            onClick={() => setStep((s) => s + 1)}
            disabled={!canGoNext()}
          >
            Continue →
          </button>
        ) : (
          <button
            className="btn btn-gold btn-lg"
            style={{ flex: 2 }}
            onClick={handlePublish}
            disabled={loading || !allAttested}
          >
            {loading ? 'Publishing…' : 'Publish listing'}
          </button>
        )}
      </div>
      <div className="spacer-lg" />
    </div>
  )
}
