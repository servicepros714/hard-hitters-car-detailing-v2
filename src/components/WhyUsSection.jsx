import { Home, Timer, Droplets, Star } from 'lucide-react'
import './WhyUsSection.css'

const POINTS = [
  { icon: Home, title: 'We come to you', desc: 'Driveway, office lot, or apartment complex — we bring the full setup to wherever your car is parked.' },
  { icon: Timer, title: 'On-time, every time', desc: 'Book a 30-minute slot online and get a confirmation instantly — no back-and-forth calls.' },
  { icon: Droplets, title: 'Deep-clean method', desc: 'Triple-stage vacuuming and cloth extraction pull out what a quick wipe-down leaves behind.' },
  { icon: Star, title: '5.0-rated crew', desc: 'Hundreds of Cypress and Rossmoor drivers keep coming back for the same hard-hitting result.' },
]

export default function WhyUsSection() {
  return (
    <section className="section hh-why" id="why-us">
      <div className="container hh-why-inner">
        <div className="hh-why-copy">
          <span className="eyebrow">WHY HARD HITTERS</span>
          <h2>Detailing with no soft spots.</h2>
          <p>
            We built our process around the parts of a detail that get rushed
            elsewhere — floor mats, door jambs, carpet fibers. If it's part of
            the package, it gets the full treatment.
          </p>
        </div>
        <div className="hh-why-grid">
          {POINTS.map(p => (
            <div className="hh-why-card" key={p.title}>
              <p.icon size={22} />
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
