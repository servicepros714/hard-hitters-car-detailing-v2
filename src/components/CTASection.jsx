import { useNavigate } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { BUSINESS } from '../lib/businessInfo.js'
import './CTASection.css'

export default function CTASection({ place }) {
  const navigate = useNavigate()
  return (
    <section className="hh-cta">
      <div className="container hh-cta-inner">
        <div>
          <h2>Ready for the full-contact clean?</h2>
          <p>Book online any day of the week, 8 AM to 5 PM, in {place || BUSINESS.city} and nearby.</p>
        </div>
        <div className="hh-cta-actions">
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/book')}>Book Online</button>
          <a className="btn btn-outline btn-lg" href={`tel:${BUSINESS.phoneRaw}`}><Phone size={18} /> Call Us</a>
        </div>
      </div>
    </section>
  )
}
