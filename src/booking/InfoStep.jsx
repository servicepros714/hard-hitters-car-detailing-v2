import './BookingSteps.css'

function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 10)
  const len = digits.length
  if (len === 0) return ''
  if (len < 4) return `(${digits}`
  if (len < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

export default function InfoStep({ form, onChange, serviceLabel }) {
  const handle = (field) => (e) => {
    const value = field === 'phone' ? formatPhone(e.target.value) : e.target.value
    onChange({ ...form, [field]: value })
  }

  return (
    <div className="hh-step">
      <h2 className="hh-step-title">Your info</h2>
      <p className="hh-step-sub">Last step before checkout — we'll text/email your confirmation.</p>

      <div className="hh-info-form">
        <label>
          Full Name
          <input type="text" value={form.name} onChange={handle('name')} placeholder="Jordan Ramirez" required />
        </label>

        <label>
          Phone
          <div className="hh-phone-input">
            <img src="https://flagcdn.com/w20/us.png" alt="US flag" />
            <span>+1</span>
            <input type="tel" inputMode="numeric" value={form.phone} onChange={handle('phone')} placeholder="(555) 123-4567" required />
          </div>
        </label>

        <label>
          Email
          <input type="email" value={form.email} onChange={handle('email')} placeholder="you@email.com" required />
        </label>

        <label>
          Service Address
          <input type="text" value={form.address} onChange={handle('address')} placeholder="Street, City, ZIP" required />
        </label>

        <label>
          Vehicle (Year / Make / Model)
          <input type="text" value={form.vehicle} onChange={handle('vehicle')} placeholder="2022 Dodge Durango" required />
        </label>

        <label>
          Notes <span className="hh-optional">(optional)</span>
          <textarea rows={3} value={form.notes} onChange={handle('notes')} placeholder="Gate code, parking notes, problem areas…" />
        </label>
      </div>
    </div>
  )
}
