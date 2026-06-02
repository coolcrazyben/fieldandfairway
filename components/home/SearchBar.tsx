'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Icon from '@/components/ui/Icon'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const router = useRouter()

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/browse?q=${encodeURIComponent(query.trim())}`)
    } else {
      router.push('/browse')
    }
  }

  return (
    <div
      className="searchwrap"
      style={{
        padding: '0 18px',
        marginTop: -30,
        position: 'relative',
        zIndex: 20,
      }}
    >
      <div className="searchbar">
        <Icon name="search" size={20} className="si" />
        <input
          type="text"
          placeholder="Search by location, activity, or trade..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          aria-label="Search listings"
        />
        <button className="go" onClick={handleSearch} aria-label="Search">
          <Icon name="arrow_right" size={19} />
        </button>
      </div>
    </div>
  )
}
