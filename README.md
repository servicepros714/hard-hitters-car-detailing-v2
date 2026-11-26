# Hard Hitters Car Detailing — Cypress, CA

Mobile car detailing site (https://hardhitterscardetailingcypress.site) with SEO landing pages, online
booking (Cloudflare Worker + shared D1) and Stripe payments.

| Item | Value |
|---|---|
| Phone | (562) 526-0958 |
| Cloudflare account | Austin80565 (`192b5fddc0dcdc17ef01354c4ec6f89a`) |
| Pages project | `hard-hitters-car-detailing-v2` (production branch `main`) |
| Worker | `hard-hitters-car-detailing-v2` → https://hard-hitters-car-detailing-v2.austin80565.workers.dev |
| D1 database | `detailing-bookings` (shared; rows scoped by `source`) |
| D1 source tag | `hardhitters-cypress` |
| Booking ID prefix | `HHCD-` |
| Hours | Every day, start times 8 AM – 5 PM, 4-hour lead time, 90 days ahead |

## Build

```bash
npm install
npm run build   # vite build → SSR build → scripts/prerender.js
```

`scripts/prerender.js` writes static HTML for every route in `ROUTES` (src/lib/seo.js), injects
the head tags and schema, writes `dist/sitemap.xml` and fails the build if a title is over 60
or a description over 160 characters. `/book`, `/checkout` and `/confirmation` ship head tags
only (they use the date, localStorage and Stripe). `dist/404.html` is served by Pages for
unknown URLs. There is no `public/_redirects` (it would hide the prerendered pages).
`public/_headers` keeps `*.pages.dev` out of search results.

## Where things live

| What | File |
|---|---|
| Business facts, services, FAQ, reviews, Google profile | `src/lib/businessInfo.js` |
| Booking rules (slots, 4-hour lead, 90 days, California time) | `src/lib/slots.js` (must match the Worker) |
| Service and place pages (data) | `src/lib/pages.js` |
| Landing page template | `src/pages/Landing.jsx` |
| Head tags, schema, route list | `src/lib/seo.js` |
| Home sections (services, gallery, why us, areas, reviews, FAQ, CTA) | `src/components/` |
| Link chips to service / place pages | `src/components/LinkChips.jsx` |
| SEO styles | `src/seo.css` |
| Booking API client (maps the booking draft to the Worker API) | `src/lib/bookingDb.js` |
| Worker | `worker/worker.js`, `worker/wrangler.jsonc` |

**Reviews:** add real Google reviews to `REVIEWS` in `src/lib/businessInfo.js`
(`{ name: 'First L.', text: '...' }`). The section and its menu link appear once the list has
entries. Set `GOOGLE_PROFILE_URL` (schema `sameAs`) and `GOOGLE_RATING` when known.

**Photos:** `public/images/` (real Hard Hitters jobs, confirmed by the owner; resized to WebP). The share image is `public/og-image.jpg` (1200×630).

## Worker

```bash
npx wrangler deploy --config worker/wrangler.jsonc
npx wrangler secret put STRIPE_SECRET_KEY --config worker/wrangler.jsonc
npx wrangler secret put GHL_WEBHOOK_URL   --config worker/wrangler.jsonc
npx wrangler secret put ADMIN_TOKEN       --config worker/wrangler.jsonc   # optional; admin routes stay closed without it
```

Routes: `GET /api/health`, `GET /api/availability?start=&end=`,
`POST /api/create-payment-intent`, `POST /api/bookings`, admin `GET /api/bookings` and
`PATCH /api/bookings/<id>` (Bearer `ADMIN_TOKEN`).
A card booking is saved as Paid only after the Worker checks the PaymentIntent with Stripe
(status, amount, services, date and time). If the slot was taken meanwhile, the payment is
refunded automatically. This D1 has no PaymentIntent column, so the total, coupon and
PaymentIntent id go in `notes` (`Total $235 | Coupon PREPAY | Stripe pi_...`). Each new booking sends one `booking_confirmed`
event to GHL.

## Deploy

```bash
npm run build
npx wrangler pages deploy dist --project-name hard-hitters-car-detailing-v2 --branch main
```

Stripe: the publishable key in `.env.local` is public. Add the domain under Stripe → Settings →
Payment method domains so Apple Pay / Google Pay / Link show up.

Checkout uses Stripe deferred mode: the PaymentIntent is created only when the customer pays (after
`elements.submit()`), then `confirmPayment` runs and the booking is saved with the PaymentIntent id. A
wallet or bank that redirects back lands on `/confirmation?payment_intent=...`, which saves the pending
booking from sessionStorage.
