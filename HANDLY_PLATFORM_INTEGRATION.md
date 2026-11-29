# HANDLY Public Platform Integration Plan

## Purpose

The public website is being expanded into a web entry point for the existing HANDLY platform. The website must reuse the identity and business rules already enforced by the NestJS API in the private `handly` repository.

This document records the integration contract verified from the current backend source. It is not evidence that the web integration or production deployment is complete.

## Verified backend authentication contract

The NestJS auth controller is mounted at both `/auth` and `/api/auth`.

| Capability | Method | Endpoint |
|---|---|---|
| Worker compliance agreement | GET | `/api/auth/compliance` |
| Customer registration | POST | `/api/auth/register/customer` |
| Worker registration | POST | `/api/auth/register/worker` |
| Business registration | POST | `/api/auth/register/business` |
| Partner registration | POST | `/api/auth/register/partner` |
| Email/password login | POST | `/api/auth/login` |
| Current authenticated profile | GET | `/api/auth/me` |
| Update current profile | PATCH | `/api/auth/me` |
| Request password reset | POST | `/api/auth/forgot-password` |
| Complete password reset | POST | `/api/auth/reset-password` |
| Change password | POST | `/api/auth/change-password` |

Successful password login and registration return `{ accessToken, user }`. The user profile is enriched by the backend. The web client must not assume a profile schema beyond the actual API response.

### Shared identity rules

- Customer, worker and business accounts are supported by the existing API.
- Worker registration requires explicit compliance acceptance, a selected skill level, years of experience and a valid service category. The compliance text/version must be fetched from `GET /api/auth/compliance`; do not hard-code an outdated agreement.
- Business registration requires a business display name. CAC and bank-account rules are validated by the backend.
- Partner registration is feature-flagged (`partner_agency_enabled`) and may return “Partner registration is not enabled”. Keep the public pathway informational or disabled until the backend flag is confirmed enabled.
- Registration and login are rate-limited by the backend.
- The backend currently returns a bearer access token. A web integration should keep that token server-side in a secure, HttpOnly, Secure, SameSite cookie and proxy authenticated requests through server routes. Do not put bearer tokens in localStorage, sessionStorage, URLs or client-visible logs.

## Deployment facts and blockers

The API repository documents Railway deployment. Its public hostname is generated in the Railway service Networking settings after deployment. The checked-in production environment example contains only a placeholder API URL; it does not identify the live API host.

Before enabling web authentication, the project owner/operator must provide or authorize retrieval of:
1. The confirmed production API origin (HTTPS, no trailing slash).
2. Confirmation that the public website origin is included in the API `CORS_ORIGINS` allowlist.
3. Confirmation that production email delivery is configured for password-reset flows.
4. Confirmation of the `partner_agency_enabled` feature flag before partner signup is offered.

Do not infer the production API origin from demo URLs, Flutter localhost defaults, old beta website URLs or the placeholder Railway domain.

## Delivery sequence

1. Confirm API origin and production CORS configuration.
2. Implement server-side auth proxy routes and secure cookie session handling.
3. Build customer, worker and business registration forms using the exact DTO constraints above.
4. Add login, logout, forgot-password and reset-password flows.
5. Verify cross-platform account reuse: register on web, sign in on the mobile app; and register in the app, sign in on web.
6. Add role-aware dashboards only after the profile response and relevant API endpoints are verified.
7. Connect dashboard figures to real API data; never display fabricated totals or placeholder traction.
8. Build vacancy publishing and candidate management only after the required HR data model, authorization and API endpoints exist.

## Release gate

No production authentication rollout until:
- API origin is confirmed and reachable over HTTPS.
- CORS is verified for the public domain.
- Auth flows pass end-to-end tests against a non-production environment.
- Token storage is server-side and cookie protections are enabled.
- Worker compliance and business validation are tested.
- Partner signup respects the live feature flag.
- Cross-platform account reuse is demonstrated.
- Build and type checks pass.
