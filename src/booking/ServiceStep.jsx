import { Check } from 'lucide-react'
import { SERVICES } from '../lib/businessInfo.js'
import './BookingSteps.css'

export default function ServiceStep({ selectedId, onSelect }) {
  const mainServices = SERVICES.filter(s => !s.addOn)

  return (
    <div className="hh-step">
      <h2 className="hh-step-title">Choose your service</h2>
      <p className="hh-step-sub">Pick the package that fits your vehicle's needs.</p>

      <div className="hh-step-services">
        {mainServices.map(s => (
          <button
            type="button"
            key={s.id}
            className={`hh-step-service-card ${selectedId === s.id ? 'is-selected' : ''}`}
            onClick={() => onSelect(s.id)}
          >
            {s.popular && <span className="hh-step-badge">Most Complete</span>}
            <h3>{s.name}</h3>
            <span className="hh-step-price">${s.price}</span>
            <p>{s.tagline}</p>
            <ul>
              {s.features.map(f => <li key={f}><Check size={14} /> {f}</li>)}
            </ul>
          </button>
        ))}
      </div>
    </div>
  )
}