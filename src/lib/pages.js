// ---------------------------------------------------------------------------
// SEO landing pages. One template renders all of them (src/pages/Landing.jsx);
// head tags and schema come from src/lib/seo.js.
//
// Home targets "Mobile Car Detailing Cypress". Sister sites already have Cypress pages (Bright
// Coat /car-detailing-service-cypress, Golden League /mobile-auto-detailing-cypress, Blacktop
// /auto-detailing-cypress) and pages for most of the nearby cities, so Hard Hitters uses its own
// slugs (<service>-cypress and /<place>-mobile-auto-detailing), its own streets and landmarks, and
// unique copy. The owner is fine with city overlap.
//
// Facts: prices and package contents are in src/lib/businessInfo.js. Same prices and hours
// everywhere. The Exterior Wash is never sold alone.
// ---------------------------------------------------------------------------

const BRANDS = ['Hard Hitters Car Detailing', 'Hard Hitters Detailing', 'Hard Hitters'];

// Longest title that fits in 60 chars (counting '&' as the escaped '&amp;').
export function fitTitle(keyword, place, region = 'CA') {
  const options = [
    ...BRANDS.map((b) => `${keyword} ${place}, ${region} | ${b}`),
    ...BRANDS.map((b) => `${keyword} ${place} | ${b}`),
  ];
  const len = (t) => t.replace(/&/g, '&amp;').length;
  return options.find((t) => len(t) <= 60) || options[options.length - 1];
}

export const HOME_CITY = 'Cypress';

// Schema offers: only what a customer can book. The wash never appears alone.
const DETAIL_OFFERS = [
  ['Basic Detail', 150],
  ['Premium Detail', 200],
  ['Basic Detail + Exterior Wash', 200],
  ['Premium Detail + Exterior Wash', 250],
];
const PREMIUM_OFFERS = [
  ['Premium Detail', 200],
  ['Premium Detail + Exterior Wash', 250],
];
const WASH_OFFERS = [
  ['Basic Detail + Exterior Wash', 200],
  ['Premium Detail + Exterior Wash', 250],
];

const PHOTO = {
  foam: { src: '/images/foam-wash.webp', alt: 'Car covered in thick foam during a hand wash' },
  durango: { src: '/images/durango.webp', alt: 'Dodge Durango with a glossy black finish after a detail' },
  camaro: { src: '/images/camaro.webp', alt: 'Black Chevrolet Camaro after a detail' },
  accord: { src: '/images/accord.webp', alt: 'White Honda Accord after an exterior wash' },
  seats: { src: '/images/interior-1.webp', alt: 'Freshly detailed rear seats' },
  vents: { src: '/images/interior-2.webp', alt: 'Detailed rear seats and air vents' },
};

const FAQ_SIZE = { q: 'Do SUVs and trucks cost more?', a: 'No. Sedans, SUVs, trucks and minivans all pay the same price.' };
const FAQ_WATER = { q: 'Do I need to supply water or power?', a: 'No. We bring our own water and power.' };
const FAQ_WASH = { q: 'Can I get just the exterior wash?', a: 'No. The Exterior Wash is a $50 add-on to the Basic or Premium Detail.' };
const FAQ_GUARANTEE = { q: 'What if I am not satisfied?', a: 'Tell us. Every detail is backed by our satisfaction guarantee, and we will make it right.' };
const FAQ_PAY = { q: 'When do I pay?', a: 'Prepay online with code PREPAY and save $15, or reserve your slot and pay at the appointment.' };
const FAQ_TIME = { q: 'How long does a detail take?', a: 'A Basic Detail usually takes 2 to 3 hours and a Premium Detail 4 to 6 hours, depending on the vehicle.' };
const FAQ_ECO = { q: 'Are your products eco-friendly?', a: 'Yes. We use eco-friendly detailing products.' };

