'use client'

import { useRouter } from 'next/navigation'
import Icon from '@/components/ui/Icon'
import { CATEGORIES } from '@/lib/utils'

export default function CategoryRow() {
  const router = useRouter()

  return (
    <div>
      <div className="section">
        <div className="section-head">
          <div>
            <div className="eyebrow">Explore</div>
            <h2>What are you into?</h2>
          </div>
        </div>
      </div>
      <div className="cat-row">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            className="cat"
            onClick={() => router.push(`/browse?category=${cat.key}`)}
            aria-label={`Browse ${cat.label} listings`}
          >
            <span className="ci">
              <Icon name={cat.icon} size={23} />
            </span>
            <span className="cl">{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
