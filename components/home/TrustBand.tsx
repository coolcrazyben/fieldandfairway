import Link from 'next/link'
import { pexelsUrl, imgFallback } from '@/lib/utils'

export default function TrustBand() {
  return (
    <div>
      <div
        className="band"
        style={{ minHeight: 260 }}
      >
        <div
          className="photo"
          style={{
            backgroundImage: `url('${pexelsUrl('lodge')}')`,
            backgroundColor: imgFallback('lodge'),
          }}
        />
        <div className="scrim" />
        <div className="band-in">
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#caa05a', marginBottom: 10 }}>
            Built on trust
          </div>
          <h2>Real people, real trades, real experiences.</h2>
          <p>
            Every member goes through phone verification. Most also complete ID checks and earn Trusted Trader status through a track record of great trades.
          </p>
          <Link
            href="/safety"
            className="btn btn-white"
            style={{ width: 'auto', marginTop: 20, display: 'inline-flex' }}
          >
            How we keep trades safe →
          </Link>
        </div>
      </div>

      <div className="stats" style={{ marginTop: 28 }}>
        <div className="stat">
          <div className="num">2,400+</div>
          <div className="lab">Verified members</div>
        </div>
        <div className="stat">
          <div className="num">$0</div>
          <div className="lab">To browse & post</div>
        </div>
        <div className="stat">
          <div className="num">12+</div>
          <div className="lab">Trade categories</div>
        </div>
      </div>
    </div>
  )
}
