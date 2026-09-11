export const BUSINESS = {
  name: 'Hard Hitters Car Detailing',
  city: 'Cypress',
  tagline: 'Rossmoor, CA & Surrounding Areas',
  phoneRaw: '5551234567',
  phoneDisplay: '(555) 123-4567',
  address: 'Rossmoor, CA',
  source: 'hard-hitters-cypress',
  bookingPrefix: 'HH-',
}

export const SERVICES = [
  {
    id: 'basic',
    name: 'Basic Detail',
    price: 150,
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
