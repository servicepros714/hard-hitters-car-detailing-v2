import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { SERVICE_PAGES, CITY_PAGES, HOME_CITY } from '../lib/pages.js'

// Link chips to the SEO landing pages (home services, service area, footer, landing pages, 404).
export function ServiceChips({ exclude, home = false }) {
  return (
    <ul className="hh-chips">
      {home && <li className="is-home"><Link to="/">Mobile car detailing in {HOME_CITY}</Link></li>}
      {SERVICE_PAGES.filter((p) => p.path !== exclude).map((p) => (
        <li key={p.path}><Link to={p.path}>{p.nav}</Link></li>
      ))}
    </ul>
  )
}

export function AreaChips({ exclude, home = false }) {
  return (
    <ul className="hh-chips" aria-label="Areas we serve">
      {home && <li className="is-home"><Link to="/#areas"><MapPin size={14} /> {HOME_CITY}</Link></li>}
      {CITY_PAGES.filter((p) => p.path !== exclude).map((p) => (
        <li key={p.path}><Link to={p.path}><MapPin size={14} /> {p.city}</Link></li>
      ))}
    </ul>
  )
}
