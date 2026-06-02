export type Profile = {
  id: string
  username: string | null
  full_name: string | null
  avatar_url: string | null
  bio: string | null
  location: string | null
  phone_verified: boolean
  id_verified: boolean
  trusted_trader: boolean
  response_time: string | null
  completed_trades: number
  created_at: string
}

export type ListingCategory = 'golf' | 'hunting' | 'fishing' | 'camping' | 'stadium' | 'land'
export type ListingType = 'trade' | 'host' | 'rent'
export type ListingStatus = 'active' | 'inactive' | 'draft'

export type Listing = {
  id: string
  user_id: string
  title: string
  description: string | null
  category: ListingCategory
  listing_type: ListingType
  location: string | null
  what_you_have: string | null
  what_you_want: string | null
  price_per_day: number | null
  status: ListingStatus
  created_at: string
  updated_at: string
}

export type ListingImage = {
  id: string
  listing_id: string
  storage_path: string
  sort_order: number
}

export type ListingWithDetails = Listing & {
  profiles: Profile
  listing_images: ListingImage[]
}

export type Review = {
  id: string
  reviewer_id: string
  reviewed_user_id: string
  listing_id: string | null
  rating: number
  body: string | null
  created_at: string
  profiles?: Profile
}

export type Message = {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  created_at: string
  profiles?: Profile
}

export type Conversation = {
  id: string
  listing_id: string | null
  created_at: string
  listings?: Listing | null
  latest_message?: Message | null
  other_user?: Profile | null
}

export type ConversationParticipant = {
  conversation_id: string
  user_id: string
}

export type SavedListing = {
  user_id: string
  listing_id: string
}

export type ConciergeRequest = {
  id: string
  user_id: string | null
  tier: 'essentials' | 'advantage' | 'premier' | null
  details: Record<string, unknown>
  created_at: string
}

export type Database = {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: Partial<Profile> & { id: string }; Update: Partial<Profile> }
      listings: { Row: Listing; Insert: Omit<Listing, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Listing> }
      listing_images: { Row: ListingImage; Insert: Omit<ListingImage, 'id'>; Update: Partial<ListingImage> }
      reviews: { Row: Review; Insert: Omit<Review, 'id' | 'created_at'>; Update: Partial<Review> }
      messages: { Row: Message; Insert: Omit<Message, 'id' | 'created_at'>; Update: Partial<Message> }
      conversations: { Row: Conversation; Insert: Omit<Conversation, 'id' | 'created_at'>; Update: Partial<Conversation> }
      conversation_participants: { Row: ConversationParticipant; Insert: ConversationParticipant; Update: ConversationParticipant }
      saved_listings: { Row: SavedListing; Insert: SavedListing; Update: SavedListing }
      concierge_requests: { Row: ConciergeRequest; Insert: Omit<ConciergeRequest, 'id' | 'created_at'>; Update: Partial<ConciergeRequest> }
    }
  }
}
