import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams, Link } from 'react-router-dom'
import { CheckCircle2, Calendar, Clock, MapPin, Car } from 'lucide-react'
import { BUSINESS } from '../lib/businessInfo.js'
import { createBooking } from '../lib/bookingDb.js'
import { PENDING_KEY } from './CheckoutForm.jsx'
import './Confirmation.css'

export default function Confirmation() {
  const location = useLocation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [booking, setBooking] = useState(location.state || null)
  const [error, setError] = useState('')
  const started = useRef(false)

  // Wallets and banks that redirect back land here with ?payment_intent=...: save the booking now.
  const returnedPi = params.get('payment_intent')
  useEffect(() => {
    if (booking) return
    if (!returnedPi) { navigate('/'); return }
    if (started.current) return
    started.current = true
    if (params.get('redirect_status') !== 'succeeded') { setError('Your payment was not completed.'); return }
    let pending = null
    try { pending = JSON.parse(sessionStorage.getItem(PENDING_KEY) || 'null') } catch { /* ignore */ }
    if (!pending) { setError(`We received your payment. Please call ${BUSINESS.phoneDisplay} to confirm your time.`); return }
    createBooking(pending.booking, { paymentIntentId: returnedPi, coupon: pending.coupon })
      .then((res) => {
        try { sessionStorage.removeItem(PENDING_KEY) } catch { /* ignore */ }
        setBooking({ ...pending.booking, bookingId: res.id, total: res.total, paid: true })
      })
      .catch((e) => setError(e.message || `Please call ${BUSINESS.phoneDisplay} to confirm your booking.`))
  }, [booking, returnedPi, params, navigate])

  if (error) {
    return (
      <div className="hh-confirm-page">
        <div className="container hh-confirm-card">
          <h1>Almost there</h1>
          <p className="hh-confirm-sub">{error}</p>
          <Link to="/" className="btn btn-outline">Back to Home</Link>
        </div>
      </div>
    )
  }
  if (!booking) return null

  return (
    <div className="hh-confirm-page">
      <div className="container hh-confirm-card">
        <CheckCircle2 size={56} className="hh-confirm-icon" />
        <h1>You're booked!</h1>
        <p className="hh-confirm-sub">
          {booking.paid
            ? "Payment received — we'll see you at your appointment."
            : "Your slot is reserved — payment will be collected at your appointment."}
        </p>

        {booking.bookingId && (
          <div className="hh-confirm-id">Confirmation #{booking.bookingId}</div>
        )}

        <div className="hh-confirm-details">
          <div><Calendar size={18} /> {booking.dateDisplay}</div>
          <div><Clock size={18} /> {booking.time}</div>
          <div><Car size={18} /> {booking.service}</div>
          <div><MapPin size={18} /> {booking.form?.address}</div>
        </div>

        <div className="hh-confirm-total">
          <span>{booking.paid ? 'Amount Paid' : 'Amount Due'}</span>
          <strong>${Number(booking.total).toFixed(2)}</strong>
        </div>

        <p className="hh-confirm-note">
          Need to reschedule? Call us at <a href={`tel:${BUSINESS.phoneRaw}`}>{BUSINESS.phoneDisplay}</a>.
        </p>

        <Link to="/" className="btn btn-outline">Back to Home</Link>
      </div>
    </div>
  )
}
