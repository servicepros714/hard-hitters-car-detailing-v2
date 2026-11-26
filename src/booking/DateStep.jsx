import { useMemo, useState } from 'react'
import {
  addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval,
  getDay, format, isSameDay, isSameMonth, isToday, startOfDay, isBefore,
} from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { caNow, hasOpenSlots, MAX_DAYS_AHEAD } from '../lib/slots.js'
import './BookingSteps.css'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function DateStep({ selectedDate, onSelect }) {
  // Today in California, as a local date at midnight.
  const today = useMemo(() => { const [y, m, d] = caNow().date.split('-').map(Number); return new Date(y, m - 1, d) }, [])
  const lastDay = useMemo(() => new Date(today.getFullYear(), today.getMonth(), today.getDate() + MAX_DAYS_AHEAD), [today])
  const [viewMonth, setViewMonth] = useState(startOfMonth(today))

  const maxMonth = useMemo(() => startOfMonth(lastDay), [lastDay])

  const days = useMemo(() => {
    const start = startOfMonth(viewMonth)
    const end = endOfMonth(viewMonth)
    return eachDayOfInterval({ start, end })
  }, [viewMonth])

  const leadingBlanks = getDay(startOfMonth(viewMonth))

  const canGoPrev = viewMonth > startOfMonth(today)
  const canGoNext = viewMonth < maxMonth

  return (
    <div className="hh-step">
      <h2 className="hh-step-title">Pick a date</h2>
      <p className="hh-step-sub">Open every day. Availability shown in Pacific Time, up to {MAX_DAYS_AHEAD} days ahead.</p>

      <div className="hh-calendar">
        <div className="hh-calendar-header">
          <button
            type="button"
            className="hh-calendar-nav"
            onClick={() => setViewMonth(m => subMonths(m, 1))}
            disabled={!canGoPrev}
            aria-label="Previous month"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="hh-calendar-month">{format(viewMonth, 'MMMM yyyy')}</span>
          <button
            type="button"
            className="hh-calendar-nav"
            onClick={() => setViewMonth(m => addMonths(m, 1))}
            disabled={!canGoNext}
            aria-label="Next month"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="hh-calendar-weekdays">
          {WEEKDAYS.map(d => <span key={d}>{d}</span>)}
        </div>

        <div className="hh-calendar-grid">
          {Array.from({ length: leadingBlanks }).map((_, i) => (
            <div key={`blank-${i}`} className="hh-calendar-blank" />
          ))}
          {days.map(day => {
            const isPast = isBefore(day, today)
            const tooFar = isBefore(lastDay, day)
            const disabled = isPast || tooFar || !hasOpenSlots(format(day, 'yyyy-MM-dd'))
            const selected = selectedDate && isSameDay(day, selectedDate)
            const todayFlag = isToday(day)

            return (
              <button
                type="button"
                key={day.toISOString()}
                disabled={disabled}
                className={[
                  'hh-calendar-cell',
                  selected ? 'is-selected' : '',
                  disabled ? 'is-disabled' : '',
                  todayFlag && !selected ? 'is-today' : '',
                ].join(' ').trim()}
                onClick={() => onSelect(day)}
              >
                {format(day, 'd')}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}