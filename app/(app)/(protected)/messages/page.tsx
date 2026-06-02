'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import Icon from '@/components/ui/Icon'

export default function MessagesPage() {
  const router = useRouter()
  const [conversations, setConversations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login?next=/messages'); return }

      const { data } = await supabase
        .from('conversation_participants')
        .select(`
          conversation_id,
          conversations(
            id, listing_id, created_at,
            listings(title),
            messages(id, content, created_at, sender_id, profiles(full_name))
          )
        `)
        .eq('user_id', user.id)

      setConversations(data || [])
      setLoading(false)
    }
    load()
  }, [router])

  if (loading) return <div className="pad"><p className="muted">Loading…</p></div>

  return (
    <div className="pad">
      <h1>Messages</h1>

      {conversations.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>💬</div>
          <h3>No messages yet</h3>
          <p className="muted">When you request a trade or someone contacts you, conversations will appear here.</p>
          <Link href="/browse" className="btn btn-primary" style={{ width: 'auto', display: 'inline-flex', marginTop: 16 }}>
            Browse trades
          </Link>
        </div>
      ) : (
        <div>
          {conversations.map((c: any) => {
            const conv = c.conversations
            const msgs = conv?.messages || []
            const latest = msgs.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0]
            const listing = conv?.listings

            return (
              <div
                key={c.conversation_id}
                style={{
                  background: '#fff', border: '1px solid var(--line)', borderRadius: 'var(--r-sm)',
                  padding: '16px 18px', marginBottom: 12, cursor: 'pointer',
                  display: 'flex', gap: 14, alignItems: 'center',
                }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 999,
                  background: 'var(--forest)', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, flexShrink: 0,
                }}>
                  <Icon name="chat" size={20} />
                </div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2, color: 'var(--charcoal)' }}>
                    {listing?.title || 'Trade conversation'}
                  </div>
                  {latest && (
                    <div style={{ fontSize: 14, color: 'var(--ink-soft)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {latest.profiles?.full_name}: {latest.content}
                    </div>
                  )}
                </div>
                <Icon name="arrow_right" size={18} className="text-ink-faint" />
              </div>
            )
          })}
        </div>
      )}
      <div className="spacer-lg" />
    </div>
  )
}
