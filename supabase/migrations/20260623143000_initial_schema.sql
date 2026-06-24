create extension if not exists pgcrypto;

create table if not exists public.booking_inquiries (
  id uuid primary key default gen_random_uuid(),
  booking_reference text generated always as ('BKS-' || upper(substr(id::text, 1, 8))) stored,
  status text not null default 'new',
  source text not null default 'website',
  preferred_language text not null default 'en',
  first_name text not null,
  last_name text,
  email text not null,
  phone text not null,
  whatsapp_number text,
  country text,
  city text,
  relationship_to_booking text,
  booking_type text not null,
  requested_date date not null,
  requested_start_time time,
  requested_end_time time,
  alternate_date date,
  expected_attendees integer,
  requires_langar boolean default false,
  requires_hall boolean default false,
  requires_audio_video boolean default false,
  requires_accommodation_info boolean default false,
  path_type text,
  anand_karaj_couple_names text,
  family_name_for_ardaas text,
  preferred_granthi_or_raagi text,
  sewa_interest text,
  donation_intent text,
  fund_allocation text,
  estimated_budget numeric(12, 2),
  message text,
  assigned_committee_member text,
  internal_notes text,
  confirmation_sent_at timestamptz,
  sms_sent_at timestamptz,
  email_sent_at timestamptz,
  follow_up_required boolean default true,
  confirmed_at timestamptz,
  cancelled_at timestamptz,
  cancellation_reason text,
  privacy_consent boolean default true,
  sms_consent boolean default false,
  email_consent boolean default true,
  ip_address inet,
  user_agent text,
  recaptcha_score numeric(3, 2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  stripe_checkout_session_id text unique not null,
  stripe_customer_id text,
  amount_total integer,
  currency text,
  cause text not null default 'General Fund',
  mode text not null,
  payment_status text,
  donor_email text,
  donor_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.hukamnama_entries (
  id uuid primary key default gen_random_uuid(),
  hukamnama_date date not null unique,
  gurmukhi_text text not null,
  punjabi_translation text,
  english_translation text,
  audio_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gurdwara_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  location text,
  image_url text,
  is_featured boolean default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.booking_inquiries enable row level security;
alter table public.donations enable row level security;
alter table public.hukamnama_entries enable row level security;
alter table public.gurdwara_events enable row level security;

create policy "Public can read published hukamnama"
  on public.hukamnama_entries for select
  to anon, authenticated
  using (true);

create policy "Public can read events"
  on public.gurdwara_events for select
  to anon, authenticated
  using (true);

-- Booking and donation inserts are performed only by server routes with the service role.
-- Add authenticated committee/admin policies later when an admin dashboard is introduced.
