import { loadStripe } from '@stripe/stripe-js'

let stripePromise
export function getStripe() {
  if (!stripePromise) {
    stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)
  }
  return stripePromise
}

const API_URL = import.meta.env.VITE_API_URL

// Creates a PaymentIntent server-side. amountCents already includes
// any PREPAY coupon discount applied client-side.
export async function createPaymentIntent({ amountCents, bookingId, email }) {
  const res = await fetch(`${API_URL}/api/create-payment-intent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amountCents, bookingId, email }),
  })
  if (!res.ok) throw new Error('Could not start payment')
  return res.json() // { clientSecret }
}
