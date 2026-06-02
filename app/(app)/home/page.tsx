import Hero from '@/components/home/Hero'
import SearchBar from '@/components/home/SearchBar'
import CategoryRow from '@/components/home/CategoryRow'
import HowItWorks from '@/components/home/HowItWorks'
import ConciergeCTA from '@/components/home/ConciergeCTA'
import TrustBand from '@/components/home/TrustBand'
import ListingGrid from '@/components/listings/ListingGrid'
import Link from 'next/link'
import { DEMO_LISTINGS } from '@/lib/demo-data'
import type { ListingWithDetails } from '@/lib/types'

async function getFeaturedListings(): Promise<ListingWithDetails[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key || url.includes('your-project')) {
    return DEMO_LISTINGS.slice(0, 6)
  }

  try {
    const { createClient } = await import('@/lib/supabase/server')
    const supabase = await createClient()
    const { data } = await supabase
      .from('listings')
      .select('*, profiles(*), listing_images(*)')
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(6)

    return data?.length ? (data as ListingWithDetails[]) : DEMO_LISTINGS.slice(0, 6)
  } catch {
    return DEMO_LISTINGS.slice(0, 6)
  }
}

export default async function HomePage() {
  const featured = await getFeaturedListings()

  return (
    <>
      <Hero />
      <SearchBar />

      <CategoryRow />

      <div className="section" style={{ marginTop: 8 }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">Featured</div>
            <h2>Trades ready to happen</h2>
          </div>
          <Link href="/browse" className="linklike">See all →</Link>
        </div>
      </div>
      <ListingGrid listings={featured} />

      <HowItWorks />

      <ConciergeCTA />

      <TrustBand />

      <footer>
        <div className="footer-in">
          <h4>Field &amp; Fairway</h4>
          <p>Trade the experiences you have for the ones you want.</p>
          <div className="footer-links">
            <Link href="/browse">Browse</Link>
            <Link href="/listings/new">Post a Trade</Link>
            <Link href="/concierge">Concierge</Link>
            <Link href="/safety">Safety Center</Link>
            <Link href="/login">Sign In</Link>
          </div>
          <div className="footer-legal">
            Field &amp; Fairway is a marketplace. We don&apos;t issue licenses or give legal advice.
            You&apos;re responsible for confirming all licenses, tags, permits, and laws before any trip.
            <br />© {new Date().getFullYear()} Field &amp; Fairway. All rights reserved.
          </div>
        </div>
      </footer>

      <div className="spacer-lg" />
    </>
  )
}
