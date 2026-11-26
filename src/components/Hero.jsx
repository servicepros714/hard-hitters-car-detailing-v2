import { useNavigate } from 'react-router-dom'
import { Phone, Droplets, Sparkles } from 'lucide-react'
import { BUSINESS } from '../lib/businessInfo.js'
import './Hero.css'

export default function Hero() {
  const navigate = useNavigate()
  return (
    <section className="hh-hero">
      <div className="hh-hero-left">
        <div className="hh-hero-left-inner container">
          <h1 className="eyebrow hh-hero-h1">Mobile car detailing in {BUSINESS.city}, CA</h1>
          <p className="hh-hero-title">
            WE HIT<br />EVERY SPOT.
          </p>
          <p className="hh-hero-sub">
            Hard Hitters brings a full-contact clean straight to your driveway,
            with our own water and power. Triple-stage vacuuming, deep interior
            shampoo, and an optional hand-washed shine, booked online.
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
            <span><Droplets size={17} /> Own Water &amp; Power</span>
            <span><Sparkles size={17} /> Satisfaction Guaranteed</span>
          </div>
        </div>
      </div>

      <div className="hh-hero-right">
        <img src="/images/foam-wash.webp" alt="Car being hand-washed with thick foam soap" />
        <div className="hh-hero-right-overlay" />
        <div className="hh-hero-stats">
          <div>
            <strong>$150</strong>
            <span>Interior details from</span>
          </div>
          <div>
            <strong>7 days</strong>
            <span>8 AM – 5 PM</span>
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
