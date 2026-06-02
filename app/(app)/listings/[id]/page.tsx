import { notFound } from 'next/navigation'
import Link from 'next/link'
import { DEMO_LISTINGS } from '@/lib/demo-data'
import type { ListingWithDetails, Review } from '@/lib/types'
import { pexelsUrl, imgFallback, categoryPhoto, formatPrice } from '@/lib/utils'
import Icon from '@/components/ui/Icon'

interface Props {
  params: Promise<{ id: string }>
}

async function getListing(id: string): Promise<ListingWithDetails | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key || url.includes('your-project')) {
    return DEMO_LISTINGS.find((l) => l.id === id) ?? null
  }

  try {
    const { createClient } = await import('@/lib/supabase/server')
    const supabase = await createClient()
    const { data } = await supabase
      .from('listings')
      .select('*, profiles(*), listing_images(*)')
      .eq('id', id)
      .single()
    return data as ListingWithDetails | null
  } catch {
    return DEMO_LISTINGS.find((l) => l.id === id) ?? null
  }
}

async function getReviews(userId: string): Promise<Review[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!url || url.includes('your-project')) return []
  try {
    const { createClient } = await import('@/lib/supabase/server')
    const supabase = await createClient()
    const { data } = await supabase
      .from('reviews')
      .select('*, profiles!reviewer_id(*)')
      .eq('reviewed_user_id', userId)
      .order('created_at', { ascending: false })
      .limit(5)
    return (data as Review[]) ?? []
  } catch {
    return []
  }
}

