import Link from 'next/link'

export default function ConciergeCTA() {
  return (
    <Link href="/concierge" className="concierge-cta" style={{ textDecoration: 'none' }}>
      <div className="badge">✦</div>
      <div className="t">
        <b>Field & Fairway Concierge</b>
        <small>Let us find, arrange, and manage your trade for you — from $79.</small>
      </div>
      <span className="arr">→</span>
    </Link>
  )
}
