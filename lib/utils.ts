export const PEXELS_BASE = 'https://images.pexels.com/photos/'

export const PHOTOS: Record<string, { id: number; fb: string }> = {
  hero:         { id: 19161338, fb: '#2c4a36' },
  golf:         { id: 19334919, fb: '#3f7d54' },
  golf2:        { id: 35918456, fb: '#2f6149' },
  duck:         { id: 34593316, fb: '#3f5468' },
  'sunrise-duck': { id: 20890326, fb: '#5a6b44' },
  duckhunt:     { id: 15938086, fb: '#3f5468' },
  deer:         { id: 5014947,  fb: '#4f6b39' },
  deerhunt:     { id: 8100784,  fb: '#5a5230' },
  cabin:        { id: 29158136, fb: '#3a4a3a' },
  fishing:      { id: 18864951, fb: '#3a5e63' },
  boat:         { id: 11196749, fb: '#26566a' },
  stadium:      { id: 128457,   fb: '#3d2c52' },
  tailgate:     { id: 16617576, fb: '#6a4f3a' },
  'land-road':  { id: 19123922, fb: '#6a6a44' },
  ranch:        { id: 1101103,  fb: '#5b7a3a' },
  lodge:        { id: 10530007, fb: '#33403a' },
  campfire:     { id: 813042,   fb: '#3a2c1f' },
  forest:       { id: 31453863, fb: '#36491f' },
  turkey:       { id: 917595,   fb: '#6b5638' },
}

export function pexelsUrl(key: string, width = 1500): string {
  const p = PHOTOS[key] || PHOTOS['land-road']
  const w = key === 'hero' ? 2400 : width
  return `${PEXELS_BASE}${p.id}/pexels-photo-${p.id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`
}

export function imgFallback(key: string): string {
  return (PHOTOS[key] || PHOTOS['land-road']).fb
}

export function formatPrice(price: number | null): string {
  if (!price) return 'Trade only'
  return `$${price}/day`
}

export function formatCategory(cat: string): string {
  const map: Record<string, string> = {
    golf: 'Golf',
    hunting: 'Hunting',
    fishing: 'Fishing',
    camping: 'Camping / Lodge',
    stadium: 'Sports Tickets',
    land: 'Private Land',
  }
  return map[cat] || cat
}

export function categoryIcon(cat: string): string {
  const map: Record<string, string> = {
    golf: 'golf',
    hunting: 'hunting',
    fishing: 'fish',
    camping: 'tree',
    stadium: 'ticket',
    land: 'mountain',
  }
  return map[cat] || 'compass'
}

export function categoryPhoto(cat: string): string {
  const map: Record<string, string> = {
    golf: 'golf',
    hunting: 'deer',
    fishing: 'fishing',
    camping: 'cabin',
    stadium: 'stadium',
    land: 'land-road',
  }
  return map[cat] || 'forest'
}

export function supabaseImageUrl(storagePath: string): string {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/listing-images/${storagePath}`
}

export function avatarUrl(storagePath: string): string {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/avatars/${storagePath}`
}

export const CATEGORIES = [
  { key: 'golf',    label: 'Golf',           img: 'golf',      icon: 'golf' },
  { key: 'hunting', label: 'Hunting',         img: 'deer',      icon: 'hunting' },
  { key: 'fishing', label: 'Fishing',         img: 'fishing',   icon: 'fish' },
  { key: 'stadium', label: 'Sports Tickets',  img: 'stadium',   icon: 'ticket' },
  { key: 'camping', label: 'Camps & Lodges',  img: 'cabin',     icon: 'tree' },
  { key: 'land',    label: 'Private Land',    img: 'land-road', icon: 'mountain' },
] as const
