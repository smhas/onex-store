# OneX Store
A working-source MVP for a Pakistan electronics shop. Not a certified production release.

## Local setup
Install Node.js 22 and PostgreSQL. Create a database named `onex`, copy `.env.example` to `.env`, and replace all values with your own credentials. Generate a session secret using `openssl rand -hex 32`. Run:

```sh
npm install
npm run db:push
node --env-file=.env prisma/seed.mjs
npm run dev
```
Open http://localhost:3000 and /admin. Sign in with your configured admin email/password. Set bank instructions in the dashboard to enable bank transfer. Sample product illustrations and prices are fictional. Seed is non-destructive and does not reset existing admin passwords.

## Vercel
Push the source to a private Git repository, import it into Vercel as Next.js, provision a managed PostgreSQL database, configure DATABASE_URL and SESSION_SECRET in Vercel, and run schema setup and seed against that database from a trusted local machine before deploying. Use a provider-supported pooled database URL for runtime and a direct connection for schema operations if required. Build command: npm run build. Never commit .env or expose admin credentials. Use a staging database first. For subsequent schema changes use reviewed Prisma migrations rather than db push. No deployment has been performed.

## Implemented source
Catalogue search and category filtering, product pages, persistent browser cart, guest checkout, COD, configurable manual bank transfer, server-side pricing, transactional inventory decrement, order creation, admin login, product creation/editing/unpublishing, stock management, order state transitions, cancellation restocking, manual payment recording, dashboard counts, store settings and audit entries.

## Not implemented / launch blockers
JazzCash, Easypaisa and card gateway integrations are not implemented; no payment is simulated. Obtain merchant accounts and implement provider-specific signed requests, callback verification, idempotency, reconciliation and refunds before enabling. Multi-currency, customer accounts, wishlist, reviews, comparison, coupons, courier APIs, email, Redis, S3 uploads, staff roles, variants, warranty/serial tracking and advanced analytics are not implemented. Images are local illustrative SVGs, not product photographs. Authentication uses custom signed cookies instead of Auth.js; styling uses CSS instead of Tailwind/shadcn. Add distributed rate limits, MFA, idempotent checkout, payment/refund controls, database migration history, pagination, monitoring, backups, privacy/legal pages and independent security review before public launch. Do not treat this as PCI-certified or production-ready. All prices are integer PKR; no tax calculation is included.

## Verification
`npm test` runs five dependency-free money validation tests. All passed in the authoring environment. Dependency installation was blocked by missing offline npm cache, so TypeScript compilation, Next.js build, Prisma validation and database/browser integration tests have not been run. No lockfile is included; generate and commit one after successful installation. Check dependency security advisories before deploying.

Manual acceptance checks after installation: sign in with correct and incorrect credentials; verify unauthorized admin mutations fail; create/edit/hide products; search/filter; place COD order; verify total and stock; try ordering more than stock; cancel order and verify stock restored exactly once; enable bank transfer and check instructions; verify order transitions and audit log; test mobile layout. Test concurrent checkout and duplicate submissions before launch.
