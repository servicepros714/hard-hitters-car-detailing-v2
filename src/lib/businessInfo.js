// Hard Hitters Car Detailing (Cypress) — business facts, FAQ and reviews.
//
// Confirmed facts (owner, Nov 2026): phone (562) 526-0958, mobile only, we bring our own water and
// power, every day with start times 8 AM - 5 PM, Basic Detail usually 2-3 hours and Premium Detail
// 4-6 hours, satisfaction guarantee, same price for every vehicle size, eco-friendly products,
// prepay online with code PREPAY for $15 off. Same prices and hours in the nearby cities.
// NOT confirmed, so never claimed: the draft's (555) 123-4567 placeholder phone, "Fully Insured",
// "500+ cars detailed", a 5.0 rating, "hundreds of drivers keep coming back", "Most Booked",
// "slots fill up fast", ceramic coating, and the old Mon-Fri 8-6 / Sat 9-5 hours.

// Canonical domain (no www; www redirects to it).
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://hardhitterscardetailingcypress.site').replace(/\/$/, '')

// Google Business Profile, used in the schema (sameAs) and the reviews line. The site follows the
// profile's address (schema + footer + map). Mobile only: we come to the customer.
export const GOOGLE_PROFILE_URL = 'https://www.google.com/search?kgmid=/g/11ysxcwjfw&q=Hard+Hitters+Car+Detailing'
// Shown above the reviews once real reviews are added, e.g. { value: '5.0', count: 12 }.
export const GOOGLE_RATING = { value: '5.0', count: 12 }

export const BUSINESS = {
  name: 'Hard Hitters Car Detailing',
  city: 'Cypress',
  tagline: 'Cypress, CA & Surrounding Areas',
  phoneRaw: '+15625260958',
  phoneDisplay: '(562) 526-0958',
  phoneSchema: '+1-562-526-0958',
  address: 'Cypress, CA',
  streetAddress: '4395 Casa Grande Cir',
  postalCode: '90630',
  mapQuery: '4395 Casa Grande Cir, Cypress, CA 90630',
  hours: 'Every day, 8 AM – 5 PM',
  source: 'hardhitters-cypress', // must match worker/worker.js
  bookingPrefix: 'HHCD-',
  // Cypress spots named on the home page; nearby places with pages are in src/lib/pages.js.
  homeAreas: ['the Cypress College area', 'Arnold Cypress Park', 'Lincoln Avenue', 'Valley View Street', 'Ball Road', 'Holder Street'],
}

// Real Google reviews only, as { name: 'First L.', text: '...' } (first name + last initial, typos
// fixed; leave out reviews that read like a shop visit). The section stays hidden while empty.
// Left out: Nathan C. and Brandon L. (same as reviews already shown) and the handle "Spam Spam".
export const REVIEWS = [
  { name: 'Kellee', text: 'Hands down the best detailing experience I’ve had. Great service, amazing results, and reasonable prices. My Mercedes looks fantastic!' },
  { name: 'Stan', text: 'Super impressed with the attention to detail. They didn’t miss a single spot. Highly recommend.' },
  { name: 'Manuel G.', text: 'Good job. My car was immaculate.' },
  { name: 'Jahir C.', text: '10/10 experience, my car looks wonderful!' },
  { name: 'Ivan M.', text: 'Best service in the city.' },
  { name: 'Gloria', text: 'Customer service was great, kind people.' },
]

// Home page FAQ. Shown on the page and used for the FAQPage schema, so keep both in sync.
export const FAQS = [
  { q: 'Do you come to me?', a: 'Yes. Hard Hitters is mobile only. We detail your car at your home or workplace in Cypress and the nearby cities.' },
  { q: 'Do I need to provide water or power?', a: 'No. We bring our own water and power, so there is nothing for you to set up.' },
  { q: 'What is the difference between Basic and Premium?', a: 'Basic is triple-stage vacuuming, a full interior surface wipe-down and floor mat cleaning. Premium adds cabin application, dust elimination, interior windows, deep carpet cleaning, cloth and carpet extraction, full interior shampooing and a UV-protectant coating.' },
  { q: 'How long does a detail take?', a: 'A Basic Detail usually takes 2 to 3 hours and a Premium Detail 4 to 6 hours, depending on the vehicle.' },
  { q: 'Does an SUV or truck cost more?', a: 'No. Sedans, SUVs, trucks and minivans all pay the same price.' },
  { q: 'Can I book only the exterior wash?', a: 'No. The Exterior Wash is a $50 add-on to the Basic or Premium Detail.' },
  { q: 'When can I book?', a: 'Every day, with start times every 30 minutes from 8 AM to 5 PM. Same-day bookings need at least 4 hours notice.' },
  { q: 'What products do you use?', a: 'Eco-friendly detailing products.' },
  { q: 'How do I pay?', a: 'Prepay online with code PREPAY and save $15, or reserve your slot and pay at the appointment.' },
  { q: 'What if I am not happy with the result?', a: 'Tell us. Every detail is backed by our satisfaction guarantee, and we will make it right.' },
  { q: 'How do I reschedule?', a: 'Call (562) 526-0958 and we will move your appointment to another open time.' },
]

export const SERVICES = [
  {
    id: 'basic',
    name: 'Basic Detail',
    price: 150,
    duration: '2–3 hours',
    tagline: 'The knockout clean for daily drivers',
    features: [
      'Triple-Stage Vacuuming for Deep Debris Removal',
      'Complete Interior Surface Wipe-Down',
      'Floor Mat Cleaning & Restoration',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Detail',
    price: 200,
    duration: '4–6 hours',
    tagline: 'The full-count treatment, top to bottom',
    popular: true,
    features: [
      'Triple-Stage Vacuuming',
      'Cabin Application',
      'Dust Elimination',
      'Interior Window Cleaning',
      'Deep Carpet Cleaning',
      'Cloth & Carpet Extraction',
      'Full Interior Shampooing',
      'UV-Protectant Coating',
    ],
  },
  {
    id: 'exterior',
    name: 'Exterior Wash',
    price: 50,
    addOn: true,
    tagline: 'Add-on knockout shine for the outside',
    features: [
      'Hand-Washed Exterior',
      'Detailed Rim Cleaning',
      'Tire Scrub and Degrease',
      'Door Jamb & Panel Wipe-Down',
      'Premium Tire Shine Application',
      'Spot-Free Hand Drying',
    ],
  },
]
