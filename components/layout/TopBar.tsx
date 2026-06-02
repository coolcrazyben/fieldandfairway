'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Icon from '@/components/ui/Icon'

const LogoMark = () => (
  <svg className="mark" viewBox="0 0 40 40" width={34} height={34} aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="#1c3b2e" />
    <path d="M6 27c4-3 8-3 12-1.4S26 28 34 24v8H6z" fill="#2f6149" />
    <path d="M6 27c4-3 8-3 12-1.4S26 28 34 24" fill="none" stroke="#caa05a" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="24.5" y1="26" x2="24.5" y2="11" stroke="#f7f4ee" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M24.5 11.5h7l-2 2.6 2 2.6h-7z" fill="#caa05a" />
    <circle cx="24.5" cy="10.2" r="1.5" fill="#f7f4ee" />
  </svg>
)

const NAV_LINKS = [
  { href: '/browse', label: 'Browse' },
  { href: '/listings/new', label: 'Post a Trade' },
  { href: '/messages', label: 'Messages' },
  { href: '/concierge', label: 'Concierge' },
  { href: '/safety', label: 'Safety' },
]

export default function TopBar() {
  const pathname = usePathname()
  const isHome = pathname === '/home'

  return (
    <header className="topbar">
      <div className="topbar-in">
        {!isHome && (
          <button
            className="topbar-back"
            onClick={() => window.history.back()}
            aria-label="Go back"
          >
            <Icon name="arrow_right" size={16} className="rotate-180" />
            Back
          </button>
        )}

        <Link href="/home" className="brand">
          <LogoMark />
          Field &amp; Fairway
        </Link>

        <span className="spacer" />

        <nav className="desk-nav" aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                background: 'none',
                border: 'none',
                color: pathname === l.href ? 'var(--forest)' : 'var(--ink-soft)',
                fontSize: 15,
                fontWeight: 600,
                padding: '10px 14px',
                borderRadius: 999,
                cursor: 'pointer',
                backgroundColor: pathname === l.href ? 'var(--moss)' : undefined,
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link href="/safety" className="icon-btn" aria-label="Safety Center">
          <Icon name="shield" size={20} />
        </Link>
        <Link href="/profile" className="icon-btn" aria-label="Profile">
          <Icon name="user" size={20} />
        </Link>
      </div>
    </header>
  )
}
