'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const LogoMark = () => (
  <svg viewBox="0 0 40 40" width={36} height={36} aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="#1c3b2e" />
    <path d="M6 27c4-3 8-3 12-1.4S26 28 34 24v8H6z" fill="#2f6149" />
    <path d="M6 27c4-3 8-3 12-1.4S26 28 34 24" fill="none" stroke="#caa05a" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="24.5" y1="26" x2="24.5" y2="11" stroke="#f7f4ee" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M24.5 11.5h7l-2 2.6 2 2.6h-7z" fill="#caa05a" />
    <circle cx="24.5" cy="10.2" r="1.5" fill="#f7f4ee" />
  </svg>
)

export default function EnterPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/enter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (res.ok) {
        router.push('/home')
      } else {
        setError('Incorrect password. Try again.')
        setLoading(false)
      }
    } catch {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <Link href="/" style={styles.brand}>
          <LogoMark />
          <span style={styles.brandName}>Field &amp; Fairway</span>
        </Link>

        <h1 style={styles.heading}>Preview Access</h1>
        <p style={styles.sub}>Enter the password to explore the app.</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
            style={styles.input}
            autoFocus
            autoComplete="current-password"
          />
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" disabled={loading || !password} style={styles.btn}>
            {loading ? 'Checking…' : 'Enter'}
          </button>
        </form>

        <Link href="/" style={styles.back}>← Back to waitlist</Link>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: 'var(--cream)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px 18px',
  },
  card: {
    background: '#fff',
    borderRadius: 24,
    padding: '40px 32px',
    width: '100%',
    maxWidth: 400,
    boxShadow: '0 10px 40px rgba(28,59,46,.12)',
    textAlign: 'center',
  },
  brand: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    textDecoration: 'none',
    marginBottom: 28,
  },
  brandName: {
    fontFamily: "'Fraunces', Georgia, serif",
    fontSize: 20,
    fontWeight: 600,
    color: 'var(--forest)',
  },
  heading: {
    fontFamily: "'Fraunces', Georgia, serif",
    fontSize: 26,
    fontWeight: 600,
    color: 'var(--forest)',
    margin: '0 0 8px',
  },
  sub: {
    color: 'var(--ink-soft)',
    fontSize: 16,
    margin: '0 0 28px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  input: {
    width: '100%',
    padding: '14px 16px',
    border: '1.5px solid var(--line)',
    borderRadius: 14,
    fontSize: 17,
    fontFamily: 'inherit',
    color: 'var(--ink)',
    background: 'var(--cream)',
    outline: 'none',
    textAlign: 'center',
    letterSpacing: '0.1em',
    boxSizing: 'border-box',
  },
  error: {
    color: 'var(--danger)',
    fontSize: 14,
    margin: 0,
  },
  btn: {
    background: 'var(--forest)',
    color: '#fff',
    border: 'none',
    borderRadius: 999,
    padding: '14px 22px',
    fontSize: 17,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
    opacity: 1,
    transition: 'opacity .15s',
  },
  back: {
    display: 'inline-block',
    marginTop: 24,
    color: 'var(--ink-faint)',
    fontSize: 14,
    textDecoration: 'none',
  },
}
