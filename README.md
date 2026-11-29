# HANDLY Website

The HANDLY public website is built with Next.js, TypeScript and Tailwind CSS.

## Architecture

- **Website hosting:** Vercel
- **Main API:** NestJS on Railway
- **Main database:** PostgreSQL on Railway
- **Mobile app:** Flutter
- **Account source of truth:** The existing HANDLY API and its PostgreSQL `users` table

The website's registration routes proxy to the existing API at `https://handly-production.up.railway.app`. New website registrations therefore use the same user database and account system as the mobile app. Do not create a separate Supabase user database.

## Main pages

- `/` — Homepage
- `/customers` — Customer information
- `/workers` — Worker information
- `/businesses` — Business information
- `/waitlist` — Legacy URL, now presents direct account registration
- `/investors` — Investor information
- `/company` — Company overview
- `/roadmap` — Product roadmap
- `/traction` — Metrics overview
- `/contact` — Direct email and WhatsApp support
- `/admin` — Temporarily unavailable until secure server-side admin authentication is connected

## Local development

Requirements: Node.js and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configure the API origin in `.env.local` and in the HANDLY Vercel project:

```env
HANDLY_API_URL=https://handly-production.up.railway.app
```

## Account registration

The website proxies registration requests to the existing NestJS API:

- `POST /auth/register/customer`
- `POST /auth/register/worker`
- `POST /auth/register/business`

Worker categories and the compliance agreement are loaded from the API. The access token is stored in an HTTP-only cookie by the website's server route.

See [AUTHENTICATION_SETUP.md](./AUTHENTICATION_SETUP.md) for the integration details.

## Legacy Supabase code

The repository still contains old Supabase waitlist and metrics code from an earlier website implementation. It is not the source of truth for HANDLY accounts and its migrations must not be applied to the Railway production database. Remove or replace the remaining legacy Supabase metrics integration as part of the next cleanup pass.

## Current limitations

- Website login and account profile pages are not complete yet.
- Website email/phone OTP verification UI is not complete yet.
- Contact support is available at `handlysupport@gmail.com` and WhatsApp `+234 907 653 0908`.
- The old contact-form delivery endpoint remains disabled until an email/ticket provider is configured.
- The admin dashboard remains locked until secure server-side admin authentication is connected.
- Metrics display only verified data; unavailable figures should not be estimated.

## Verification before launch

1. Confirm the website's Vercel environment has `HANDLY_API_URL` set correctly.
2. Verify the API's CORS and health status (website API proxy avoids browser CORS for registration).
3. Create a controlled test customer account and confirm it appears in the same app backend.
4. Test worker and business registration with valid data.
5. Verify the resulting account can sign in to the HANDLY mobile app.
6. Run `npm run type-check` and `npm run build`.
7. Confirm the Vercel deployment is READY before announcing changes as live.
