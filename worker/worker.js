/**
 * Hard Hitters Car Detailing (Cypress) — Cloudflare Worker
 * Source tag: hard-hitters-cypress   Booking prefix: HH-
 *
 * Shares the `detailing-bookings` D1 database with the rest of the
 * Service Pros portfolio. All queries are scoped by `source` so this
 * Worker never sees or affects other sites' bookings.
 *
 * Bindings expected (configure in the Cloudflare dashboard):
 *   DB                 - D1 binding to `detailing-bookings`
 *   STRIPE_SECRET_KEY  - Worker secret
 */

const SOURCE = 'hard-hitters-cypress'
const PREFIX = 'HH-'

// Fields the admin dashboard (and this site) are allowed to PATCH.
const PATCHABLE = new Set([
  'status',
  'payment_status',
  'reschedule_date',
  'reschedule_time',
  'original_date',
  'original_time',
  'notes2',
])

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PATCH,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  })
}

function newBookingId() {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase()
  return `${PREFIX}${Date.now().toString(36).toUpperCase()}${rand}`
}

// 30-minute slots, 8:00 AM - 5:30 PM (matches the booking flow's TimeStep)
function allSlots() {
  const slots = []
  let h = 8, m = 0
  while (h < 17 || (h === 17 && m <= 30)) {
    const hour12 = h % 12 === 0 ? 12 : h % 12
    const ampm = h < 12 ? 'AM' : 'PM'
    slots.push(`${hour12}:${m === 0 ? '00' : '30'} ${ampm}`)
    m += 30
    if (m === 60) { m = 0; h += 1 }
  }
  return slots
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const { pathname } = url

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: CORS_HEADERS })
    }

    try {
      // Ensure schema exists (safe no-op after first run)
      await env.DB.exec(`CREATE TABLE IF NOT EXISTS bookings (
        id TEXT PRIMARY KEY, date TEXT NOT NULL, time TEXT NOT NULL, service TEXT NOT NULL,
        name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL, vehicle TEXT, address TEXT,
        notes TEXT, source TEXT NOT NULL, created_at TEXT NOT NULL, status TEXT DEFAULT 'Pending',
        reschedule_date TEXT, reschedule_time TEXT, notes2 TEXT, original_date TEXT, original_time TEXT,
        payment_status TEXT DEFAULT 'Pay Later')`)

      // GET /api/bookings/slots?date=YYYY-MM-DD&source=hard-hitters-cypress
      if (pathname === '/api/bookings/slots' && request.method === 'GET') {
        const date = url.searchParams.get('date')
        const source = url.searchParams.get('source') || SOURCE
        if (!date) return json({ error: 'date is required' }, 400)

        const { results } = await env.DB.prepare(
          `SELECT time FROM bookings WHERE date = ? AND source = ? AND status != 'Cancelled'`
        ).bind(date, source).all()

        return json({ booked: results.map(r => r.time), allSlots: allSlots() })
      }

      // POST /api/bookings  -> create a new booking (source-scoped)
      if (pathname === '/api/bookings' && request.method === 'POST') {
        const body = await request.json()
        const required = ['date', 'time', 'service', 'name', 'phone', 'email', 'address', 'vehicle']
        for (const field of required) {
          if (!body[field]) return json({ error: `${field} is required` }, 400)
        }

        // Prevent double-booking within this site's source scope
        const existing = await env.DB.prepare(
          `SELECT id FROM bookings WHERE date = ? AND time = ? AND source = ? AND status != 'Cancelled'`
        ).bind(body.date, body.time, SOURCE).first()
        if (existing) return json({ error: 'That time slot was just booked. Please pick another.' }, 409)

        const id = newBookingId()
        const createdAt = new Date().toISOString()

        await env.DB.prepare(
          `INSERT INTO bookings
            (id, date, time, service, name, phone, email, vehicle, address, notes, source, created_at, status, payment_status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?)`
        ).bind(
          id, body.date, body.time, body.service, body.name, body.phone, body.email,
          body.vehicle, body.address, body.notes || '', SOURCE, createdAt,
          body.payment_status || 'Pay Later'
        ).run()

        return json({ id, status: 'Pending' }, 201)
      }

      // PATCH /api/bookings/:id/payment -> convenience endpoint for checkout
      const paymentMatch = pathname.match(/^\/api\/bookings\/([^/]+)\/payment$/)
      if (paymentMatch && request.method === 'PATCH') {
        const id = paymentMatch[1]
        const body = await request.json()
        const paymentStatus = body.payment_status === 'Paid' ? 'Paid' : 'Pay Later'

        await env.DB.prepare(
          `UPDATE bookings SET payment_status = ?, status = CASE WHEN ? = 'Paid' THEN 'Confirmed' ELSE status END
           WHERE id = ? AND source = ?`
        ).bind(paymentStatus, paymentStatus, id, SOURCE).run()

        return json({ id, payment_status: paymentStatus })
      }

      // PATCH /api/bookings/:id -> general admin-dashboard-compatible update
      const genericMatch = pathname.match(/^\/api\/bookings\/([^/]+)$/)
      if (genericMatch && request.method === 'PATCH') {
        const id = genericMatch[1]
        const body = await request.json()

        const fields = Object.keys(body).filter(k => PATCHABLE.has(k))
        if (fields.length === 0) return json({ error: 'No patchable fields provided' }, 400)

        const setClause = fields.map(f => `${f} = ?`).join(', ')
        const values = fields.map(f => body[f])
        await env.DB.prepare(
          `UPDATE bookings SET ${setClause} WHERE id = ? AND source = ?`
        ).bind(...values, id, SOURCE).run()

        return json({ id, updated: fields })
      }

      // GET /api/bookings -> list this site's bookings (used by admin dashboard source view)
      if (pathname === '/api/bookings' && request.method === 'GET') {
        const { results } = await env.DB.prepare(
          `SELECT * FROM bookings WHERE source = ? ORDER BY date DESC, time DESC LIMIT 200`
        ).bind(SOURCE).all()
        return json({ bookings: results })
      }

      // POST /api/create-payment-intent -> Stripe PaymentIntent
      if (pathname === '/api/create-payment-intent' && request.method === 'POST') {
        const { amountCents, email } = await request.json()
        if (!amountCents || amountCents < 50) return json({ error: 'Invalid amount' }, 400)

        const params = new URLSearchParams({
          amount: String(amountCents),
          currency: 'usd',
          'automatic_payment_methods[enabled]': 'true',
          receipt_email: email || '',
          'metadata[source]': SOURCE,
        })

        const stripeRes = await fetch('https://api.stripe.com/v1/payment_intents', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: params,
        })

        const data = await stripeRes.json()
        if (!stripeRes.ok) return json({ error: data.error?.message || 'Stripe error' }, 500)

        return json({ clientSecret: data.client_secret })
      }

      return json({ error: 'Not found' }, 404)
    } catch (err) {
      return json({ error: err.message || 'Server error' }, 500)
    }
  },
}