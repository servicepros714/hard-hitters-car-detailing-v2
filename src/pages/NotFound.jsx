import { Link } from 'react-router-dom'
import { ServiceChips } from '../components/LinkChips.jsx'

// Prerendered as dist/404.html, which Cloudflare Pages serves (with a 404 status) for unknown URLs.
export default function NotFound() {
  return (
    <section className="section hh-notfound">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1>Swing and a miss.</h1>
        <p>That page doesn't exist. See our detailing services or book online.</p>
        <ServiceChips home />
        <Link to="/book" className="btn btn-primary btn-lg">Book Online</Link>
      </div>
    </section>
  )
}
