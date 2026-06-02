'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Icon from '@/components/ui/Icon'

const NAV = [
  { href: '/',             icon: 'home',   label: 'Home'     },
  { href: '/browse',       icon: 'search', label: 'Browse'   },
  { href: '/listings/new', icon: 'plus',   label: 'Post',    post: true },
  { href: '/messages',     icon: 'chat',   label: 'Messages' },
  { href: '/profile',      icon: 'user',   label: 'Profile'  },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      className="bottom-nav"
      aria-label="Bottom navigation"
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: 'rgba(247,244,238,.96)',
        backdropFilter: 'saturate(160%) blur(12px)',
        borderTop: '1px solid var(--line-soft)',
        display: 'flex', justifyContent: 'space-around',
        padding: '8px 0 max(8px, env(safe-area-inset-bottom))',
        zIndex: 50,
      }}
    >
      {NAV.map((item) => {
        const active = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              fontSize: 11, fontWeight: 600, color: active ? 'var(--forest)' : 'var(--ink-faint)',
              textDecoration: 'none', padding: '4px 12px',
              flex: 1,
            }}
            aria-current={active ? 'page' : undefined}
          >
            {item.post ? (
              <span style={{
                width: 46, height: 46, borderRadius: 999,
                background: 'var(--forest)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(28,59,46,.28)',
                marginBottom: 2,
              }}>
                <Icon name={item.icon} size={22} />
              </span>
            ) : (
              <Icon name={item.icon} size={24} />
            )}
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
