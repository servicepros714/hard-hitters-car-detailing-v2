import { Home, CalendarCheck, Droplets, ShieldCheck } from 'lucide-react'
import './WhyUsSection.css'

const POINTS = [
  { icon: Home, title: 'We come to you', desc: 'Driveway, office lot, or apartment complex. We bring our own water and power to wherever your car is parked.' },
  { icon: CalendarCheck, title: 'Book any day', desc: 'Pick a 30-minute start time online, every day from 8 AM to 5 PM. No back-and-forth calls.' },
  { icon: Droplets, title: 'Deep-clean method', desc: 'Triple-stage vacuuming and cloth extraction pull out what a quick wipe-down leaves behind.' },
  { icon: ShieldCheck, title: 'Satisfaction guarantee', desc: 'Eco-friendly products, the same price for any vehicle, and if something is not right we make it right.' },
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
