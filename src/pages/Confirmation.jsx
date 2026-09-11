import { useEffect } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { CheckCircle2, Calendar, Clock, MapPin, Car } from 'lucide-react'
import { BUSINESS } from '../lib/businessInfo.js'
import './Confirmation.css'

export default function Confirmation() {
  const location = useLocation()
  const navigate = useNavigate()
  const booking = location.state

  useEffect(() => {
    if (!booking) navigate('/')
  }, [booking, navigate])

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
          A confirmation was sent to {booking.form?.email}. Need to reschedule?
          Call us at <a href={`tel:${BUSINESS.phoneRaw}`}>{BUSINESS.phoneDisplay}</a>.
        </p>

        <Link to="/" className="btn btn-outline">Back to Home</Link>
      </div>
    </div>
  )
}
