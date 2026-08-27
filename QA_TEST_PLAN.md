# VERSÉ QA and Testing Plan

## Automated Quality Gates
- Lint: `npm run lint`
- Type safety: `npm run typecheck`
- Unit tests: `npm run test`
- E2E tests: `npm run test:e2e`

## Unit Test Scope
- Financial summary calculations
- Coupon application logic
- WhatsApp URL generation and lead code inclusion

## Integration Test Scope (next step)
- API auth login route
- API sales creation route
- API coupon creation route
- API invoice PDF route

## Playwright E2E Scope
- Public home renders hero and CTA
- Catalog renders products
- Product detail renders WhatsApp button
- Admin login happy path (when env is configured)
- Sales creation in admin (when db is configured)

## Security Checklist
- Admin routes blocked without session
- Admin APIs blocked without session
- Session cookie `httpOnly`
- Session cookie `secure` in production
- Environment variables configured in Vercel

## Pre-Release Checklist
1. Run full test suite
2. Verify analytics event ingestion
3. Verify PDF generation
4. Verify owner-only access in production
5. Verify SEO metadata and sitemap
