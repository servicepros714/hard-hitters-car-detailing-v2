// Booking rules, all in California time whatever the visitor's device timezone.
// Must match worker/worker.js: start times 8:00 AM - 5:00 PM every 30 minutes, every day,
// same-day bookings at least 4 hours ahead, up to 90 days out.
const TZ = 'America/Los_Angeles'
export const SLOT_START_MIN = 8 * 60
export const SLOT_END_MIN = 17 * 60
export const SLOT_STEP_MIN = 30
export const LEAD_MINUTES = 240
export const MAX_DAYS_AHEAD = 90

const label = (m) => {
  const h24 = Math.floor(m / 60)
  return `${((h24 + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`
}

export const SLOTS = (() => {
  const out = []
  for (let m = SLOT_START_MIN; m <= SLOT_END_MIN; m += SLOT_STEP_MIN) out.push({ label: label(m), minutes: m })
  return out
})()

export function caNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t) => parts.find((p) => p.type === t).value
  return { date: `${get('year')}-${get('month')}-${get('day')}`, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

// dateKey: 'yyyy-MM-dd'
export function isTooSoon(dateKey, minutes) {
  const now = caNow()
  if (dateKey < now.date) return true
  return dateKey === now.date && minutes < now.minutes + LEAD_MINUTES
}

export const hasOpenSlots = (dateKey) => SLOTS.some((s) => !isTooSoon(dateKey, s.minutes))
