import type { ListingWithDetails } from '@/lib/types'
import ListingCard from './ListingCard'

interface Props {
  listings: ListingWithDetails[]
}

export default function ListingGrid({ listings }: Props) {
  if (!listings.length) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--ink-soft)' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🌲</div>
        <h3>No listings found</h3>
        <p>Try a different search or category.</p>
      </div>
    )
  }

  return (
    <div className="grid">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  )
}
