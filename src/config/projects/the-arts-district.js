/**
 * The Arts District by Binghatti — promo landing page (served at /the-arts-district).
 *
 * layout: 'promo' = a two-section page (hero banner + registration form), modelled on
 * Binghatti's own "coming soon" promotion pages. The form asks for Unit Type instead of
 * Purpose; Unit Type is sent to the Google Sheet as its own `unitType` column.
 *
 * HERO IMAGE: put the banner in /public/images/hero/ and set hero.image (and optionally
 * hero.mobileImage for a portrait phone version). Until an image is set, a designed
 * text hero is shown instead. If the banner already has the title/price written on it,
 * set hero.showText: false so the text isn't shown twice.
 */

const theArtsDistrict = {
  // URL: offplansale.com/<slug>
  slug: 'the-arts-district',
  aliases: ['binghatti-arts-district', 'arts-district'],
  layout: 'promo',

  // Card shown on the (owner-only) home page project list
  card: {
    title: 'The Arts District',
    developer: 'Binghatti',
    location: 'Dubai',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    tag: 'Coming Soon',
    summary: 'Studio, 1 and 2-bedroom residences by Binghatti — register your interest ahead of launch.',
    facts: [
      { label: 'Type', value: 'Apartments' },
      { label: 'Units', value: 'Studio – 2 BR' },
      { label: 'From', value: 'AED 485K' },
    ],
  },

  seo: {
    title: 'The Arts District by Binghatti | Coming Soon – From AED 485,000',
    description:
      'The Arts District by Binghatti is coming soon. Studio, 1 and 2-bedroom residences from AED 485,000. Register your interest for priority access.',
  },

  hero: {
    image: '', // e.g. '/images/hero/the-arts-district-hero.jpg' (wide banner, ~1920x900)
    mobileImage: '', // optional portrait banner for phones, e.g. '/images/hero/the-arts-district-hero-mobile.jpg'
    imageAlt: 'The Arts District by Binghatti – Coming Soon. Starting from AED 485,000',
    showText: true, // set false if the banner image already shows the title and price
    // Background slideshow (crossfade). desktop = wide image, mobile = portrait image for phones (≤767px).
    // Add/remove/reorder entries freely; it loops back to the first after the last.
    slides: [1, 2, 3, 4, 5].map((n) => ({
      desktop: `/images/hero/the-arts-district-desktop-bg-${n}.webp`,
      mobile: `/images/hero/the-arts-district-mobile-bg-${n}.webp`,
    })),
    slideHoldMs: 5000, // time each image stays fully visible
    slideFadeMs: 2200, // crossfade length
    title: 'The Arts District by Binghatti',

    // Hero design: wordmark + tagline + script "Coming Soon" + pre-launch price row
    variant: 'wordmark',
    hideTopBar: true, // no Offplan Sale bar / Register button over the hero
    wordmark: {
      pre: 'THE',
      line1: 'arts',
      line2: 'district',
      by: 'BY BINGHATTI',
      logoSrc: '', // optional: the official logo as a transparent PNG/SVG replaces the text wordmark
      markSrc: '', // optional: small white logo mark shown under the tagline on phones
    },
    tagline: 'A District Designed | by Inspiration', // "|" = line break on phones
    script: 'Coming Soon',
    prices: [
      { unit: 'Studio', label: 'Pre-Launch Price', amount: '485,000', note: 'Exclusive Full Cash Offer' },
      { unit: '1 Bedroom', label: 'Pre-Launch Price', amount: '790,000', note: 'Exclusive Full Cash Offer' },
      { unit: '2 Bedroom', label: 'Pre-Launch Price', amount: '1,250,000', note: 'Exclusive Full Cash Offer' },
    ],
  },

  register: {
    title: 'Secure Your Binghatti Property',
    subtitle:
      'Fill in your details, and our team will contact you with exclusive opportunities in Binghatti’s latest developments.',
    unitTypeOptions: ['Studio', '1 Bedroom', '2 Bedroom'],
    unitTypePlaceholder: 'Select Unit Type',
    submitLabel: 'Register your interest',
    consentText: 'By submitting, you agree to be contacted by Offplan Sale about this project.',
    successTitle: 'Thank you for registering',
    successMessage: 'Our property consultant will contact you shortly with the latest details on The Arts District.',
  },

  footer: {
    brand: 'Offplan Sale',
    logoSrc: '/images/the-arts-district-footer-logo.png', // shown white on the black footer
    logoAlt: 'Binghatti',
    // Links show once a URL is filled in (pages/PDFs about how Offplan Sale handles enquiries)
    links: [
      { label: 'Privacy Notice', href: '' },
      { label: 'Terms of Use', href: '' },
    ],
    copyrightName: 'Offplan Sale', // whoever runs this page and receives the leads
    disclaimer:
      'Offplan Sale is an independent real estate broker. Images are for illustrative purposes only. Prices, specifications and availability are subject to change without notice.',
  },
}

export default theArtsDistrict
