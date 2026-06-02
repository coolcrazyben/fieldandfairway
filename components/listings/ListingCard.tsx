'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { ListingWithDetails } from '@/lib/types'
import { pexelsUrl, imgFallback, formatPrice, categoryPhoto } from '@/lib/utils'
import Icon from '@/components/ui/Icon'

interface Props {
  listing: ListingWithDetails
}

export default function ListingCard({ listing }: Props) {
  const [saved, setSaved] = useState(false)

  const img = listing.listing_images[0]
  const imgSrc = img
    ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/listing-images/${img.storage_path}`
    : pexelsUrl(categoryPhoto(listing.category))
  const imgFb = img ? '#1c3b2e' : imgFallback(categoryPhoto(listing.category))

  const host = listing.profiles
  const typeLabelMap: Record<string, string> = {
    trade: 'Trade',
    host: 'Host',
    rent: 'Rental',
  }

  return (
    <article className="card">
      <Link href={`/listings/${listing.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="photo" style={{ backgroundColor: imgFb }}>
          <img src={imgSrc} alt={listing.title} loading="lazy" />
          <span className="chip-type">{typeLabelMap[listing.listing_type] ?? listing.listing_type}</span>
          <button
            className="save"
            aria-label={saved ? 'Unsave listing' : 'Save listing'}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSaved((s) => !s) }}
            style={{ color: saved ? 'var(--danger)' : 'var(--ink-soft)' }}
          >
            {saved ? '♥' : '♡'}
          </button>
        </div>
        <div className="body">
          <div className="row1">
            <span className="loc">
              <Icon name="pin" size={13} />
              {listing.location || 'Location TBD'}
            </span>
            <span className="rate">{formatPrice(listing.price_per_day)}</span>
          </div>
          <h3>{listing.title}</h3>
          {(listing.what_you_have || listing.what_you_want) && (
            <div className="trade-line">
              <b>{listing.what_you_have || '—'}</b>
              <span className="swap-ico">⇄</span>
              <span>{listing.what_you_want || 'Open to offers'}</span>
            </div>
          )}
          <div className="foot">
            <span className="deal-tag">
              {listing.listing_type === 'trade' ? 'Trade only' : listing.listing_type === 'rent' ? 'Rental' : 'Host'}
            </span>
            {host && (
              <span className="verified">
                {host.trusted_trader || host.id_verified || host.phone_verified ? (
                  <>
                    <span className="v">✓</span>
                    {host.trusted_trader ? 'Trusted Trader' : host.id_verified ? 'ID verified' : 'Phone verified'}
                  </>
                ) : (
                  <span style={{ color: 'var(--ink-faint)' }}>New host</span>
                )}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  )
}
