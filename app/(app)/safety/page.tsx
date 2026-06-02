import Link from 'next/link'
import { pexelsUrl, imgFallback } from '@/lib/utils'

const TRUST_STEPS = [
  { icon: '📱', title: 'Phone verification', desc: 'All members verify their phone number before messaging. It\'s the first layer of trust.' },
  { icon: '🪪', title: 'ID verification', desc: 'Members who complete identity verification earn an ID-verified badge. We confirm your name matches a government-issued ID.' },
  { icon: '⭐', title: 'Trusted Trader badge', desc: 'Earned after completing 5+ trades with consistently high reviews. This is the highest trust tier — it takes real track record.' },
  { icon: '🔒', title: 'Two-sided reviews', desc: 'After every trade, both sides leave a review. Your reputation follows you — good and bad.' },
]

const SAFETY_CHECKLIST = [
  'Meet in a public place for the initial handshake or handoff when possible.',
  'Share your trip plan and location with someone not on the trip.',
  'Verify all licenses, tags, permits, and legal requirements before you leave.',
  'Confirm that the host has valid landowner permission in writing.',
  'Know the address of the nearest emergency services and hospital.',
  'Use Field & Fairway\'s messaging — never move conversations off-platform.',
]

const TERMS = [
  { title: 'You must be 18 or older', body: 'Accounts are for adults only. Trips may have their own age and supervision rules.' },
  { title: 'List honestly and lawfully', body: 'Only offer experiences you have the legal right to provide, described accurately.' },
  { title: 'No prohibited items or acts', body: 'No selling or transferring firearms, ammunition, tags, licenses, or permits; no illegal hunts, trespass, out-of-season activity, or guaranteed-kill claims.' },
  { title: 'You take part at your own risk', body: 'Outdoor and sports activities carry real risks. Field & Fairway is not a party to your trade and is not liable for trips, conduct, injuries, or losses between members.' },
  { title: 'Follow all laws', body: 'You alone are responsible for licenses, tags, permits, seasons, limits, landowner permission, and safety rules for your trip.' },
]

export default function SafetyPage() {
  return (
    <>
      {/* Hero */}
      <div className="concierge-hero">
        <div className="photo" style={{
          backgroundImage: `url('${pexelsUrl('lodge')}')`,
          backgroundColor: imgFallback('lodge'),
        }} />
        <div className="scrim" />
        <div className="concierge-hero-in">
          <div className="kicker">Trust &amp; Safety</div>
          <h1>How we keep trades safe.</h1>
          <p>Trading with someone new should feel comfortable, not risky. Here&apos;s how Field &amp; Fairway helps both sides trust each other.</p>
        </div>
      </div>

      <div className="pad">
        {/* Trust model */}
        <h2 style={{ marginBottom: 16 }}>Our verification model</h2>
        <div className="steps" style={{ padding: 0, marginBottom: 24 }}>
          {TRUST_STEPS.map((s) => (
            <div key={s.title} className="step">
              <div className="n" style={{ fontSize: 22 }}>{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Meeting up safely */}
        <h2 style={{ marginBottom: 10 }}>Meeting up safely</h2>
        <p className="muted">A little planning goes a long way — especially for trips in remote places.</p>
        <ul className="checklist">
          {SAFETY_CHECKLIST.map((item, i) => (
            <li key={i}>
              <span className="bx">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Legal reminder */}
        <div className="notice safety">
          <h4>⚠ Field &amp; Fairway is a marketplace</h4>
          We verify members and provide tools, but you&apos;re still responsible for confirming all licenses, tags, permits, landowner permission, and state and federal laws with your official state wildlife agency before any trip. We do not issue or verify licenses and we do not provide legal advice.
        </div>

        {/* Terms */}
        <h2 style={{ marginTop: 24, marginBottom: 4 }}>Terms of Use</h2>
        <p className="muted">The short version — please read before you trade.</p>
        <ul className="checklist" style={{ display: 'block' }}>
          {TERMS.map((t) => (
            <li key={t.title} style={{ borderBottom: '1px solid var(--line-soft)', paddingBottom: 12, marginBottom: 12, display: 'flex', gap: 12 }}>
              <span className="bx">✓</span>
              <span>
                <strong>{t.title}</strong>
                <small style={{ display: 'block', color: 'var(--ink-soft)', marginTop: 3 }}>{t.body}</small>
              </span>
            </li>
          ))}
        </ul>

        {/* Privacy */}
        <h2 style={{ marginTop: 24, marginBottom: 4 }}>Privacy</h2>
        <ul className="checklist" style={{ display: 'block' }}>
          <li style={{ borderBottom: '1px solid var(--line-soft)', paddingBottom: 12, marginBottom: 12, display: 'flex', gap: 12 }}>
            <span className="bx">✓</span>
            <span><strong>We don&apos;t sell your data</strong><small style={{ display: 'block', color: 'var(--ink-soft)', marginTop: 3 }}>We do not sell your personal information. We share only what&apos;s needed to run the service.</small></span>
          </li>
          <li style={{ display: 'flex', gap: 12 }}>
            <span className="bx">✓</span>
            <span><strong>Your contact stays private</strong><small style={{ display: 'block', color: 'var(--ink-soft)', marginTop: 3 }}>Phone numbers and exact locations are shared only after both sides agree to a trade.</small></span>
          </li>
        </ul>

        <div className="notice gold" style={{ marginTop: 8 }}>
          <h4>✦ Want extra help?</h4>
          Field &amp; Fairway Concierge can act as a trusted go-between — confirming details, reminding both sides of the rules, and writing up the final trade summary.
        </div>

        <Link href="/concierge" className="btn btn-primary btn-lg btn-block">
          Learn about Concierge
        </Link>
        <div className="spacer-lg" />
      </div>
    </>
  )
}
