# HANDLY Supabase Setup and Security Status

## Current architecture

- **Vercel** hosts the Next.js website.
- **Supabase** is the intended PostgreSQL database and authentication platform.
- **Railway** is not required for the current website and should not be introduced unless a separate backend worker/service needs it.

## Database migrations

Run the SQL files in `supabase/migrations/` in filename order in the HANDLY Supabase project:

1. `000_create_waitlist_table.sql` — creates the waitlist table and permits public submissions only.
2. `001_create_users_table.sql` — creates internal user profile records.
3. `002_create_metrics_table.sql` — creates internal metrics records and the latest metrics view.
4. `003_create_waitlist_users_mapping.sql` — creates the waitlist-to-user mapping table.
5. `004_secure_internal_tables.sql` — enables RLS and revokes public access to internal identity, metrics and mapping tables.

The migrations are committed to GitHub, but have **not** been applied to a live HANDLY Supabase project. Do not assume the production database is ready until the project is identified, migrations are applied, and a test submission is verified.

## Public waitlist behavior

The website uses the Supabase publishable/anon key in the browser. This key is expected to be public; it is not a service-role secret.

The waitlist table uses Row Level Security. Anonymous visitors can INSERT a validated waitlist record, but cannot SELECT, update or delete waitlist records. The client does not request the inserted row back. Internal user and metrics tables are not exposed to anonymous visitors.

A waitlist signup is **not** an authenticated account. User creation and app account matching must be implemented later through a trusted server-side flow after Supabase Auth and authorization are configured.

## Environment variables

Configure these in the HANDLY Vercel project:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_HANDLY_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_HANDLY_PUBLISHABLE_OR_ANON_KEY
```

Never put a Supabase service-role key in a `NEXT_PUBLIC_*` variable or browser code.

## Verification checklist

- Confirm the correct Supabase project is named HANDLY and is active.
- Configure the two public environment variables in the HANDLY Vercel project.
- Apply migrations in the order above.
- Submit one test waitlist record through the deployed form.
- Confirm the record appears in the Supabase dashboard.
- Confirm anonymous SELECT on `waitlist`, `users`, `metrics` and `waitlist_to_users` is denied.
- Remove the test record through the trusted Supabase dashboard after verification.

## Not yet implemented

- Secure admin login and admin dashboard data access.
- Authenticated user registration and cross-platform app account linking.
- Safe metrics reporting endpoint.
- Contact form email delivery provider.

The old browser-side admin password has been removed. Do not restore it or publish credentials in this repository.
