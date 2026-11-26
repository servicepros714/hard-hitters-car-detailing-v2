import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Elements } from '@stripe/react-stripe-js'
import { getStripe } from '../lib/stripeClient.js'
import CheckoutForm from './CheckoutForm.jsx'
import './Checkout.css'

export default function Checkout() {
  const location = useLocation()
  const navigate = useNavigate()
  const booking = location.state
  const [stripePromise] = useState(getStripe)
  const [couponApplied, setCouponApplied] = useState(false)

  useEffect(() => {
    if (!booking) navigate('/book')
  }, [booking, navigate])

  if (!booking) return null
  const finalTotal = Math.max(booking.total - (couponApplied ? 15 : 0), 0)

  return (
    <div className="hh-checkout-page">
      <div className="container">
        <h1 className="hh-checkout-title">Secure Checkout</h1>
        <p className="hh-checkout-sub">You're booking {booking.service} for {booking.dateDisplay} at {booking.time}.</p>

        <Elements
          key={finalTotal}
          stripe={stripePromise}
          options={{ mode: 'payment', amount: finalTotal * 100, currency: 'usd', appearance: { theme: 'night', variables: { colorPrimary: '#2b9fe0', colorBackground: '#20252b', fontFamily: 'Manrope, sans-serif' } } }}
        >
          <CheckoutForm booking={booking} couponApplied={couponApplied} setCouponApplied={setCouponApplied} finalTotal={finalTotal} />
        </Elements>
      </div>
    </div>
  )
}
