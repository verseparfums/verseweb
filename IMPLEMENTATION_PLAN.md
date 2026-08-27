# VERSÉ - Master Implementation Plan

## Goal
Build and deliver a production-ready premium perfume catalog platform with:
- Public catalog website (no checkout)
- WhatsApp conversion flow
- Secure private admin (owner-only)
- Product, variants, tags, promos, coupons, stock management
- Manual sales operations for WhatsApp orders
- Accounting, profitability, investment and cash metrics
- PDF invoice-like document generation
- Full analytics and funnel measurement
- QA gates with unit, integration and Playwright E2E tests

## Non-Negotiable Constraints
- Brand visual identity and color system must be respected:
  - Burgundy #35151F
  - Espresso #191313
  - Champagne #C8AD83
  - Cream #F1E9DD
- Currency: COP only
- Single owner admin account
- SEO is first-class from V1
- Free-tier oriented deployment target (Vercel + Supabase)

## Architecture
- Next.js 15 + TypeScript + App Router
- Tailwind CSS + custom design system
- Prisma ORM
- Supabase Postgres + Auth + Storage + RLS
- NextAuth credentials-free model not required (Supabase auth directly)
- Zod validation
- PDF generation with @react-pdf/renderer
- Testing:
  - Vitest (unit)
  - Testing Library (component)
  - Playwright (E2E)

## Delivery Phases

### Phase 1 - Foundation
1. Bootstrap project and strict TypeScript tooling
2. Add design tokens and base layouts
3. Setup Prisma schema and seed
4. Add Supabase-ready env structure
5. Add CI-like local verification scripts

### Phase 2 - Public Experience
1. Home page with premium sections
2. Catalog page (filters, sorting, tags)
3. Product detail page with variants
4. WhatsApp CTA with lead code tracking
5. SEO metadata, sitemap and robots

### Phase 3 - Secure Admin
1. Auth guard and owner-only middleware
2. Dashboard shell
3. Product/variant/tag CRUD
4. Promotions and coupon management
5. Inventory updates

### Phase 4 - Sales + Finance + PDF
1. Manual sales registration flow
2. Coupon application at invoicing stage
3. Profit calculations (margin, net profit)
4. Cash states and pending COD payouts
5. Generate non-fiscal PDF invoice document

### Phase 5 - Analytics
1. Event model and trackers
2. Funnel metrics (view -> WhatsApp click -> sale)
3. Product performance metrics
4. Coupon performance metrics
5. COD pipeline timing metrics

### Phase 6 - QA and Hardening
1. Unit + integration tests for critical business logic
2. Playwright E2E flows for public and admin experiences
3. Accessibility and SEO checks
4. Security checks for protected routes and invalid roles

## Testing and Release Gates
- Type check passes
- Lint passes
- Unit tests pass
- Integration tests pass
- Playwright smoke and critical path pass
- No high severity known issues

## Post-MVP Recommendations
- Add CSV import
- Add recurring customer analytics
- Add optional WhatsApp business API automation
- Add electronic invoicing integration when legally needed
