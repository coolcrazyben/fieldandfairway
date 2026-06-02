'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const INTERESTS = ['Golf', 'Hunting', 'Fishing', 'Sports Tickets', 'Tailgates', 'Private Land', 'Camping & Lodges']

function SignupForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const next = searchParams.get('next') || '/'

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [location, setLocation] = useState('')
  const [interests, setInterests] = useState<Set<string>>(new Set())
  const [ageConfirmed, setAgeConfirmed] = useState(false)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [riskAccepted, setRiskAccepted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const toggleInterest = (i: string) => {
    setInterests((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    if (!ageConfirmed || !termsAccepted || !riskAccepted) {
      setError('Please confirm all required checkboxes before continuing.')
      return
    }
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName, location, interests: Array.from(interests) } },
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push(next)
      router.refresh()
    }
  }

  return (
    <div className="pad">
      <h1>Create your account</h1>
      <p className="muted">This helps keep trades safe. It only takes a minute.</p>
      {error && <div className="notice safety">{error}</div>}
      <form onSubmit={handleSignup}>
        <div className="field"><label htmlFor="name">Name</label><input id="name" type="text" placeholder="First and last name" value={fullName} onChange={(e) => setFullName(e.target.value)} required /></div>
        <div className="field"><label htmlFor="email">Email</label><input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" placeholder="Choose a password (8+ characters)" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required /></div>
        <div className="field"><label htmlFor="location">Location</label><input id="location" type="text" placeholder="City, State" value={location} onChange={(e) => setLocation(e.target.value)} /></div>
        <div className="field">
          <label>What are you into? <span className="hint">(Tap all that apply)</span></label>
          <div className="chips">{INTERESTS.map((i) => <button key={i} type="button" className={`chip${interests.has(i) ? ' active' : ''}`} onClick={() => toggleInterest(i)}>{i}</button>)}</div>
        </div>
        <div className="notice safety">Field &amp; Fairway is a marketplace. We don&apos;t issue licenses or give legal advice. You&apos;re responsible for following all applicable laws for your trip.</div>
        <div style={{ fontSize: 17, margin: '20px 0 10px', fontWeight: 600 }}>One last step</div>
        <div className="check-row"><input type="checkbox" id="age" checked={ageConfirmed} onChange={(e) => setAgeConfirmed(e.target.checked)} required /><label htmlFor="age">I confirm I am <b>18 years of age or older</b>.</label></div>
        <div className="check-row"><input type="checkbox" id="terms" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} required /><label htmlFor="terms">I agree to the <Link href="/safety">Terms of Use</Link>, Privacy Policy, and Community Standards.</label></div>
        <div className="check-row"><input type="checkbox" id="risk" checked={riskAccepted} onChange={(e) => setRiskAccepted(e.target.checked)} required /><label htmlFor="risk">I understand outdoor activities carry real risks. <b>I take part at my own risk</b> and am responsible for confirming all licenses, tags, permits, and safety laws.</label></div>
        <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ marginTop: 20 }} disabled={loading}>{loading ? 'Creating account…' : 'Create my free account'}</button>
      </form>
      <Link href={`/login${next !== '/' ? `?next=${encodeURIComponent(next)}` : ''}`} className="btn btn-ghost btn-block">I already have an account</Link>
      <div className="spacer-lg" />
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="pad"><p className="muted">Loading…</p></div>}>
      <SignupForm />
    </Suspense>
  )
}
