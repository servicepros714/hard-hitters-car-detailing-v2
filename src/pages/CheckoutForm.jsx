import { useState } from 'react'
import { ExpressCheckoutElement, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Lock, Tag } from 'lucide-react'
import { createBooking, createPaymentIntent } from '../lib/bookingDb.js'

// Pending card booking, kept for wallets/banks that redirect back to /confirmation.
export const PENDING_KEY = 'hh-pending-booking'

export default function CheckoutForm({ booking, couponApplied, setCouponApplied, finalTotal }) {
  const stripe = useStripe()
  const elements = useElements()
  const navigate = useNavigate()

  const [coupon, setCoupon] = useState('')
  const [processing, setProcessing] = useState(false)
  const [expressReady, setExpressReady] = useState(false)
  const code = couponApplied ? 'PREPAY' : ''

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'PREPAY') {
      setCouponApplied(true)
      toast.success('PREPAY applied: $15 off')
    } else {
      toast.error('Invalid coupon code')
    }
  }

  const done = (res, paid) => navigate('/confirmation', {
    state: { ...booking, bookingId: res.id, total: res.total ?? finalTotal, paid },
  })

  const fail = (err) => {
    // 409: the time was just taken; the Worker's message says whether a payment was refunded.
    toast.error(err.message || 'Payment failed. Please try again.', { duration: 9000 })
    if (err.status === 409) navigate('/book')
  }

  // Card form and Express Checkout buttons (Link, Apple Pay, Google Pay) both end here.
  async function pay(e) {
    e?.preventDefault?.()
    if (!stripe || !elements || processing) return
    setProcessing(true)
    try {
      const { error: submitError } = await elements.submit()
      if (submitError) throw new Error(submitError.message)
      const { clientSecret } = await createPaymentIntent(booking, code)
      try { sessionStorage.setItem(PENDING_KEY, JSON.stringify({ booking, coupon: code })) } catch { /* ignore */ }
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/confirmation`,
          receipt_email: booking.form.email,
          payment_method_data: { billing_details: { name: booking.form.name, email: booking.form.email, phone: booking.form.phone } },
        },
        redirect: 'if_required',
      })
      if (error) throw new Error(error.message)
      if (paymentIntent && ['succeeded', 'processing'].includes(paymentIntent.status)) {
        const res = await createBooking(booking, { paymentIntentId: paymentIntent.id, coupon: code })
        try { sessionStorage.removeItem(PENDING_KEY) } catch { /* ignore */ }
        done(res, true)
      } else {
        throw new Error('Payment was not completed. Please try again.')
      }
    } catch (err) {
      fail(err)
    } finally {
      setProcessing(false)
    }
  }

  async function handlePayLater() {
    setProcessing(true)
    try {
      const res = await createBooking(booking)
      done(res, false)
    } catch (err) {
      fail(err)
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="hh-checkout-grid">
      <form className="hh-checkout-form" onSubmit={pay}>
        <div className="hh-express-wrap">
          <div className={`express${expressReady ? ' is-ready' : ''}`}>
            <ExpressCheckoutElement
              onConfirm={() => pay()}
              onReady={(ev) => setExpressReady(Boolean(ev?.availablePaymentMethods))}
              options={{ buttonHeight: 48 }}
            />
          </div>
          {expressReady && <div className="hh-express-divider"><span>or pay with card</span></div>}
        </div>

        <PaymentElement options={{ layout: 'tabs', defaultValues: { billingDetails: { name: booking.form.name, email: booking.form.email, phone: booking.form.phone } } }} />

        <div className="hh-coupon-row">
          <div className="hh-coupon-input">
            <Tag size={16} />
            <input
              type="text"
              placeholder="Coupon code (PREPAY)"
              value={coupon}
              disabled={couponApplied}
              onChange={(e) => setCoupon(e.target.value)}
            />
          </div>
          <button type="button" className="btn btn-outline" onClick={applyCoupon} disabled={couponApplied}>
            {couponApplied ? 'Applied' : 'Apply'}
          </button>
        </div>

        <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={!stripe || processing}>
          <Lock size={16} /> {processing ? 'Processing…' : `Pay $${finalTotal.toFixed(2)} Now`}
        </button>

        <button type="button" className="hh-pay-later" onClick={handlePayLater} disabled={processing}>
          Reserve now, pay at appointment (${booking.total.toFixed(2)})
        </button>
      </form>

      <aside className="hh-price-bar">
        <h3>Order Summary</h3>
        <div className="hh-price-row"><span>{booking.service}</span><span>${booking.total.toFixed(2)}</span></div>
        {couponApplied && (
          <div className="hh-price-row hh-price-discount"><span>PREPAY coupon</span><span>-$15.00</span></div>
        )}
        <div className="hh-price-row hh-price-total"><span>Total due</span><span>${finalTotal.toFixed(2)}</span></div>
        <div className="hh-price-meta">
          <p>{booking.dateDisplay} · {booking.time}</p>
          <p>{booking.form.vehicle}</p>
        </div>
      </aside>
    </div>
  )
}
