import { useNavigate } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { SERVICES } from '../lib/businessInfo.js'
import { ServiceChips } from './LinkChips.jsx'
import './ServicesSection.css'

export default function ServicesSection({ title = 'Pick your knockout package.', showLinks = true }) {
  const navigate = useNavigate()
  return (
    <section className="section hh-services" id="services">
      <div className="container">
        <div className="hh-services-head">
          <span className="eyebrow">OUR LINEUP</span>
          <h2 className="hh-services-title">{title}</h2>
          <p className="hh-services-desc">
            Every detail starts with the same hard-hitting attention. Choose the
            level of clean your vehicle needs, and add the exterior wash for a
            complete inside-and-out finish. Same price for every vehicle size.
          </p>
        </div>

        <div className="hh-services-grid">
          {SERVICES.map(s => (
            <div key={s.id} className={`hh-service-card ${s.popular ? 'is-popular' : ''}`}>
              {s.popular && <div className="hh-service-badge">Most Complete</div>}
              <h3>{s.name}</h3>
              <p className="hh-service-tagline">{s.tagline}{s.duration ? ` · about ${s.duration}` : ''}{s.addOn ? ' · add to Basic or Premium' : ''}</p>
              <div className="hh-service-price">
                <span>{s.addOn ? '+' : ''}${s.price}</span>
                {s.addOn && <em>add-on</em>}
              </div>
              <ul>
                {s.features.map(f => (
                  <li key={f}><Check size={16} /> {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {showLinks && (
          <div className="hh-pkg-links">
            <span className="eyebrow">COMPARE IN DETAIL</span>
            <ServiceChips />
          </div>
        )}
        <div className="hh-services-cta">
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/book')}>
            Book Now <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
