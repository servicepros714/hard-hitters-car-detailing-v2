import { Star } from 'lucide-react'
import { REVIEWS, GOOGLE_RATING, GOOGLE_PROFILE_URL } from '../lib/businessInfo.js'

// Real Google reviews from src/lib/businessInfo.js. Renders nothing until the list has entries.
export default function ReviewsSection() {
  if (!REVIEWS.length) return null
  return (
    <section className="section hh-reviews" id="reviews">
      <div className="container">
        <span className="eyebrow">REVIEWS</span>
        <h2>What customers say.</h2>
        {GOOGLE_RATING && (
          <p className="hh-reviews-rating">
            Rated {GOOGLE_RATING.value} out of 5 from {GOOGLE_RATING.count} reviews on{' '}
            <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer">Google</a>.
          </p>
        )}
        <div className="hh-rev-grid">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="hh-rev">
              <span className="hh-rev-stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} fill="currentColor" strokeWidth={0} />)}
              </span>
              <blockquote>{r.text}</blockquote>
              <figcaption>{r.name} · Google review</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