export const SERVICE_PAGES = [
  {
    path: '/interior-car-detailing-cypress',
    nav: 'Interior detailing',
    city: HOME_CITY,
    title: fitTitle('Interior Car Detailing', HOME_CITY),
    description: 'Interior car detailing in Cypress, CA: Basic Detail $150 (2–3 hours) or Premium Detail $200 with shampoo and extraction. Mobile, own water and power.',
    eyebrow: 'Interior detailing · Cypress, CA',
    h1: 'Interior car detailing in Cypress',
    lede: 'Sticky cup holders, crumbs between the seats and sand in the floor mats. We hit every surface of the cabin, right where your car is parked.',
    facts: ['From $150', 'Own water & power', 'Every day 8–5'],
    card: 'premium',
    pkg: 'basic',
    photo: PHOTO.seats,
    intro: {
      h2: 'Two interior packages, one flat price each',
      paras: [
        'Every interior starts with triple-stage vacuuming: three passes for the debris under the seats, in the seat rails and deep in the carpet.',
        'The $150 Basic Detail adds a complete wipe-down of every interior surface plus floor mats cleaned and restored. It usually takes 2 to 3 hours.',
        'The $200 Premium Detail takes about 4 to 6 hours and adds a cabin application, dust elimination, interior windows, deep carpet cleaning, cloth and carpet extraction, full interior shampooing and a UV-protectant coating.',
      ],
    },
    pointsTitle: 'Why Cypress drivers book Hard Hitters',
    points: [
      { title: 'We come to you', text: 'Driveway, office lot or apartment parking, with nothing for you to set up.' },
      { title: 'Eco-friendly products', text: 'Every package uses eco-friendly detailing products.' },
      { title: 'Satisfaction guarantee', text: 'If something is not right, tell us and we will make it right.' },
    ],
    faqs: [
      { q: 'Basic or Premium?', a: 'Basic is right for a lived-in car without stains. Book Premium when seats or carpets need shampoo and extraction.' },
      FAQ_TIME,
      FAQ_SIZE,
      FAQ_ECO,
      FAQ_PAY,
    ],
    service: { type: 'Interior car detailing', offers: DETAIL_OFFERS },
  },
  {
    path: '/car-shampoo-and-extraction-cypress',
    nav: 'Shampoo & extraction',
    city: HOME_CITY,
    title: fitTitle('Car Shampoo & Extraction', HOME_CITY),
    description: 'Car seat and carpet shampoo with extraction in Cypress, CA, part of the $200 Premium Detail. Mobile, one price for any vehicle size. Book online.',
    eyebrow: 'Shampoo & extraction · Cypress, CA',
    h1: 'Car shampoo & extraction in Cypress',
    lede: 'Spilled soda, muddy cleats and wet towels soak deep into cloth seats and carpet. Shampoo with extraction pulls the dirt out instead of spreading it around.',
    facts: ['$200 Premium Detail', 'Any vehicle size', 'About 4–6 hours'],
    card: 'premium',
    pkg: 'premium',
    photo: PHOTO.vents,
    intro: {
      h2: 'Vacuum, shampoo, extract',
      paras: [
        'Seat and carpet shampoo is part of the Premium Detail. Three vacuum passes go first, so loose debris is gone before any water touches the fabric.',
        'Cloth seats and carpets are then shampooed and extracted: the fibers are rinsed and the dirty water is pulled back out. Deep carpet cleaning, interior windows, dust elimination and a UV-protectant coating finish the cabin.',
        'Most everyday spills and stains come out. Old set-in stains, ink or dye transfer may lighten rather than disappear.',
      ],
    },
    pointsTitle: 'Before you book',
    points: [
      { title: 'One price', text: '$200 for a compact or a three-row SUV.' },
      { title: '4 to 6 hours', text: 'The usual time for a Premium Detail.' },
      { title: 'Add the outside', text: 'The $50 Exterior Wash makes it $250 inside and out.' },
    ],
    faqs: [
      { q: 'Is shampoo part of the Basic Detail?', a: 'No. Shampoo and extraction come with the Premium Detail ($200). The Basic Detail is vacuuming, a full wipe-down and floor mats.' },
      { q: 'Will every stain come out?', a: 'Most everyday stains do. Old set-in stains, ink or dye transfer may only lighten.' },
      FAQ_SIZE,
      FAQ_WATER,
      FAQ_GUARANTEE,
    ],
    service: { type: 'Car seat and carpet shampoo and extraction', offers: PREMIUM_OFFERS },
  },
  {
    path: '/full-detail-and-wash-cypress',
    nav: 'Full detail & wash',
    city: HOME_CITY,
    title: fitTitle('Full Car Detail & Wash', HOME_CITY),
    description: 'Full car detail and hand wash in Cypress, CA: a $150 or $200 interior detail plus the $50 exterior wash add-on. Mobile, with our own water and power.',
    eyebrow: 'Inside & out · Cypress, CA',
    h1: 'Full car detail & wash in Cypress',
    lede: 'The whole car in one visit. We detail the interior first, then foam, hand wash and hand dry the outside where it is parked.',
    facts: ['From $200', 'Hand wash & dry', 'Own water & power'],
    card: 'combo',
    pkg: 'premium',
    photo: PHOTO.foam,
    intro: {
      h2: 'Interior first, then the wash',
      paras: [
        'The Exterior Wash is an add-on, so every visit starts with the Basic Detail ($150) or the Premium Detail ($200) inside the car.',
        'For $50 more we hand wash the exterior, clean the rims in detail, scrub and degrease the tires, wipe the door jambs and panels, apply tire shine and hand dry so the paint dries without spots.',
        'That is $200 with the Basic Detail or $250 with the Premium Detail. We bring our own water and power.',
      ],
    },
    pointsTitle: 'The whole car, one visit',
    points: [
      { title: 'Hand wash & dry', text: 'Plus detailed rims, a tire scrub and a spot-free hand dry.' },
      { title: 'Self-contained', text: 'Our own water and power at your Cypress address.' },
      { title: '$15 off online', text: 'Use code PREPAY at checkout, or pay at the appointment.' },
    ],
    faqs: [
      { q: 'What does inside and out cost?', a: '$200 for the Basic Detail with the Exterior Wash, or $250 for the Premium Detail with the Exterior Wash.' },
      FAQ_WASH,
      FAQ_WATER,
      FAQ_ECO,
      FAQ_PAY,
    ],
    service: { type: 'Full car detail and exterior hand wash', offers: WASH_OFFERS },
  },
  {
    path: '/detailing-packages-cypress',
    nav: 'Packages & prices',
    city: HOME_CITY,
    title: fitTitle('Car Detailing Packages', HOME_CITY),
    description: 'Car detailing packages in Cypress, CA: Basic Detail $150, Premium Detail $200, Exterior Wash add-on $50. Same price for any car, SUV or truck.',
    eyebrow: 'Packages · Cypress, CA',
    h1: 'Car detailing packages in Cypress',
    lede: 'Two interior packages and one add-on, priced the same whatever you drive. Here is what each one costs, covers and how long it takes.',
    facts: ['Basic $150', 'Premium $200', 'Wash add-on $50'],
    card: 'premium',
    pkg: 'premium',
    photo: PHOTO.durango,
    intro: {
      h2: 'The full lineup',
      paras: [
        'Basic Detail, $150, about 2 to 3 hours: triple-stage vacuuming for deep debris, a complete interior surface wipe-down, and floor mats cleaned and restored.',
        'Premium Detail, $200, about 4 to 6 hours: triple-stage vacuuming, cabin application, dust elimination, interior windows, deep carpet cleaning, cloth and carpet extraction, full interior shampooing and a UV-protectant coating.',
        'Exterior Wash, +$50 on either detail: hand wash, detailed rims, tire scrub and degrease, door jambs and panels, tire shine and a spot-free hand dry. Code PREPAY takes $15 off online.',
      ],
    },
    pointsTitle: 'Straight pricing',
    points: [
      { title: 'Any vehicle, one price', text: 'A compact and a full-size SUV pay the same.' },
      { title: 'We come to you', text: 'The price includes coming to your address.' },
      { title: 'Pay now or later', text: 'Prepay online for $15 off, or pay at the appointment.' },
    ],
    faqs: [
      { q: 'What is the most complete visit?', a: 'The Premium Detail with the Exterior Wash: $250, or $235 if you prepay online with code PREPAY.' },
      FAQ_SIZE,
      FAQ_TIME,
      FAQ_WASH,
      FAQ_GUARANTEE,
    ],
    service: { type: 'Auto detailing', offers: DETAIL_OFFERS },
  },
];

