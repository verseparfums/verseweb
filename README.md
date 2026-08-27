# VERSÉ Web Platform

Premium perfume catalog website with owner-only admin, WhatsApp conversion flow, analytics funnel, manual sales operations, and QA automation.

## Stack
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS
- Prisma ORM + PostgreSQL (Supabase-ready)
- JWT owner auth (secure cookie)
- PDF generation for non-fiscal commercial invoice documents
- Vitest + Playwright

## Core Capabilities
- Public premium catalog (no checkout)
- WhatsApp CTA with lead code attribution
- Owner-only admin with protected routes
- Product + variant management
- Manual WhatsApp sale registration
- Coupons and discounts
- Basic finance metrics (profit and ticket)
- Analytics funnel (click to sale)
- SEO: metadata + sitemap + robots

## Setup
1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Set secure values in `.env.local`:
- `AUTH_SECRET`
- `OWNER_EMAIL`
- `OWNER_PASSWORD_HASH` (preferred) or `OWNER_PASSWORD` (dev only)
- `OWNER_TOTP_CODE`
- `DATABASE_URL` and `DIRECT_URL` when database is ready

4. Optional DB bootstrap (when PostgreSQL is configured):

```bash
npm run prisma:generate
npm run prisma:push
```

5. Run app:

```bash
npm run dev
```

## Testing
Run static and automated checks:

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
```

## Project Docs
- `IMPLEMENTATION_PLAN.md`
- `DATABASE_BLUEPRINT.md`
- `ANALYTICS_SPEC.md`
- `QA_TEST_PLAN.md`

## Notes
- If database env vars are missing, the app runs in demo mode with sample data.
- Admin credentials are environment-based and should be rotated regularly.
