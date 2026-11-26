import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { BUSINESS } from '../lib/businessInfo.js'
import './Navbar.css'

const LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Why Us', href: '/#why-us' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'Areas', href: '/#areas' },
  { label: 'FAQ', href: '/#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <header className={`hh-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="hh-nav-inner container">
          <Link to="/" className="hh-brand" onClick={() => setOpen(false)}>
            <img src="/images/logo.webp" alt="Hard Hitters Car Detailing Cypress logo" />
            <span className="hh-brand-text">
              <strong>HARD HITTERS</strong>
              <em>Car Detailing · {BUSINESS.city}</em>
            </span>
          </Link>

          <nav className="hh-links">
            {LINKS.map(l => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
          </nav>

          <div className="hh-nav-actions">
            <a className="hh-phone" href={`tel:${BUSINESS.phoneRaw}`}>
              <Phone size={16} /> {BUSINESS.phoneDisplay}
            </a>
            <button className="btn btn-primary" onClick={() => navigate('/book')}>
              Book Online
            </button>
            <button className="hh-burger" aria-label="Open menu" onClick={() => setOpen(true)}>
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      <div className={`hh-mobile-menu ${open ? 'is-open' : ''}`}>
        <div className="hh-mobile-menu-top">
          <img src="/images/logo.webp" alt="" />
          <button aria-label="Close menu" onClick={() => setOpen(false)}><X size={28} /></button>
        </div>
        <nav className="hh-mobile-links">
          {LINKS.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
        <div className="hh-mobile-menu-bottom">
          <a className="btn btn-outline btn-block" href={`tel:${BUSINESS.phoneRaw}`}>
            <Phone size={18} /> Call {BUSINESS.phoneDisplay}
          </a>
          <button className="btn btn-primary btn-block" onClick={() => { setOpen(false); navigate('/book') }}>
            Book Online
          </button>
        </div>
        <div className="hh-mobile-menu-accent" />
      </div>
    </>
  )
}