// Place pages: same packages, prices and hours; local wording.
// `schemaCity` is the city used in the schema (an unincorporated area's own name or nearest city).
function placePage({ slug, place, schemaCity, regionLabel = 'CA', areas, mapQuery, lede, paras, photo, faq }) {
  const where = schemaCity && schemaCity !== place ? `${place}, ${schemaCity}` : `${place}, CA`;
  return {
    path: `/${slug}-mobile-auto-detailing`,
    nav: place,
    city: place,
    schemaCity: schemaCity || place,
    isCity: true,
    title: fitTitle('Mobile Auto Detailing', place, regionLabel),
    description: `Mobile auto detailing in ${where}: Basic Detail $150, Premium Detail $200 with shampoo, +$50 hand wash. Own water and power, every day.`,
    eyebrow: `Mobile auto detailing · ${where}`,
    h1: `Mobile auto detailing in ${place}`,
    lede,
    facts: ['From $150', 'Own water & power', 'Every day 8–5'],
    card: 'premium',
    pkg: 'premium',
    photo,
    areas,
    mapQuery: mapQuery || `${place}, CA`,
    intro: { h2: `Hard Hitters in ${place}`, paras },
    pointsTitle: `Booking a detail in ${place}`,
    points: [
      { title: 'Same prices as Cypress', text: `No extra charge to come to ${place}.` },
      { title: 'Self-contained', text: 'We bring our own water and power.' },
      { title: 'Satisfaction guarantee', text: 'If something is not right, we will make it right.' },
    ],
    faqs: [faq, FAQ_TIME, FAQ_SIZE, FAQ_WATER, FAQ_PAY],
    service: { type: 'Mobile auto detailing', offers: DETAIL_OFFERS },
  };
}

