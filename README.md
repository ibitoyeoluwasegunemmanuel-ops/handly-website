# HANDLY Website

The HANDLY public website is built with Next.js, TypeScript and Tailwind CSS.

## Stack

- **Website hosting:** Vercel
- **Database and authentication platform:** Supabase
- **Application:** Next.js App Router and TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React

Railway is not part of the current website architecture. Add it only if a separately deployed service or background worker becomes necessary.

## Main pages

- `/` — Homepage
- `/customers` — Customer information
- `/workers` — Worker information
- `/businesses` — Business information
- `/waitlist` — Waitlist registration
- `/investors` — Investor information
- `/company` — Company overview
- `/roadmap` — Product roadmap
- `/traction` — Metrics overview
- `/contact` — Direct email and WhatsApp support
- `/admin` — Temporarily unavailable until secure server-side authentication is implemented

## Local development

Requirements: Node.js and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configure the following public Supabase settings in `.env.local` and in the HANDLY Vercel project:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_HANDLY_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
```

Never put a Supabase service-role key in a `NEXT_PUBLIC_*` variable or browser code.

## Supabase database setup

Run the migrations in `supabase/migrations/` in filename order:

1. `000_create_waitlist_table.sql`
2. `001_create_users_table.sql`
3. `002_create_metrics_table.sql`
4. `003_create_waitlist_users_mapping.sql`
5. `004_secure_internal_tables.sql`

The public waitlist table allows anonymous INSERT only. It does not allow public reads of names, email addresses or phone numbers. Internal user, metrics and mapping tables are protected by Row Level Security and are not exposed to anonymous visitors.

A waitlist submission is not an authenticated user account. Account registration, admin access and app account linking require a separate trusted server-side implementation.

## Current setup limitations

- The repository contains the database migrations, but they have not yet been applied to a confirmed active HANDLY Supabase project.
- The connected Supabase workspace currently exposes WorldScope News and JARVIS projects only; neither is HANDLY.
- Contact support is available through `handlysupport@gmail.com` and WhatsApp `+234 907 653 0908`.
- The old contact form email-delivery endpoint is intentionally disabled until an email/ticket provider is configured.
- The admin dashboard remains locked. The former client-side password has been removed.
- Metrics display only verified data; unavailable figures should remain blank rather than be estimated.

## Verification before launch

1. Identify or create the correct HANDLY Supabase project.
2. Apply and verify all five migrations.
3. Add the Supabase URL and publishable/anon key to the HANDLY Vercel project.
4. Submit a test waitlist entry and confirm it appears in Supabase.
5. Confirm anonymous SELECT requests are denied for waitlist and internal tables.
6. Run `npm run type-check` and `npm run build`.
7. Verify the production deployment before announcing the changes as live.
