-- Field & Fairway — Initial Schema
-- Run this in your Supabase SQL Editor or via supabase db push

-- ============================================================
-- PROFILES (extends auth.users)
-- ============================================================
create table if not exists profiles (
  id               uuid references auth.users on delete cascade primary key,
  username         text unique,
  full_name        text,
  avatar_url       text,
  bio              text,
  location         text,
  phone_verified   boolean not null default false,
  id_verified      boolean not null default false,
  trusted_trader   boolean not null default false,
  response_time    text,
  completed_trades integer not null default 0,
  created_at       timestamptz not null default now()
);

-- Auto-create profile when a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- LISTINGS
-- ============================================================
create table if not exists listings (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid references profiles(id) on delete cascade not null,
  title         text not null,
  description   text,
  category      text not null check (category in ('golf','hunting','fishing','camping','stadium','land')),
  listing_type  text not null check (listing_type in ('trade','host','rent')),
  location      text,
  what_you_have text,
  what_you_want text,
  price_per_day numeric check (price_per_day >= 0),
  status        text not null default 'active' check (status in ('active','inactive','draft')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists listings_status_idx on listings(status);
create index if not exists listings_category_idx on listings(category);
create index if not exists listings_user_id_idx on listings(user_id);

-- ============================================================
-- LISTING IMAGES
-- ============================================================
create table if not exists listing_images (
  id           uuid primary key default gen_random_uuid(),
  listing_id   uuid references listings(id) on delete cascade not null,
  storage_path text not null,
  sort_order   integer not null default 0
);

create index if not exists listing_images_listing_idx on listing_images(listing_id);

-- ============================================================
-- CONVERSATIONS + MESSAGES
-- ============================================================
create table if not exists conversations (
  id         uuid primary key default gen_random_uuid(),
  listing_id uuid references listings(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists conversation_participants (
  conversation_id uuid references conversations(id) on delete cascade not null,
  user_id         uuid references profiles(id) on delete cascade not null,
  primary key (conversation_id, user_id)
);

create index if not exists conv_part_user_idx on conversation_participants(user_id);

create table if not exists messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations(id) on delete cascade not null,
  sender_id       uuid references profiles(id) on delete cascade not null,
  content         text not null,
  created_at      timestamptz not null default now()
);

create index if not exists messages_conv_idx on messages(conversation_id, created_at);

-- ============================================================
-- REVIEWS
-- ============================================================
create table if not exists reviews (
  id               uuid primary key default gen_random_uuid(),
  reviewer_id      uuid references profiles(id) on delete cascade not null,
  reviewed_user_id uuid references profiles(id) on delete cascade not null,
  listing_id       uuid references listings(id) on delete set null,
  rating           integer not null check (rating between 1 and 5),
  body             text,
  created_at       timestamptz not null default now()
);

create index if not exists reviews_reviewed_user_idx on reviews(reviewed_user_id);

-- ============================================================
-- SAVED LISTINGS
-- ============================================================
create table if not exists saved_listings (
  user_id    uuid references profiles(id) on delete cascade not null,
  listing_id uuid references listings(id) on delete cascade not null,
  primary key (user_id, listing_id)
);

-- ============================================================
-- CONCIERGE REQUESTS
-- ============================================================
create table if not exists concierge_requests (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references profiles(id) on delete set null,
  tier       text check (tier in ('essentials','advantage','premier')),
  details    jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Profiles
alter table profiles enable row level security;
create policy "Public profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can insert their own profile" on profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile" on profiles for update using (auth.uid() = id);

-- Listings
alter table listings enable row level security;
create policy "Active listings are viewable by everyone" on listings for select using (status = 'active' or user_id = auth.uid());
create policy "Authenticated users can create listings" on listings for insert with check (auth.uid() = user_id);
create policy "Users can update their own listings" on listings for update using (auth.uid() = user_id);
create policy "Users can delete their own listings" on listings for delete using (auth.uid() = user_id);

-- Listing images
alter table listing_images enable row level security;
create policy "Listing images viewable by everyone" on listing_images for select using (
  exists (select 1 from listings where id = listing_images.listing_id and (status = 'active' or user_id = auth.uid()))
);
create policy "Listing owner can insert images" on listing_images for insert with check (
  exists (select 1 from listings where id = listing_images.listing_id and user_id = auth.uid())
);
create policy "Listing owner can delete images" on listing_images for delete using (
  exists (select 1 from listings where id = listing_images.listing_id and user_id = auth.uid())
);

-- Conversations
alter table conversations enable row level security;
create policy "Participants can view conversations" on conversations for select using (
  exists (select 1 from conversation_participants where conversation_id = conversations.id and user_id = auth.uid())
);
create policy "Authenticated users can create conversations" on conversations for insert with check (auth.uid() is not null);

-- Conversation participants
alter table conversation_participants enable row level security;
create policy "Participants can view their participation" on conversation_participants for select using (user_id = auth.uid());
create policy "Authenticated users can join conversations" on conversation_participants for insert with check (auth.uid() is not null);

-- Messages
alter table messages enable row level security;
create policy "Conversation participants can view messages" on messages for select using (
  exists (select 1 from conversation_participants where conversation_id = messages.conversation_id and user_id = auth.uid())
);
create policy "Authenticated users can send messages" on messages for insert with check (
  auth.uid() = sender_id and
  exists (select 1 from conversation_participants where conversation_id = messages.conversation_id and user_id = auth.uid())
);

-- Reviews
alter table reviews enable row level security;
create policy "Reviews are viewable by everyone" on reviews for select using (true);
create policy "Authenticated users can write reviews" on reviews for insert with check (auth.uid() = reviewer_id);
create policy "Users can update their own reviews" on reviews for update using (auth.uid() = reviewer_id);
create policy "Users can delete their own reviews" on reviews for delete using (auth.uid() = reviewer_id);

-- Saved listings
alter table saved_listings enable row level security;
create policy "Users can view their saved listings" on saved_listings for select using (auth.uid() = user_id);
create policy "Users can save listings" on saved_listings for insert with check (auth.uid() = user_id);
create policy "Users can unsave listings" on saved_listings for delete using (auth.uid() = user_id);

-- Concierge requests
alter table concierge_requests enable row level security;
create policy "Users can view their concierge requests" on concierge_requests for select using (auth.uid() = user_id or user_id is null);
create policy "Anyone can submit concierge requests" on concierge_requests for insert with check (true);

-- ============================================================
-- STORAGE BUCKETS (run separately in Supabase Dashboard > Storage)
-- ============================================================
-- Create bucket: listing-images (public: true)
-- Create bucket: avatars (public: true)
--
-- Storage policies for listing-images:
--   SELECT: public
--   INSERT: authenticated users only (file path must start with their user ID)
--   DELETE: listing owner only
