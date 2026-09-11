import { Check } from 'lucide-react'
import { SERVICES } from '../lib/businessInfo.js'
import './BookingSteps.css'

export default function AddOnStep({ selected, onToggle }) {
  const exterior = SERVICES.find(s => s.addOn)

  return (
    <div className="hh-step">
      <h2 className="hh-step-title">Add an exterior wash?</h2>
      <p className="hh-step-sub">
        Optional — add a full hand wash &amp; shine to your detail. Leave it off to continue with interior only.
      </p>

      <button
        type="button"
        className={`hh-addon-card ${selected ? 'is-selected' : ''}`}
        onClick={onToggle}
      >
        <span className="hh-addon-check">
          {selected && <Check size={14} />}
        </span>
        <span className="hh-addon-info">
          <strong>Add Exterior Wash</strong>
          <span>Hand wash, rims, tire shine, door jambs &amp; spot-free dry.</span>
        </span>
        <span className="hh-addon-price">+${exterior.price}</span>
      </button>
    </div>
  )
}