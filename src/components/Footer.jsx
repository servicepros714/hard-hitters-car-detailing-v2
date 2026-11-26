import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock } from 'lucide-react'
import { BUSINESS } from '../lib/businessInfo.js'
import { SERVICE_PAGES, CITY_PAGES, HOME_CITY } from '../lib/pages.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="hh-footer" id="contact">
      <div className="container hh-footer-grid hh-footer-grid-4">
        <div className="hh-footer-brand">
          <img src="/images/logo.webp" alt="Hard Hitters Car Detailing Cypress logo" />
          <p>
            Mobile detailing that hits different. We bring the shine to your
            driveway across Cypress and the surrounding area, with our own water and power.
          </p>
        </div>

        <div className="hh-footer-col">
          <h4>Get In Touch</h4>
          <a href={`tel:${BUSINESS.phoneRaw}`}><Phone size={16} /> {BUSINESS.phoneDisplay}</a>
          <span><MapPin size={16} /> {BUSINESS.streetAddress}, {BUSINESS.address} {BUSINESS.postalCode}. We come to you.</span>
          <span><Clock size={16} /> {BUSINESS.hours}</span>
        </div>

        <div className="hh-footer-col">
          <h4>Services</h4>
          {SERVICE_PAGES.map((p) => <Link key={p.path} to={p.path}>{p.nav}</Link>)}
        </div>

        <div className="hh-footer-col">
          <h4>Areas</h4>
          <Link to="/">{HOME_CITY}</Link>
          {CITY_PAGES.map((p) => <Link key={p.path} to={p.path}>{p.city}</Link>)}
        </div>
      </div>
      <div className="hh-footer-bottom container">
        <span>© {new Date().getFullYear()} Hard Hitters Car Detailing Cypress. All rights reserved.</span>
      </div>
    </footer>
  )
}
