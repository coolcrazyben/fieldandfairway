import Link from 'next/link'
import { pexelsUrl, imgFallback } from '@/lib/utils'

export default function Hero() {
  const heroImg = pexelsUrl('hero', 2400)
  const heroFb = imgFallback('hero')

  return (
    <section
      className="hero"
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: 520,
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <div
        className="photo"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: heroFb,
          backgroundImage: `url('${heroImg}')`,
          animation: 'heroZoom 20s ease-out forwards',
        }}
      />
      <div
        className="scrim"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg,rgba(18,34,26,.26) 0%,rgba(18,34,26,.16) 30%,rgba(18,34,26,.60) 70%,rgba(13,26,19,.93) 100%)',
        }}
      />
      <div className="hero-in" style={{ position: 'relative', zIndex: 2, padding: '34px 22px 30px', color: '#fff', width: '100%' }}>
        <h1 style={{
          color: '#fff',
          fontSize: 'clamp(34px, 6vw, 64px)',
          fontWeight: 700,
          lineHeight: 1.02,
          letterSpacing: '-.025em',
          marginBottom: 12,
          textShadow: '0 2px 26px rgba(0,0,0,.38)',
          maxWidth: 780,
        }}>
          Trade the experiences you have for the ones you want.
        </h1>
        <p style={{ color: '#eef3ee', fontSize: 18, marginBottom: 22, maxWidth: 560, textShadow: '0 1px 12px rgba(0,0,0,.3)' }}>
          Golf rounds, hunting trips, fishing charters, and game-day tickets — traded safely with verified outdoor members.
        </p>
        <div className="hero-cta" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link href="/browse" className="btn btn-white" style={{ flex: '1 1 150px', minWidth: 150 }}>
            Browse Trades
          </Link>
          <Link href="/listings/new" className="btn btn-gold" style={{ flex: '1 1 150px', minWidth: 150 }}>
            Post a Trade
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes heroZoom {
          from { transform: scale(1.12); }
          to { transform: scale(1); }
        }
      `}</style>
    </section>
  )
}
