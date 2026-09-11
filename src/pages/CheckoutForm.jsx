import { useState } from 'react'
import {
  CardNumberElement, CardExpiryElement, CardCvcElement,
  ExpressCheckoutElement, useStripe, useElements,
} from '@stripe/react-stripe-js'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Lock, Tag } from 'lucide-react'
import { createBooking, markBookingPaid, markBookingPayLater } from '../lib/bookingDb.js'
import { createPaymentIntent } from '../lib/stripeClient.js'

const CARD_STYLE = {
  style: {
    base: {
      color: '#f5f7f9',
      fontFamily: 'Manrope, sans-serif',
      fontSize: '15px',
      '::placeholder': { color: '#8b9299' },
    },
    invalid: { color: '#e05a5a' },
  },
}

export default function CheckoutForm({ booking }) {
  const stripe = useStripe()
  const elements = useElements()
  const navigate = useNavigate()

  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [processing, setProcessing] = useState(false)

  const discount = couponApplied ? 15 : 0
  const finalTotal = Math.max(booking.total - discount, 0)

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'PREPAY') {
      setCouponApplied(true)
      toast.success('PREPAY applied — $15 off!')
    } else {
      toast.error('Invalid coupon code')
    }
  }

  async function reserveBooking(paymentStatus) {
    return createBooking({
      date: booking.date,
      time: booking.time,
      service: booking.service,
      name: booking.form.name,
      phone: booking.form.phone,
      email: booking.form.email,
      vehicle: booking.form.vehicle,
      address: booking.form.address,
      notes: booking.form.notes,
      payment_status: paymentStatus,
    })
  }

  async function handleCardPayment(e) {
    e.preventDefault()
    if (!stripe || !elements) return
    setProcessing(true)
    try {
      const created = await reserveBooking('Pay Later')
      const bookingId = created?.id

      const { clientSecret } = await createPaymentIntent({
        amountCents: Math.round(finalTotal * 100),
        bookingId,
        email: booking.form.email,
      })

      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardNumberElement),
          billing_details: { name: booking.form.name, email: booking.form.email, phone: booking.form.phone },
        },
      })

      if (error) throw new Error(error.message)

      await markBookingPaid(bookingId, paymentIntent.id)
      navigate('/confirmation', { state: { ...booking, bookingId, total: finalTotal, paid: true } })
    } catch (err) {
      toast.error(err.message || 'Payment failed. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  async function handlePayLater() {
    setProcessing(true)
    try {
      const created = await reserveBooking('Pay Later')
      await markBookingPayLater(created?.id)
      navigate('/confirmation', { state: { ...booking, bookingId: created?.id, total: finalTotal, paid: false } })
    } catch (err) {
      toast.error(err.message || 'Could not reserve your slot. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  async function handleExpressConfirm(event) {
    if (!stripe || !elements) return
    setProcessing(true)
    try {
      const created = await reserveBooking('Pay Later')
      const bookingId = created?.id

      const { clientSecret } = await createPaymentIntent({
        amountCents: Math.round(finalTotal * 100),
        bookingId,
        email: booking.form.email,
      })

      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: { return_url: window.location.origin + '/confirmation' },
        redirect: 'if_required',
      })

      if (error) throw new Error(error.message)

      await markBookingPaid(bookingId, paymentIntent.id)
      navigate('/confirmation', { state: { ...booking, bookingId, total: finalTotal, paid: true } })
    } catch (err) {
      toast.error(err.message || 'Payment failed. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="hh-checkout-grid">
      <form className="hh-checkout-form" onSubmit={handleCardPayment}>
        <div className="hh-express-wrap">
          <ExpressCheckoutElement onConfirm={handleExpressConfirm} />
          <div className="hh-express-divider"><span>or pay with card</span></div>
        </div>

        <label>Card Number
          <div className="hh-card-field"><CardNumberElement options={CARD_STYLE} /></div>
        </label>
        <div className="hh-card-row">
          <label>Expiry
            <div className="hh-card-field"><CardExpiryElement options={CARD_STYLE} /></div>
          </label>
          <label>CVC
            <div className="hh-card-field"><CardCvcElement options={CARD_STYLE} /></div>
          </label>
        </div>

        <div className="hh-coupon-row">
          <div className="hh-coupon-input">
            <Tag size={16} />
            <input
              type="text"
              placeholder="Coupon code (try PREPAY)"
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
          Reserve now, pay at appointment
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
