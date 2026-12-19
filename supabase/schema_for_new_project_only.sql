-- FindHerNow initial database schema.
-- Run only after creating a Supabase project and reviewing the launch policies.

create extension if not exists pgcrypto;

create type public.member_role as enum ('member','admin');
create type public.ad_status as enum ('draft','pending_review','active','rejected','paused');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 60),
  date_of_birth date not null,
  city text not null,
  state_code text not null,
  bio text not null default '' check (char_length(bio) <= 1200),
  role public.member_role not null default 'member',
  age_verified_at timestamptz,
  identity_review_status text not null default 'pending'
    check (identity_review_status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.advertisements (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  headline text not null check (char_length(headline) between 5 and 90),
  description text not null default '' check (char_length(description) <= 1200),
  city text not null,
  state_code text not null,
  status public.ad_status not null default 'pending_review',
  published_at timestamptz,
  last_boosted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.ad_photos (
  id uuid primary key default gen_random_uuid(),
  advertisement_id uuid not null references public.advertisements(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  storage_path text not null,
  moderation_status text not null default 'pending'
    check (moderation_status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  advertisement_id uuid references public.advertisements(id) on delete set null,
  payment_type text not null check (payment_type in ('post','boost')),
  amount_cents integer not null check (amount_cents in (500,200)),
  currency text not null default 'usd' check (currency = 'usd'),
  provider text,
  provider_reference text unique,
  status text not null default 'pending' check (status in ('pending','succeeded','failed','refunded')),
  created_at timestamptz not null default now(),
  verified_at timestamptz
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  advertisement_id uuid references public.advertisements(id) on delete cascade,
  reason text not null,
  details text,
  status text not null default 'open' check (status in ('open','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now()
);

create index ads_city_state_idx on public.advertisements(city, state_code);
create index ads_feed_idx on public.advertisements(status, last_boosted_at desc nulls last, published_at desc);
create index ads_owner_idx on public.advertisements(owner_id);
create index payments_user_idx on public.payments(user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.advertisements enable row level security;
alter table public.ad_photos enable row level security;
alter table public.payments enable row level security;
alter table public.reports enable row level security;

-- Public may read active advertisements only. Personal profile details are not exposed here.
create policy "Public can view active ads" on public.advertisements
for select using (status = 'active');

create policy "Owners can view their own ads" on public.advertisements
for select using (auth.uid() = owner_id);

create policy "Owners can create their own draft ads" on public.advertisements
for insert with check (auth.uid() = owner_id and status in ('draft','pending_review'));

create policy "Owners can update their own non-active ads" on public.advertisements
for update using (auth.uid() = owner_id and status in ('draft','pending_review','paused'))
with check (auth.uid() = owner_id and status in ('draft','pending_review','paused'));

create policy "Members can read own profile" on public.profiles
for select using (auth.uid() = id);

create policy "Members can create own profile" on public.profiles
for insert with check (auth.uid() = id);

create policy "Members can update own profile" on public.profiles
for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Owners can view own photos" on public.ad_photos
for select using (auth.uid() = owner_id);

create policy "Owners can add own photos" on public.ad_photos
for insert with check (auth.uid() = owner_id);

create policy "Users can view own payments" on public.payments
for select using (auth.uid() = user_id);

create policy "Users can create reports" on public.reports
for insert with check (auth.uid() = reporter_id);

create policy "Users can view own reports" on public.reports
for select using (auth.uid() = reporter_id);

-- IMPORTANT:
-- Payment status, ad activation, photo approval, boost ordering and admin actions
-- must be performed by trusted server-side functions/webhooks, never by the browser.
-- Do not expose the Supabase service-role key to the client.
-- Add production-tested admin policies and moderation RPCs before launch.
