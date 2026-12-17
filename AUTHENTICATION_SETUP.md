# HANDLY Website Account Integration

## Source of truth

The HANDLY mobile app and website must use the same account database.

- **Mobile app:** Flutter
- **Main API:** NestJS, deployed on Railway
- **Main database:** PostgreSQL attached to the Railway project
- **Website:** Next.js, deployed on Vercel
- **Account identity:** The API's existing `users` table and JWT authentication

The Railway workspace currently contains a live project named `zonal-benevolence`, with a live `handly` API service and a live `Postgres` service. The API service deploys from `ibitoyeoluwasegunemmanuel-ops/handly`, branch `main`, root directory `/backend`. Its public API origin is `https://handly-production.up.railway.app`.

Supabase is **not** the source of truth for HANDLY accounts. The older Supabase waitlist/authentication files in this website repository are legacy code and must not be applied to the Railway production database. Do not create duplicate user records in Supabase.

## Website registration endpoints

The website server proxies requests to the existing API, so browser requests do not depend on the Railway CORS allowlist:

- `GET /categories` — current service taxonomy for worker registration
- `GET /auth/compliance` — current worker compliance agreement
- `POST /auth/register/customer` — customer account
- `POST /auth/register/worker` — worker account
- `POST /auth/register/business` — business account
- `POST /auth/login` — existing account login
- `GET /auth/me` — current authenticated account

The public website routes are under `/api/handly/*`. Registration uses the existing API validation and creates the user in the same PostgreSQL database used by the mobile app.

## Session security

The website stores the API access token in an HTTP-only, Secure-in-production, SameSite=Lax cookie. It is not written to browser localStorage or exposed to client-side JavaScript.

## Environment

Set `HANDLY_API_URL` in the Vercel project if the API hostname changes. The current default is:

```env
HANDLY_API_URL=https://handly-production.up.railway.app
```

## Registration behavior

- Customer registration uses the API's customer endpoint.
- Worker registration loads the active categories and current compliance text from the API, then submits the required worker details.
- Business registration submits the business profile details required by the API.
- A successful registration returns the same API account and access token model used by the mobile app.
- Worker accounts may remain pending verification, according to the existing API workflow.

## Not yet complete

- Website login screen and authenticated account page.
- Email/phone OTP verification UI on the website.
- End-to-end tests against the production API using a controlled test account.
- A verified production build and Vercel deployment.

Do not apply the legacy Supabase migrations in `supabase/migrations/` to the Railway PostgreSQL database. Do not expose Railway's `DATABASE_URL`, Postgres password, JWT secret, Paystack secret or other server credentials in browser variables.
