import Link from 'next/link'
import { DEMO_LISTINGS } from '@/lib/demo-data'
import type { ListingWithDetails } from '@/lib/types'
import ListingGrid from '@/components/listings/ListingGrid'
import { CATEGORIES } from '@/lib/utils'
import Icon from '@/components/ui/Icon'

interface Props {
  searchParams: Promise<{ q?: string; category?: string }>
}

async function getListings(q: string, category: string): Promise<ListingWithDetails[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key || url.includes('your-project')) {
    let results = DEMO_LISTINGS
    if (category) results = results.filter((l) => l.category === category)
    if (q) results = results.filter((l) =>
      l.title.toLowerCase().includes(q.toLowerCase()) ||
      (l.location || '').toLowerCase().includes(q.toLowerCase()) ||
      (l.what_you_have || '').toLowerCase().includes(q.toLowerCase()) ||
      (l.what_you_want || '').toLowerCase().includes(q.toLowerCase())
    )
    return results
  }

  try {
    const { createClient } = await import('@/lib/supabase/server')
    const supabase = await createClient()
    let query = supabase
      .from('listings')
      .select('*, profiles(*), listing_images(*)')
      .eq('status', 'active')

    if (category) query = query.eq('category', category)
    if (q) query = query.ilike('title', `%${q}%`)

    const { data } = await query.order('created_at', { ascending: false }).limit(50)
    return (data as ListingWithDetails[]) ?? []
  } catch {
    return DEMO_LISTINGS
  }
}

export default async function BrowsePage({ searchParams }: Props) {
  const params = await searchParams
  const q = params.q || ''
  const category = params.category || ''
  const listings = await getListings(q, category)

  return (
    <>
      <div className="pad" style={{ paddingBottom: 8 }}>
        <h1 style={{ marginBottom: 6 }}>Browse Trades</h1>
        <p className="muted" style={{ marginBottom: 16 }}>Find golf rounds, hunts, fishing charters, and more.</p>

        {/* Search box */}
        <form method="GET" action="/browse">
          <div className="searchbar" style={{ marginBottom: 16 }}>
            <Icon name="search" size={20} />
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="Search by location, activity..."
              aria-label="Search listings"
            />
            {category && <input type="hidden" name="category" value={category} />}
            <button type="submit" className="go" aria-label="Search">
              <Icon name="arrow_right" size={19} />
            </button>
          </div>
        </form>

        {/* Category filter chips */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
          <Link
            href={q ? `/browse?q=${encodeURIComponent(q)}` : '/browse'}
            className={`chip${!category ? ' active' : ''}`}
          >
            All
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.key}
              href={`/browse?category=${cat.key}${q ? `&q=${encodeURIComponent(q)}` : ''}`}
              className={`chip${category === cat.key ? ' active' : ''}`}
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      <div style={{ padding: '4px 18px', color: 'var(--ink-soft)', fontSize: 14 }}>
        {listings.length} listing{listings.length !== 1 ? 's' : ''}
        {q && ` matching "${q}"`}
        {category && ` in ${CATEGORIES.find((c) => c.key === category)?.label || category}`}
      </div>

      <ListingGrid listings={listings} />
      <div className="spacer-lg" />
    </>
  )
}
