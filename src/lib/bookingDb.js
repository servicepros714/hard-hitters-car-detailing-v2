// Worker API client for Hard Hitters Car Detailing (Cypress)
// Source-scoped against the shared `detailing-bookings` D1 database.
import { BUSINESS } from './businessInfo.js'

const API_URL = import.meta.env.VITE_API_URL

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `Request failed (${res.status})`)
  }
  const contentType = res.headers.get('content-type') || ''
  return contentType.includes('application/json') ? res.json() : null
}

// Returns array of booked time strings for a given date (source-scoped)
export async function getBookedSlots(date) {
  const data = await request(`/api/bookings/slots?date=${encodeURIComponent(date)}&source=${BUSINESS.source}`)
  return data?.booked || []
}

// Creates a new booking (status defaults to Pending on the Worker)
export async function createBooking(payload) {
  return request('/api/bookings', {
    method: 'POST',
    body: JSON.stringify({ ...payload, source: BUSINESS.source }),
  })
}

// Marks a booking's payment_status after successful Stripe confirmation
export async function markBookingPaid(bookingId, paymentIntentId) {
  return request(`/api/bookings/${bookingId}/payment`, {
    method: 'PATCH',
    body: JSON.stringify({ payment_status: 'Paid', payment_intent: paymentIntentId }),
  })
}

export async function markBookingPayLater(bookingId) {
  return request(`/api/bookings/${bookingId}/payment`, {
    method: 'PATCH',
    body: JSON.stringify({ payment_status: 'Pay Later' }),
  })
}
