import Link from 'next/link'
import WaitlistForm from '@/components/home/WaitlistForm'

const LogoMark = () => (
  <svg viewBox="0 0 40 40" width={42} height={42} aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="#1c3b2e" />
    <path d="M6 27c4-3 8-3 12-1.4S26 28 34 24v8H6z" fill="#2f6149" />
    <path d="M6 27c4-3 8-3 12-1.4S26 28 34 24" fill="none" stroke="#caa05a" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="24.5" y1="26" x2="24.5" y2="11" stroke="#f7f4ee" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M24.5 11.5h7l-2 2.6 2 2.6h-7z" fill="#caa05a" />
    <circle cx="24.5" cy="10.2" r="1.5" fill="#f7f4ee" />
  </svg>
)

const CATEGORIES = [
  { icon: '🦌', label: 'Hunting Trips' },
  { icon: '🎣', label: 'Fishing Access' },
  { icon: '⛳', label: 'Golf Rounds' },
  { icon: '🏈', label: 'Game-Day Tickets' },
  { icon: '🏕️', label: 'Ranch Stays' },
  { icon: '🦆', label: 'Waterfowl Blinds' },
]

export default function WaitlistPage() {
  return (
    <div style={s.page}>
      {/* Header */}
      <header style={s.header}>
        <div style={s.logo}>
          <LogoMark />
          <span style={s.logoName}>Field &amp; Fairway</span>
        </div>
      </header>

      {/* Hero */}
      <section style={s.hero}>
        <div style={s.eyebrow}>Coming Soon</div>
        <h1 style={s.headline}>
          Trade the experiences<br />you have for the ones<br />you want.
        </h1>
        <p style={s.tagline}>
          Field &amp; Fairway is a members&rsquo; marketplace where outdoorsmen and women trade
          what they have access to — a deer lease, a golf membership, prime duck water —
          for experiences they&rsquo;ve always wanted. No cash, just value for value.
        </p>
      </section>

      {/* Categories */}
      <section style={s.catSection}>
        <p style={s.catLabel}>Trade across</p>
        <div style={s.catGrid}>
          {CATEGORIES.map(c => (
            <div key={c.label} style={s.cat}>
              <span style={s.catIcon}>{c.icon}</span>
              <span style={s.catName}>{c.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={s.howSection}>
        <h2 style={s.sectionTitle}>How it works</h2>
        <div style={s.steps}>
          <div style={s.step}>
            <div style={s.stepNum}>1</div>
            <h3 style={s.stepHead}>List what you have</h3>
            <p style={s.stepBody}>
              Post your deer lease, golf round, fishing property, or any outdoor access you can share.
            </p>
          </div>
          <div style={s.step}>
            <div style={s.stepNum}>2</div>
            <h3 style={s.stepHead}>Browse &amp; propose trades</h3>
            <p style={s.stepBody}>
              Find an experience you want and send a trade offer. Our concierge can help match you if you need it.
            </p>
          </div>
          <div style={s.step}>
            <div style={s.stepNum}>3</div>
            <h3 style={s.stepHead}>Go have the experience</h3>
            <p style={s.stepBody}>
              Confirm the details, get verified, and head out. Both sides win — no money changes hands.
            </p>
          </div>
        </div>
      </section>

      {/* Waitlist form */}
      <section style={s.formSection}>
        <h2 style={s.formTitle}>Get early access</h2>
        <p style={s.formSub}>
          We&rsquo;re opening the platform to founding members first. Drop your info below and we&rsquo;ll reach out when your spot is ready.
        </p>

        <WaitlistForm />

      </section>

      {/* Footer */}
      <footer style={s.footer}>
        <p style={s.footerText}>
          &copy; {new Date().getFullYear()} Field &amp; Fairway. All rights reserved.
        </p>
        <Link href="/enter" style={s.previewLink}>Preview app →</Link>
      </footer>
    </div>
  )
}

const FOREST = '#1c3b2e'
const FOREST_6 = '#2f6149'
const GOLD = '#b8863b'
const GOLD_S = '#caa05a'
const CREAM = '#f7f4ee'
const MOSS = '#e7efe7'
const INK = '#202723'
const INK_S = '#5d6b62'
const INK_F = '#8a968d'
const LINE = '#e8e2d6'

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: CREAM,
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    color: INK,
  },

  // Header
  header: {
    padding: '20px 24px',
    display: 'flex',
    alignItems: 'center',
    borderBottom: `1px solid ${LINE}`,
    background: '#fff',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  logoName: {
    fontFamily: "'Fraunces', Georgia, serif",
    fontSize: 22,
    fontWeight: 600,
    color: FOREST,
    letterSpacing: '-0.01em',
  },

  // Hero
  hero: {
    padding: '64px 24px 48px',
    maxWidth: 680,
    margin: '0 auto',
    textAlign: 'center',
  },
  eyebrow: {
    display: 'inline-block',
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: '0.14em',
    textTransform: 'uppercase' as const,
    color: GOLD,
    background: '#f3ead9',
    padding: '5px 14px',
    borderRadius: 999,
    marginBottom: 24,
  },
  headline: {
    fontFamily: "'Fraunces', Georgia, serif",
    fontSize: 'clamp(34px, 6vw, 56px)',
    fontWeight: 700,
    color: FOREST,
    lineHeight: 1.08,
    letterSpacing: '-0.02em',
    margin: '0 0 24px',
  },
  tagline: {
    fontSize: 18,
    lineHeight: 1.65,
    color: INK_S,
    maxWidth: 540,
    margin: '0 auto',
  },

  // Categories
  catSection: {
    padding: '0 24px 48px',
    maxWidth: 760,
    margin: '0 auto',
    textAlign: 'center',
  },
  catLabel: {
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    color: INK_F,
    marginBottom: 20,
  },
  catGrid: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: 12,
    justifyContent: 'center',
  },
  cat: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: '#fff',
    border: `1.5px solid ${LINE}`,
    borderRadius: 999,
    padding: '10px 18px',
    fontSize: 15,
    fontWeight: 600,
    color: FOREST,
    boxShadow: '0 2px 8px rgba(28,59,46,.06)',
  },
  catIcon: { fontSize: 18 },
  catName: {},

  // How it works
  howSection: {
    padding: '0 24px 64px',
    maxWidth: 900,
    margin: '0 auto',
  },
  sectionTitle: {
    fontFamily: "'Fraunces', Georgia, serif",
    fontSize: 30,
    fontWeight: 600,
    color: FOREST,
    textAlign: 'center' as const,
    margin: '0 0 32px',
  },
  steps: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: 20,
  },
  step: {
    background: '#fff',
    border: `1px solid ${LINE}`,
    borderRadius: 20,
    padding: '28px 24px',
    boxShadow: '0 2px 10px rgba(28,59,46,.06)',
  },
  stepNum: {
    width: 44,
    height: 44,
    borderRadius: 14,
    background: FOREST,
    color: '#fff',
    fontFamily: "'Fraunces', Georgia, serif",
    fontSize: 20,
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  stepHead: {
    fontFamily: "'Fraunces', Georgia, serif",
    fontSize: 19,
    fontWeight: 600,
    color: FOREST,
    margin: '0 0 8px',
  },
  stepBody: {
    fontSize: 15,
    lineHeight: 1.6,
    color: INK_S,
    margin: 0,
  },

  // Form section
  formSection: {
    background: FOREST,
    padding: '64px 24px',
    textAlign: 'center' as const,
  },
  formTitle: {
    fontFamily: "'Fraunces', Georgia, serif",
    fontSize: 32,
    fontWeight: 600,
    color: '#fff',
    margin: '0 0 12px',
  },
  formSub: {
    fontSize: 17,
    lineHeight: 1.6,
    color: '#cfe0d3',
    maxWidth: 500,
    margin: '0 auto 36px',
  },
  // Footer
  footer: {
    padding: '28px 24px',
    borderTop: `1px solid ${LINE}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap' as const,
    gap: 12,
    background: '#fff',
  },
  footerText: {
    fontSize: 13,
    color: INK_F,
    margin: 0,
  },
  previewLink: {
    fontSize: 13,
    color: INK_F,
    textDecoration: 'none',
    fontWeight: 600,
  },
}
