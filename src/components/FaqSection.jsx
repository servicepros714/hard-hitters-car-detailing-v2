import { BUSINESS, FAQS } from '../lib/businessInfo.js'

// The home page uses FAQS (also in the FAQPage schema); landing pages pass their own.
export default function FaqSection({ items = FAQS, title = 'Questions, answered.' }) {
  return (
    <section className="section hh-faq" id="faq">
      <div className="container hh-faq-inner">
        <div className="hh-faq-head">
          <span className="eyebrow">FAQ</span>
          <h2>{title}</h2>
          <p>Something else? Call <a href={`tel:${BUSINESS.phoneRaw}`}>{BUSINESS.phoneDisplay}</a>.</p>
        </div>
        <div className="hh-faq-list">
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
