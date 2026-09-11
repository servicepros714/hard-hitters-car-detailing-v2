# Hard Hitters Car Detailing — Cypress

Mobile auto-detailing booking site built on the shared Service Pros stack
(Vite + React 18, Cloudflare Pages/Workers/D1, Stripe).

## Identity (does not repeat any existing portfolio site)
- **Palette (from logo):** Charcoal Black `#101317`, Steel Blue `#2B9FE0`, Ice Blue `#6FD0F5`, Chrome `#C9CFD6`, Off-White `#EEF1F4`
- **Fonts:** Anton (display/headlines), Manrope (body), Rajdhani (accent/eyebrows/badges/nav)
- **Nav:** asymmetric split bar (logo left, links center, phone + CTA right) with a fullscreen dark takeover menu on mobile
- **Hero:** diagonal split-screen — bold Anton headline on a clipped charcoal panel, foam-wash photo on the right with a floating stat card
- **Gallery:** asymmetric photo-grid mosaic (not the before/after slider used on Sleek Finish)
- **Source tag:** `hard-hitters-cypress` · **Booking prefix:** `HH-`

## Local development
```bash
npm install
npm run dev
```

## Environment variables (`.env.local`, committed per convention)
```
VITE_API_URL=https://hard-hitters-detailing-worker.austin80565.workers.dev
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_or_test_...
```

## Deploying (you own this part — Service Pros infra convention)
1. **GitHub repo:** push this folder to a new repo.
2. **GitHub Secrets:** add `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `VITE_STRIPE_PUBLISHABLE_KEY`.
3. **Cloudflare Pages:** connect the repo (or let `deploy.yml` push via the Pages GitHub Action). Build command `npm run build`, output `dist`.
4. **Cloudflare Worker:** create `hard-hitters-detailing-worker` manually in the dashboard, paste in `worker/worker.js`, bind the shared `detailing-bookings` D1 database, and set `STRIPE_SECRET_KEY` as a Worker secret.
5. **D1 schema:** `worker/schema.sql` is safe to run against the shared database — it only uses `CREATE TABLE IF NOT EXISTS`.
6. **DNS + Apple Pay domain verification:** handled directly in Cloudflare/Stripe dashboards as usual.
7. Confirm Stripe **Link** is enabled for whichever mode (test/live) you're testing in — the Link button in `ExpressCheckoutElement` only shows when Link is on for that mode.

## What's included
- 4-step booking flow (Service → Date → Time → Your Info) with sticky mobile Continue/Back bar
- Mobile sticky action bar (Call Now / Book Online), hidden on `/book`, `/checkout`, `/confirmation`
- Real Stripe card confirmation + `ExpressCheckoutElement` (Link/Apple Pay/Google Pay) + `PREPAY` $15 coupon + price bar + Pay Later
- Worker API (`worker/worker.js`) source-scoped to `hard-hitters-cypress`, PATCHABLE set includes reschedule fields for admin-dashboard compatibility
- Fully responsive, dark-themed, distinct visual identity per the master build spec
