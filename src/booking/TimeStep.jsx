import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import { getBookedSlots } from '../lib/bookingDb.js'
import { SLOTS, isTooSoon } from '../lib/slots.js'
import './BookingSteps.css'

export default function TimeStep({ date, selectedTime, onSelect }) {
  const [booked, setBooked] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    getBookedSlots(format(date, 'yyyy-MM-dd'))
      .then(res => { if (active) setBooked(res) })
      .catch(() => { toast.error('Could not load availability — showing all slots open.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [date])

  return (
    <div className="hh-step">
      <h2 className="hh-step-title">Pick a time</h2>
      <p className="hh-step-sub">
        {format(date, 'EEEE, MMMM d')} · start times 8 AM – 5 PM, Pacific Time
      </p>

      {loading ? (
        <p className="hh-step-loading">Checking availability…</p>
      ) : (
        <div className="hh-time-grid">
          {SLOTS.filter((s) => !isTooSoon(format(date, 'yyyy-MM-dd'), s.minutes)).map(({ label: slot }) => {
            const isBooked = booked.includes(slot)
            const isSelected = selectedTime === slot
            return (
              <button
                type="button"
                key={slot}
                disabled={isBooked}
                className={`hh-time-cell ${isSelected ? 'is-selected' : ''} ${isBooked ? 'is-booked' : ''}`}
                onClick={() => onSelect(slot)}
              >
                {slot}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}