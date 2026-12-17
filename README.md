# HANDLY Website

The HANDLY public website is built with Next.js 16, TypeScript, React and Tailwind CSS. The site explains the current marketplace, the wider product roadmap and the people building it.

## Product positioning

HANDLY is a Nigerian-first marketplace with two current live experiences:

1. **Service-provider marketplace** — customers discover service providers by category and location, review available profile information and connect about the work they need.
2. **Businesses and products marketplace** — businesses present their services and business profiles and can list products for customers to discover, in a classifieds-style marketplace experience.

Nearby discovery and escrow-supported payment flows for eligible transactions are key parts of the product story. The exact hold, release, refund and dispute conditions must be described by the real in-app transaction terms; do not imply every transaction is covered by identical protections.

The following modules are planned and must remain labelled **Coming soon** until formally released:

- HANDLY Ride
- HANDLY Logistics
- HANDLY Housing
- HANDLY Pay

Do not use public copy or structured data to imply that those modules are live. Do not publish unsupported user, download, revenue, GMV, country coverage, ratings or growth figures.

## Main public pages

- `/` — ecosystem overview and live marketplace entry points
- `/services` — service-provider discovery
- `/businesses` — business profiles and product listings
- `/customers` — customer information
- `/workers` — existing service-provider onboarding information (legacy route retained)
- `/how-it-works` — customer and seller journeys
- `/ride`, `/logistics`, `/housing`, `/pay` — individual coming-soon pages
- `/roadmap` — live vs planned product stages
- `/about`, `/founder` — company and founder
- `/blog`, `/blog/[slug]` — articles and guides
- `/faq` — marketplace FAQs
- `/investors` — investor and strategic partner information
- `/contact`, `/privacy`, `/terms` — contact and legal information
- `/waitlist` — existing shared account registration flow
- `/account`, `/login`, `/forgot-password`, `/reset-password` — account routes

The historical `/company` and `/traction` routes redirect to `/about` and `/roadmap`. Historical success-story and testimonial routes redirect to the editorial blog rather than displaying unverified claims.

## Architecture

- **Website hosting:** Vercel (the current codebase uses `https://handly-website.vercel.app`; no HANDLY-owned custom domain is configured here)
- **Main API:** NestJS on Railway
- **Main database:** PostgreSQL on Railway
- **Mobile app:** Flutter
- **Account source of truth:** Existing HANDLY API and PostgreSQL user records
- **Website backend integration:** Next.js API routes proxy account operations to the existing HANDLY API

The website's registration routes proxy to the existing API at `https://handly-production.up.railway.app`. New website registrations therefore use the same user database and account system as the mobile app. Do not create a separate Supabase user database or deploy changes to the Railway production database as part of a website-only content release.

Configure the API origin in the website's environment:

```env
HANDLY_API_URL=https://handly-production.up.railway.app
```

## Account registration

The website proxies registration requests to the existing NestJS API:

- `POST /auth/register/customer`
- `POST /auth/register/worker` (public UI wording: service provider)
- `POST /auth/register/business`

The backend's existing `worker` role identifier is intentionally preserved for API compatibility. In customer-facing copy, label that role **Service provider**.

The website's role-specific worker categories and compliance agreement are loaded from the API. The access token is stored in an HTTP-only cookie by the website's server route.

See [AUTHENTICATION_SETUP.md](./AUTHENTICATION_SETUP.md) for the integration details.

## SEO and publishing

- Core marketplace and future-module pages have unique metadata.
- Organization and website structured data are emitted globally.
- Blog articles include article metadata and BlogPosting structured data.
- The FAQ page includes FAQ structured data.
- Sitemap: `/sitemap.xml`.
- Robots rules: `/robots.txt`.
- Social sharing preview image: `/opengraph-image`.
- Current canonical hostname is `https://handly-website.vercel.app`.

No Google Search Console ownership verification or sitemap submission is confirmed. Add only the actual verification token issued by Google after verifying the property. GA4 is optional and requires a real `NEXT_PUBLIC_GA_ID` value.

When HANDLY buys and connects a custom domain, update `lib/metadata.ts`, `lib/schema.ts`, `app/sitemap.ts`, `public/robots.txt`, and Search Console configuration as one change. Do not use example domains as if HANDLY owns them.

## Local development

Requirements: Node.js and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Type check:

```bash
npm run type-check
```

Build:

```bash
npm run build
```

**Known toolchain issue:** this repository's package script still uses `next lint`, which was removed in Next.js 16. Configure ESLint or Biome and update the lint script before relying on a lint command. The website update branch has not yet been built or deployed; run checks in the project environment before merging.

## Current limitations and safeguards

- Website login and account profile work is not yet complete end-to-end.
- Website email/phone OTP verification UI is not complete.
- The admin dashboard remains locked until secure server-side admin authentication is connected.
- Contact support is available at `handlysupport@gmail.com` and WhatsApp `+234 907 653 0908`.
- The old contact-form delivery endpoint remains disabled until an email/ticket provider is configured.
- Legacy Supabase waitlist and metrics code may remain in the repository; it is not the source of truth for HANDLY accounts. Do not apply its migrations to the Railway production database.
- Do not display demo metrics as real traction.
- Privacy and Terms pages are working copy and require legal review against actual data flows, payment arrangements and applicable Nigerian law.

## Verification before release

1. Confirm that the intended Vercel project is connected to this GitHub repository and branch.
2. Confirm the Vercel environment has the correct `HANDLY_API_URL` and no production secrets are exposed to client code.
3. Verify API health, registration, sign-in, logout, account retrieval and password reset.
4. Create controlled customer, service-provider and business test accounts; confirm records are created in the existing HANDLY API/database and can be used in the mobile app.
5. Test responsive rendering, forms, navigation, social cards, metadata, sitemap and robots rules.
6. Run `npm run type-check` and `npm run build` in a fully installed project environment. Fix the Next 16 lint script separately.
7. Review privacy, terms, payment/escrow wording and data handling with the appropriate legal/compliance reviewer.
8. Verify the new canonical property in Google Search Console and submit the sitemap after deployment.
9. Confirm the Vercel deployment state is READY before announcing the website update as live.
