'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { Profile, Listing } from '@/lib/types'
import { formatCategory } from '@/lib/utils'
import Link from 'next/link'
import Icon from '@/components/ui/Icon'

export default function ProfilePage() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [tab, setTab] = useState<'listings' | 'edit'>('listings')

  const [form, setForm] = useState({ full_name: '', bio: '', location: '', username: '' })

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      const { data: p } = await (supabase as any).from('profiles').select('*').eq('id', user.id).single()
      if (p) {
        const prof = p as Profile
        setProfile(prof)
        setForm({ full_name: prof.full_name || '', bio: prof.bio || '', location: prof.location || '', username: prof.username || '' })
      }

      const { data: l } = await (supabase as any).from('listings').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
      if (l) setListings(l as Listing[])
      setLoading(false)
    }
    load()
  }, [router])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await (supabase as any).from('profiles').update({ full_name: form.full_name, bio: form.bio, location: form.location, username: form.username || null }).eq('id', user.id)
    setSaving(false)
    setTab('listings')
  }

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  if (loading) return <div className="pad"><p className="muted">Loading…</p></div>
  if (!profile) return null

  return (
    <div className="pad">
      {/* Avatar + name */}
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24 }}>
        <div style={{
          width: 72, height: 72, borderRadius: 999,
          background: 'var(--forest)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, fontFamily: 'Fraunces, serif', fontWeight: 600, flexShrink: 0,
        }}>
          {(profile.full_name || 'U')[0]}
        </div>
        <div>
          <h2 style={{ margin: 0 }}>{profile.full_name || 'Your Profile'}</h2>
          <p className="muted" style={{ margin: '2px 0 0', fontSize: 14 }}>{profile.location}</p>
          <div className="badge-row" style={{ marginTop: 6 }}>
            {profile.phone_verified && <span className="badge verified-b"><Icon name="check" size={11} /> Phone verified</span>}
            {profile.id_verified && <span className="badge verified-b"><Icon name="shield" size={11} /> ID verified</span>}
            {profile.trusted_trader && <span className="badge trusted"><Icon name="star" size={11} /> Trusted Trader</span>}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 24 }}>
        <div className="stat">
          <div className="num">{profile.completed_trades}</div>
          <div className="lab">Trades completed</div>
        </div>
        <div className="stat">
          <div className="num">{listings.length}</div>
          <div className="lab">Active listings</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, borderBottom: '1px solid var(--line)', paddingBottom: 12 }}>
        {(['listings', 'edit'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              background: tab === t ? 'var(--moss)' : 'none',
              border: 'none', borderRadius: 999, padding: '8px 16px',
              fontWeight: 600, fontSize: 15,
              color: tab === t ? 'var(--forest)' : 'var(--ink-soft)',
              cursor: 'pointer',
            }}
          >
            {t === 'listings' ? 'My Listings' : 'Edit Profile'}
          </button>
        ))}
      </div>

      {tab === 'listings' && (
        <>
          <Link href="/listings/new" className="btn btn-primary btn-block" style={{ marginBottom: 20 }}>
            + Post a new trade
          </Link>
          {listings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--ink-soft)' }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🌲</div>
              <p>No listings yet. Post your first trade!</p>
            </div>
          ) : (
            listings.map((l) => (
              <Link key={l.id} href={`/listings/${l.id}`} style={{ textDecoration: 'none' }}>
                <div style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 'var(--r-sm)', padding: '14px 16px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--charcoal)', marginBottom: 2 }}>{l.title}</div>
                    <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>{formatCategory(l.category)} · {l.location || 'No location'}</div>
                  </div>
                  <span style={{
                    fontSize: 12, fontWeight: 700, padding: '4px 10px', borderRadius: 999,
                    background: l.status === 'active' ? 'var(--moss)' : 'var(--tan-100)',
                    color: l.status === 'active' ? 'var(--forest)' : 'var(--ink-soft)',
                  }}>
                    {l.status}
                  </span>
                </div>
              </Link>
            ))
          )}
        </>
      )}

      {tab === 'edit' && (
        <form onSubmit={handleSave}>
          <div className="field">
            <label htmlFor="full_name">Full name</label>
            <input id="full_name" type="text" value={form.full_name} onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))} placeholder="Your name" />
          </div>
          <div className="field">
            <label htmlFor="username">Username</label>
            <input id="username" type="text" value={form.username} onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))} placeholder="@username" />
          </div>
          <div className="field">
            <label htmlFor="location">Location</label>
            <input id="location" type="text" value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} placeholder="City, State" />
          </div>
          <div className="field">
            <label htmlFor="bio">Bio</label>
            <textarea id="bio" value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} placeholder="Tell others a bit about yourself and the experiences you offer." />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </form>
      )}

      <div style={{ marginTop: 32, borderTop: '1px solid var(--line)', paddingTop: 20 }}>
        <button className="btn btn-light btn-block" onClick={handleSignOut}>
          <Icon name="logout" size={16} /> Sign out
        </button>
      </div>
      <div className="spacer-lg" />
    </div>
  )
}
