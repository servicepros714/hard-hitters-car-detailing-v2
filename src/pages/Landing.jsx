import { Link } from 'react-router-dom'
import { Check, MapPin, Phone } from 'lucide-react'
import ServicesSection from '../components/ServicesSection.jsx'
import FaqSection from '../components/FaqSection.jsx'
import CTASection from '../components/CTASection.jsx'
import { ServiceChips, AreaChips } from '../components/LinkChips.jsx'
import { BUSINESS, SERVICES } from '../lib/businessInfo.js'

// One template for every SEO landing page in src/lib/pages.js.

const basic = SERVICES.find((s) => s.id === 'basic')
const premium = SERVICES.find((s) => s.id === 'premium')
const wash = SERVICES.find((s) => s.id === 'exterior')

// Hero price card: the Premium Detail, or 'combo' = Premium + Exterior Wash.
// The Exterior Wash is never shown as a product on its own.
function PriceCard({ page }) {
  const combo = page.card === 'combo'
  const name = combo ? `${premium.name} + ${wash.name}` : premium.name
  const price = combo ? premium.price + wash.price : premium.price
  const items = combo
    ? ['Everything in the Premium Detail', 'Full Interior Shampooing', 'Cloth & Carpet Extraction', 'Hand-Washed Exterior', 'Detailed Rim Cleaning', 'Spot-Free Hand Drying']
    : premium.features
  return (
    <aside className="hh-service-card is-popular hh-lp-card" aria-label={name}>
      <div className="hh-service-badge">{combo ? 'Inside & Out' : 'Most Complete'}</div>
      <h2 className="hh-lp-card-name">{name}</h2>
      <p className="hh-service-tagline">Same price for any vehicle · about {premium.duration}</p>
      <div className="hh-service-price"><span>${price}</span></div>
      <ul>{items.map((f) => <li key={f}><Check size={16} /> {f}</li>)}</ul>
      <Link to="/book?package=premium" className="btn btn-primary btn-block">Book This Detail</Link>
      <p className="hh-lp-card-note">
        {combo
          ? `Or the ${basic.name} + wash for $${basic.price + wash.price}, or a detail alone from $${basic.price}.`
          : `Or the ${basic.name} for $${basic.price}. Prepay with code PREPAY to save $15.`}
      </p>
    </aside>
  )
}

// Place pages: local streets + map.
function Local({ page }) {
  return (
    <section className="section hh-area">
      <div className="container hh-area-inner">
        <div>
          <span className="eyebrow">SERVICE AREA</span>
          <h2>Where we work in {page.city}.</h2>
          <p>
            We come to homes and workplaces across {page.city}. Not sure about your address? Call{' '}
            <a href={`tel:${BUSINESS.phoneRaw}`}>{BUSINESS.phoneDisplay}</a>.
          </p>
          <ul className="hh-chips">
            {page.areas.map((a) => <li key={a}><span><MapPin size={14} /> {a.replace(/^the /, '')}</span></li>)}
          </ul>
        </div>
        <div className="hh-map">
          <iframe
            title={`Map of ${page.mapQuery}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(page.mapQuery)}&z=13&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

export default function Landing({ page }) {
  const { intro } = page
  return (
    <>
      <section className="hh-lp-hero">
        <div className="container hh-lp-grid">
          <div>
            <nav className="hh-lp-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.nav}</span>
            </nav>
            <span className="eyebrow">{page.eyebrow.toUpperCase()}</span>
            <h1 className="hh-lp-title">{page.h1}</h1>
            <p className="hh-lp-lede">{page.lede}</p>
            <div className="hh-hero-ctas">
              <Link to={`/book?package=${page.pkg}`} className="btn btn-primary btn-lg">Book Online</Link>
              <a className="btn btn-outline btn-lg" href={`tel:${BUSINESS.phoneRaw}`}><Phone size={18} /> {BUSINESS.phoneDisplay}</a>
            </div>
            <ul className="hh-lp-facts">
              {page.facts.map((f) => <li key={f}><Check size={15} /> {f}</li>)}
            </ul>
          </div>
          <PriceCard page={page} />
        </div>
      </section>

      <section className="section hh-lp-intro">
        <div className="container hh-lp-intro-grid">
          <div>
            <span className="eyebrow">THE BREAKDOWN</span>
            <h2>{intro.h2}</h2>
            {intro.paras.map((p) => <p key={p} className="hh-lp-p">{p}</p>)}
          </div>
          <figure className="hh-lp-photo">
            <img src={page.photo.src} alt={page.photo.alt} loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="section hh-why">
        <div className="container">
          <h2 className="hh-lp-points-title">{page.pointsTitle}</h2>
          <div className="hh-lp-points">
            {page.points.map((pt) => (
              <div className="hh-why-card" key={pt.title}>
                <h3>{pt.title}</h3>
                <p>{pt.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesSection title="Every price, posted." showLinks={false} />

      {page.isCity && <Local page={page} />}

      <FaqSection items={page.faqs} title={page.isCity ? `${page.city} questions.` : 'Questions, answered.'} />

      <section className="section hh-lp-related" aria-label="More from Hard Hitters Car Detailing">
        <div className="container">
          <h2 className="hh-lp-related-title">More detailing services</h2>
          <ServiceChips exclude={page.path} home />
          <h2 className="hh-lp-related-title">Areas we serve</h2>
          <AreaChips exclude={page.path} home />
        </div>
      </section>

      <CTASection place={page.city} />
    </>
  )
}
