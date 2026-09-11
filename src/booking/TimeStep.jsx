import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import { getBookedSlots } from '../lib/bookingDb.js'
import './BookingSteps.css'

function buildSlots() {
  // 30-minute slots, 8:00 AM through 5:30 PM inclusive (20 slots)
  const slots = []
  let h = 8, m = 0
  while (h < 17 || (h === 17 && m <= 30)) {
    slots.push(format(new Date(2000, 0, 1, h, m), 'h:mm a'))
    m += 30
    if (m === 60) { m = 0; h += 1 }
  }
  return slots
}

const ALL_SLOTS = buildSlots()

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
        {format(date, 'EEEE, MMMM d')} · 30-minute appointment slots
      </p>

      {loading ? (
        <p className="hh-step-loading">Checking availability…</p>
      ) : (
        <div className="hh-time-grid">
          {ALL_SLOTS.map(slot => {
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