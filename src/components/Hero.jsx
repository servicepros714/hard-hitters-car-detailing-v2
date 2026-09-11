import { useNavigate } from 'react-router-dom'
import { Phone, ShieldCheck, Sparkles } from 'lucide-react'
import { BUSINESS } from '../lib/businessInfo.js'
import './Hero.css'

export default function Hero() {
  const navigate = useNavigate()
  return (
    <section className="hh-hero">
      <div className="hh-hero-left">
        <div className="hh-hero-left-inner container">
          <span className="eyebrow">MOBILE DETAILING · {BUSINESS.city.toUpperCase()}, CA</span>
          <h1 className="hh-hero-title">
            WE HIT<br />EVERY SPOT.
          </h1>
          <p className="hh-hero-sub">
            Hard Hitters brings a full-contact clean straight to your driveway.
            Triple-stage vacuuming, deep interior shampoo, and a hand-washed
            shine — booked online in under two minutes.
          </p>
          <div className="hh-hero-ctas">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/book')}>
              Book Online
            </button>
            <a className="btn btn-outline btn-lg" href={`tel:${BUSINESS.phoneRaw}`}>
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
          </div>
          <div className="hh-hero-trust">
            <span><ShieldCheck size={17} /> Fully Insured</span>
            <span><Sparkles size={17} /> Satisfaction Guaranteed</span>
          </div>
        </div>
      </div>

      <div className="hh-hero-right">
        <img src="/images/foam-wash.jpg" alt="Car being hand-washed with thick foam soap" />
        <div className="hh-hero-right-overlay" />
        <div className="hh-hero-stats">
          <div>
            <strong>500+</strong>
            <span>Cars Detailed</span>
          </div>
          <div>
            <strong>5.0</strong>
            <span>Average Rating</span>
          </div>
          <div>
            <strong>30 min</strong>
            <span>Booking Slots</span>
          </div>
        </div>
      </div>
    </section>
  )
}
