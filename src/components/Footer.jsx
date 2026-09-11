import { Phone, MapPin, Clock } from 'lucide-react'
import { BUSINESS } from '../lib/businessInfo.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="hh-footer" id="contact">
      <div className="container hh-footer-grid">
        <div className="hh-footer-brand">
          <img src="/images/logo.webp" alt="Hard Hitters Car Detailing Cypress logo" />
          <p>
            Mobile detailing that hits different — we bring the shine to your
            driveway across Cypress, Rossmoor, and the surrounding area.
          </p>
        </div>

        <div className="hh-footer-col">
          <h4>Get In Touch</h4>
          <a href={`tel:${BUSINESS.phoneRaw}`}><Phone size={16} /> {BUSINESS.phoneDisplay}</a>
          <span><MapPin size={16} /> {BUSINESS.address}</span>
          <span><Clock size={16} /> Mon–Sun, By Appointment</span>
        </div>
      </div>
      <div className="hh-footer-bottom container">
        <span>© {new Date().getFullYear()} Hard Hitters Car Detailing Cypress. All rights reserved.</span>
      </div>
    </footer>
  )
}
