// Worker API client for Hard Hitters Car Detailing (Cypress). The Worker (worker/worker.js) prices
// every booking from the service ids, and saves a card booking as Paid only after it has checked
// the PaymentIntent with Stripe (status, amount, services, date and time).
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  let data = {}
  try { data = await res.json() } catch { /* empty body */ }
  if (!res.ok) {
    // Worker errors look like { error: 'message', code: 'slot_taken' | 'slot_taken_refunded' | ... }
    const err = new Error(data.error || `Request failed (${res.status})`)
    err.status = res.status
    err.code = data.code
    throw err
  }
  return data
}

export const serviceIds = ({ serviceId, addExterior }) => [serviceId, ...(addExterior ? ['exterior'] : [])]

// Booked start times ("9:00 AM", ...) for one date
export async function getBookedSlots(date) {
  const d = encodeURIComponent(date)
  const data = await request(`/api/availability?start=${d}&end=${d}`)
  return (data.booked && data.booked[date]) || []
}

// -> { clientSecret, paymentIntentId, amount }
export function createPaymentIntent(b, coupon) {
  return request('/api/create-payment-intent', {
    method: 'POST',
    body: JSON.stringify({ services: serviceIds(b), coupon: coupon || '', date: b.date, time: b.time, name: b.form.name, email: b.form.email }),
  })
}

// -> { id, payment_status, total }
export function createBooking(b, { paymentIntentId, coupon } = {}) {
  return request('/api/bookings', {
    method: 'POST',
    body: JSON.stringify({
      services: serviceIds(b),
      date: b.date,
      time: b.time,
      name: b.form.name,
      phone: b.form.phone,
      email: b.form.email,
      vehicle: b.form.vehicle,
      address: b.form.address,
      notes: b.form.notes || '',
      coupon: coupon || '',
      payLater: !paymentIntentId,
      paymentIntentId: paymentIntentId || undefined,
    }),
  })
}
