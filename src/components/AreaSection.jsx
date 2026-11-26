import { BUSINESS } from '../lib/businessInfo.js'
import { AreaChips } from './LinkChips.jsx'

export default function AreaSection() {
  return (
    <section className="section hh-area" id="areas">
      <div className="container hh-area-inner">
        <div>
          <span className="eyebrow">SERVICE AREA</span>
          <h2>Based in Cypress. On the road all over north OC.</h2>
          <p>
            We detail cars all over Cypress, from {BUSINESS.homeAreas.slice(0, 2).join(' and ')} to the streets off{' '}
            {BUSINESS.homeAreas.slice(2, 5).join(', ')}, and in these nearby places at the same prices:
          </p>
          <AreaChips />
          <p className="hh-area-note">Not on the list? Call <a href={`tel:${BUSINESS.phoneRaw}`}>{BUSINESS.phoneDisplay}</a> and ask.</p>
        </div>
        <div className="hh-map">
          <iframe
            title="Map of Cypress, CA"
            src={`https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.mapQuery)}&z=12&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
