# Gurdwara Charan Kanwal Sahib Patshahi Chhevin

Modern website for Gurdwara Charan Kanwal Sahib Patshahi Chhevin, Basti Sheikh, Jalandhar City, Punjab, India.

## Stack

- Next.js on Vercel
- Supabase Postgres for bookings, Hukamnama, events, and donation records
- Stripe Checkout for one-time and monthly Dasvandh
- Gurmukhi font support through `next/font`

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Add the real values in `.env`:

```bash
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_GOOGLE_MAPS_URL=
```

## Supabase

Run the SQL migration in `supabase/migrations/20260623143000_initial_schema.sql`.

The schema includes:

- `booking_inquiries`
- `donations`
- `hukamnama_entries`
- `gurdwara_events`

RLS is enabled on every public table. Public read policies are only added for Hukamnama and events. Booking and donation writes go through server routes using the service role key.

## Stripe

The donation form calls `/api/checkout`, which creates a Stripe Checkout Session.

Configure this webhook in Stripe:

```text
POST https://your-domain.com/api/stripe-webhook
```

Required event:

```text
checkout.session.completed
```

Completed donations are stored in Supabase `donations`.

## Vercel

Create a Vercel project from this repo and add all `.env.example` variables in Project Settings. Vercel will detect Next.js automatically.

## Content Notes

Historical content is based on HistoricalGurudwaras.com gid 4027:

- Situated in the Basti Sheikh area of Jalandhar City
- Related to Sri Guru Hargobind Sahib Ji
- Guru Sahib visited after accepting the request of Sheikh Darvesh
- Guru Sahib had discussion with Sheikh Ji at Bhora Sahib
- Sheikh Darvesh blindfolded his eyes before Mughal authorities so he could truthfully say he had not seen Guru Sahib

The reference lists phone, email, and website as blank, so the site avoids publishing fake contact values. Add committee-approved WhatsApp, phone, email, schedule, and event dates before production launch.