export const CITY_PAGES = [
  placePage({
    slug: 'los-alamitos',
    place: 'Los Alamitos',
    areas: ['Laurel Park', 'Katella Avenue', 'Los Alamitos Boulevard', 'Cerritos Avenue', 'Bloomfield Street'],
    lede: 'Los Alamitos borders Cypress to the south. We detail cars at homes and offices across the city with our own water and power.',
    paras: [
      'We work all over Los Alamitos: near Laurel Park, along Katella Avenue and Los Alamitos Boulevard, and in the neighborhoods off Cerritos Avenue and Bloomfield Street.',
      'Choose the $150 Basic Detail, or the $200 Premium Detail with deep carpet cleaning, extraction, full shampoo and a UV-protectant coating.',
      'Add the $50 Exterior Wash for a hand wash and a spot-free hand dry. Start times run every day from 8 AM to 5 PM.',
    ],
    photo: PHOTO.camaro,
    faq: { q: 'Is there a travel charge for Los Alamitos?', a: 'No. Los Alamitos gets the same prices and hours as Cypress.' },
  }),
  placePage({
    slug: 'rossmoor',
    place: 'Rossmoor',
    areas: ['Rossmoor Park', 'Montecito Road', 'St. Cloud Drive', 'Seal Beach Boulevard'],
    lede: 'Rossmoor’s quiet, tree-lined streets are made for driveway detailing. We bring the full interior detail to your home.',
    paras: [
      'We come to Rossmoor homes near Rossmoor Park and along Montecito Road, St. Cloud Drive and Seal Beach Boulevard.',
      'The Basic Detail ($150) covers triple-stage vacuuming, a full interior wipe-down and floor mats. The Premium Detail ($200) adds extraction, full shampoo and UV protection.',
      'SUVs and minivans pay the same as a sedan, and code PREPAY takes $15 off online.',
    ],
    photo: PHOTO.durango,
    faq: { q: 'Do you cover Rossmoor?', a: 'Yes. Rossmoor gets the same prices and hours as Cypress.' },
  }),
  placePage({
    slug: 'la-palma',
    place: 'La Palma',
    areas: ['Central Park', 'La Palma Avenue', 'Denni Street', 'Valley View Street'],
    lede: 'La Palma is just north of Cypress, a few minutes from us. We detail cars at homes all through the city.',
    paras: [
      'We work across La Palma, near Central Park and along La Palma Avenue, Denni Street and Valley View Street.',
      'The $150 Basic Detail usually takes 2 to 3 hours. The $200 Premium Detail takes about 4 to 6 hours and adds extraction, full shampoo and a UV-protectant coating.',
      'Add the $50 Exterior Wash for the outside. No extra charge for an SUV, truck or minivan.',
    ],
    photo: PHOTO.accord,
    faq: { q: 'Do I need a driveway?', a: 'No. A driveway, garage or street spot works, as long as we can reach all sides of the car.' },
  }),
  placePage({
    slug: 'buena-park',
    place: 'Buena Park',
    areas: ['The Source OC area', 'Beach Boulevard', 'Malvern Avenue', 'Crescent Avenue', 'Dale Street'],
    lede: 'Buena Park homes and workplaces get the same Hard Hitters detail at the same prices, right where the car is parked.',
    paras: [
      'We detail cars across Buena Park: near The Source OC and Beach Boulevard, and in the neighborhoods off Malvern Avenue, Crescent Avenue and Dale Street.',
      'Pick the $150 Basic Detail for regular upkeep, or the $200 Premium Detail when seats and carpets need shampoo and extraction.',
      'Add the $50 Exterior Wash to either package. We bring our own water and power.',
    ],
    photo: PHOTO.foam,
    faq: { q: 'Can you detail my car at work in Buena Park?', a: 'Yes, if the lot allows it and we can park next to your car. We bring our own water and power.' },
  }),
  placePage({
    slug: 'garden-grove',
    place: 'Garden Grove',
    areas: ['Knott Street', 'Lampson Avenue', 'Western Avenue', 'Magnolia Street', 'Garden Grove Boulevard'],
    lede: 'West Garden Grove is right next to Cypress. We come to homes and apartments all over Garden Grove.',
    paras: [
      'We work in the neighborhoods off Knott Street, Lampson Avenue, Western Avenue, Magnolia Street and Garden Grove Boulevard.',
      'Apartment and condo lots work too, since we do not need your water or an outlet. Check that your complex allows it.',
      'Book the $150 Basic Detail or the $200 Premium Detail, and add the $50 Exterior Wash if you want the outside done as well.',
    ],
    photo: PHOTO.seats,
    faq: { q: 'Can you work in my apartment lot?', a: 'Usually, yes. We bring our own water and power, so nothing has to be hooked up. Check that your complex allows it.' },
  }),
  placePage({
    slug: 'stanton',
    place: 'Stanton',
    areas: ['Stanton Central Park', 'Katella Avenue', 'Beach Boulevard', 'Orangewood Avenue', 'Dale Avenue'],
    lede: 'Stanton sits just east of Cypress along Katella Avenue. We detail cars at homes and job sites across the city.',
    paras: [
      'We come to Stanton homes near Stanton Central Park and off Katella Avenue, Beach Boulevard, Orangewood Avenue and Dale Avenue.',
      'Car seats and pets are hard on a cabin. The $200 Premium Detail adds extraction and full shampoo; the Basic Detail is $150.',
      'Add the $50 Exterior Wash to either detail. Prepay online with code PREPAY for $15 off, or pay at the appointment.',
    ],
    photo: PHOTO.vents,
    faq: { q: 'Is there a travel charge for Stanton?', a: 'No. Stanton gets the same prices and hours as Cypress.' },
  }),
  placePage({
    slug: 'westminster',
    place: 'Westminster',
    areas: ['Bolsa Avenue', 'Edinger Avenue', 'Springdale Street', 'Westminster Boulevard'],
    lede: 'Westminster is a short drive down Valley View from Cypress. We bring the interior detail to your driveway or office lot.',
    paras: [
      'We detail cars across Westminster, in the neighborhoods off Bolsa Avenue, Edinger Avenue, Springdale Street and Westminster Boulevard.',
      'Choose the $150 Basic Detail or the $200 Premium Detail with deep carpet cleaning, extraction and full shampoo.',
      'Add the $50 Exterior Wash for the outside. Start times run every day from 8 AM to 5 PM.',
    ],
    photo: PHOTO.durango,
    faq: { q: 'Is there a travel charge for Westminster?', a: 'No. Westminster gets the same prices and hours as Cypress.' },
  }),
  placePage({
    slug: 'seal-beach',
    place: 'Seal Beach',
    areas: ['Old Town Seal Beach', 'Main Street', 'College Park East', 'the Bridgeport area', 'Seal Beach Boulevard'],
    lede: 'From Old Town to College Park East, we detail cars at Seal Beach homes with our own water and power.',
    paras: [
      'We come to homes in Old Town Seal Beach and around Main Street, in College Park East and the Bridgeport area, and along Seal Beach Boulevard.',
      'Beach days bring sand into everything, and triple-stage vacuuming is part of both packages: $150 for the Basic Detail or $200 for the Premium Detail.',
      'Add the $50 Exterior Wash for a hand wash and spot-free dry. There is no extra charge for an SUV, truck or minivan.',
    ],
    photo: PHOTO.camaro,
    faq: { q: 'Do you cover Seal Beach?', a: 'Yes. Seal Beach gets the same prices and hours as Cypress.' },
  }),
];

export const LANDING_PAGES = [...SERVICE_PAGES, ...CITY_PAGES];

export function findLanding(path) {
  return LANDING_PAGES.find((p) => p.path === path);
}