export default async function ListingDetailPage({ params }: Props) {
  const { id } = await params
  const listing = await getListing(id)
  if (!listing) notFound()

  const reviews = await getReviews(listing.user_id)
  const host = listing.profiles

  const img = listing.listing_images[0]
  const heroSrc = img
    ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/listing-images/${img.storage_path}`
    : pexelsUrl(categoryPhoto(listing.category))
  const heroFb = imgFallback(categoryPhoto(listing.category))

  const typeLabel: Record<string, string> = {
    trade: 'Trade', host: 'Host', rent: 'Rental',
  }

  const safetyItems = [
    'Verify all required licenses, tags, and permits with your state wildlife agency before the trip.',
    'Confirm season dates, bag limits, and legal methods with the relevant authority.',
    'Ensure landowner permission is in writing and on hand.',
    'Share your trip plan and location with someone not on the trip.',
    'Know the nearest emergency services and hospital.',
    'All hunters must carry their valid license and tags on their person during activity.',
  ]

  return (
    <>
      {/* Hero image */}
      <div style={{ position: 'relative', aspectRatio: '16/9', maxHeight: 480, overflow: 'hidden', backgroundColor: heroFb }}>
        <img src={heroSrc} alt={listing.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        {listing.listing_images.length > 1 && (
          <div style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(0,0,0,.6)', color: '#fff', padding: '5px 12px', borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
            1 / {listing.listing_images.length}
          </div>
        )}
        <span className="chip-type" style={{ position: 'absolute', top: 12, left: 12 }}>
          {typeLabel[listing.listing_type] ?? listing.listing_type}
        </span>
      </div>

      {/* Additional images */}
      {listing.listing_images.length > 1 && (
        <div style={{ display: 'flex', gap: 8, padding: '8px 18px', overflowX: 'auto' }}>
          {listing.listing_images.slice(1).map((img) => (
            <div key={img.id} style={{ flex: '0 0 80px', height: 60, borderRadius: 10, overflow: 'hidden', backgroundColor: heroFb }}>
              <img
                src={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/listing-images/${img.storage_path}`}
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="pad">
        {/* Location + category */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '.1em' }}>
            {listing.category}
          </span>
          <span style={{ color: 'var(--ink-faint)' }}>·</span>
          <span className="loc" style={{ fontSize: 13 }}>
            <Icon name="pin" size={12} />
            {listing.location || 'Location TBD'}
          </span>
        </div>

        <h1 style={{ fontSize: 26, marginBottom: 10 }}>{listing.title}</h1>

        {/* Trade line */}
        {(listing.what_you_have || listing.what_you_want) && (
          <div style={{ background: 'var(--moss)', borderRadius: 'var(--r-sm)', padding: '14px 18px', marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--forest-600)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 8 }}>Trade offer</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--ink-soft)', marginBottom: 2 }}>Offering</div>
                <div style={{ fontWeight: 700, color: 'var(--forest)', fontSize: 16 }}>{listing.what_you_have || '—'}</div>
              </div>
              <div style={{ fontSize: 24, color: 'var(--gold)', fontWeight: 800 }}>⇄</div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--ink-soft)', marginBottom: 2 }}>Seeking</div>
                <div style={{ fontWeight: 700, color: 'var(--forest)', fontSize: 16 }}>{listing.what_you_want || 'Open to offers'}</div>
              </div>
            </div>
            {listing.price_per_day && (
              <div style={{ marginTop: 10, fontSize: 14, color: 'var(--ink-soft)' }}>
                Cash option: <strong>{formatPrice(listing.price_per_day)}</strong>
              </div>
            )}
          </div>
        )}

        {/* Description */}
        {listing.description && (
          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: 20, marginBottom: 8 }}>About this trade</h2>
            <p className="muted">{listing.description}</p>
          </div>
        )}

        {/* Host card */}
        {host && (
          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: 20, marginBottom: 12 }}>Your host</h2>
            <div className="host-card">
              <div style={{
                width: 60, height: 60, borderRadius: 999,
                background: 'var(--forest)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, fontFamily: 'Fraunces, serif', fontWeight: 600,
                flexShrink: 0,
              }}>
                {(host.full_name || 'U')[0]}
              </div>
              <div className="host-info">
                <h4>{host.full_name || 'Anonymous Host'}</h4>
                <div className="host-meta">
                  {host.completed_trades} trades · Responds {host.response_time || 'within a day'}
                </div>
                <div className="badge-row">
                  {host.phone_verified && <span className="badge verified-b"><Icon name="check" size={11} /> Phone verified</span>}
                  {host.id_verified && <span className="badge verified-b"><Icon name="shield" size={11} /> ID verified</span>}
                  {host.trusted_trader && <span className="badge trusted"><Icon name="star" size={11} /> Trusted Trader</span>}
                  {!host.phone_verified && !host.id_verified && <span className="badge new-member"><Icon name="user" size={11} /> New host</span>}
                </div>
              </div>
            </div>
            {host.bio && <p className="muted" style={{ marginTop: 12, fontSize: 15 }}>{host.bio}</p>}
          </div>
        )}

        {/* Safety checklist */}
        <div style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, marginBottom: 10 }}>Before you go — safety checklist</h2>
          <div className="notice safety" style={{ marginBottom: 12 }}>
            <h4><Icon name="shield" size={14} /> Field &amp; Fairway reminder</h4>
            We&apos;re a marketplace. We don&apos;t issue or verify licenses. You must confirm all licenses, tags, permits, seasons, and laws with your official state wildlife agency before any trip.
          </div>
          <ul className="checklist">
            {safetyItems.map((item, i) => (
              <li key={i}>
                <span className="bx">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reviews */}
        {reviews.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: 20, marginBottom: 12 }}>Reviews</h2>
            {reviews.map((r) => (
              <div key={r.id} style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 'var(--r-sm)', padding: '16px 18px', marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <strong style={{ fontSize: 15 }}>{r.profiles?.full_name || 'Member'}</strong>
                  <span className="stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                </div>
                {r.body && <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-soft)' }}>{r.body}</p>}
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div style={{ position: 'sticky', bottom: 92, background: 'var(--cream)', paddingTop: 12, paddingBottom: 12, marginTop: 16 }}>
          <Link href={`/messages?listing=${listing.id}`} className="btn btn-primary btn-lg btn-block">
            Request This Trade
          </Link>
          <Link href="/safety" className="btn btn-light btn-block" style={{ fontSize: 15 }}>
            <Icon name="shield" size={16} /> Safety Center
          </Link>
        </div>
      </div>
    </>
  )
}
