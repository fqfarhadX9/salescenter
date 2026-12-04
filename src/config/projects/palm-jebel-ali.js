/**
 * Palm Jebel Ali — The Beach Collection, Frond J by Nakheel (served at /palm-jebel-ali).
 *
 * Same layout and sections as Palm Springs (palm-springs.js); only the content differs.
 * Source: Nakheel price & payment plan sheet (23 Nov 2026) as published on
 * homes.me/hot/the-beach-collection-frond-j, plus Nakheel's Palm Jebel Ali travel times.
 * Prices, sizes and dates are subject to confirmation by the developer.
 *
 * Images: currently loaded from the i.heart.photos CDN (see `img()` below).
 * To host them yourself (recommended before running ads), save the files to
 * /public/images/palm-jebel-ali/ and point the paths below at them.
 */

const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

/** Render by image id; width 640 / 1280 / 1920. */
const img = (id, w = 1280) => `https://i.heart.photos/${id}/w${w}`

const palmJebelAli = {
  // URL: offplansale.com/<slug>
  slug: 'palm-jebel-ali',
  // Other addresses that redirect here
  aliases: ['palmjebelali', 'beach-collection', 'the-beach-collection', 'frond-j', 'palm-jebel-ali-villas'],

  // Card shown on the home page project list
  card: {
    title: 'Palm Jebel Ali — The Beach Collection',
    developer: 'Nakheel',
    location: 'Frond J, Palm Jebel Ali, Dubai',
    image: img('f99vq78'),
    tag: 'EOI Open',
    summary: 'Only 20 beachfront villas in five architect-designed styles, each with its own private beach.',
    facts: [
      { label: 'Type', value: 'Beach Villas' },
      { label: 'Bedrooms', value: '5 & 6' },
      { label: 'Payment', value: '70/30 plan' },
    ],
  },

  showNavbar: false,
  animatedButtons: true, // shine + pulse on all CTA buttons
  mobileCtaBar: false,

  seo: {
    title: 'Palm Jebel Ali Beach Villas by Nakheel | The Beach Collection, Frond J',
    description:
      'The Beach Collection on Frond J, Palm Jebel Ali — only 20 private-beach 5 & 6-bedroom villas by Nakheel. From AED 26.03M with a 70/30 payment plan. EOIs now open.',
  },

  brand: {
    name: 'Offplan Sale',
    subtitle: 'Villas · Dubai',
    logoSrc: '',
  },

  contact: {
    phone: '+971 4 000 0000',
    phoneHref: 'tel:+97140000000',
    whatsappHref: 'https://wa.me/971500000000',
    email: 'sales@example.com',
  },

  nav: [],

  hero: {
    mode: 'designed',
    // 'video': offer pill on top, the property video centred, Register Your EOI below (all screen sizes)
    layout: 'video',
    hideTitle: true, // headline + subtitle hidden visually (kept for SEO / screen readers)
    // titleLine1: 'Private Beachfront Villas on Palm Jebel Ali',
    titleLine1: '5 and 6-Bedroom Beach Villas on Palm Jebel Ali',
    titleLine2: 'The Beach Collection by Nakheel',
    imageAlt: 'Aerial view of Palm Jebel Ali beachfront villas, with the Dubai skyline beyond',
    background: {
      // Original aerial photo (not the UI mock-up). Full-bleed on every screen size.
      // image: '/images/hero/palm-jebel-ali-hero.jpeg',
      image: '/images/hero/palm-jebel-ali-hero1.png',
      position: '50% 50%', // desktop / landscape crop focus
      mobilePosition: '50% 55%', // phones / upright tablets crop focus
    },
    offer: {
      shine: true,
      highlight: { value: '70/30', text: 'Payment Plan' },
      price: { prefix: 'Starting from', value: 'AED 26.03M', suffix: '( USD 7.09M )' },
    },
    hideOfferOnPhones: true, // offer pill shows on tablet/desktop only
    bookCta: { label: 'Register Your EOI', href: '#enquire' },
  },

  form: {
    title: 'Get in Touch',
    subtitle: 'Leave your details and our property consultant will call you back with prices and availability.',
    submitLabel: 'Submit',
    purposeOptions: ['For Investment', 'For Personal Use', 'Both'],
    consentText: 'By submitting, you agree to be contacted about this project.',
    successTitle: 'Thank you!',
    successMessage: 'Your request has been received. A consultant will call you shortly.',
  },

  // Vertical property video (9:16). Desktop 1200px+: pinned on the right of the hero.
  // Tablet / phone: own section between the Hero and Key Highlights.
  // Remove this block to hide the video. Position on desktop: see .hero-designed__aside in index.css.
  video: {
    src: '/videos/palm-jebel-ali-property-tour.mp4',
    // Thumbnail shown before playback (no video data is downloaded until play is pressed).
    // Swap for a frame from the video, e.g. /videos/palm-jebel-ali-property-tour-poster.jpg
    poster: '/images/palm-jebel-ali-video-thumbnail.jpeg',
    posterPosition: '50% 50%',
    // Optional landscape thumbnail (e.g. 1920x1080) for the wide desktop frame. Without it the
    // portrait thumbnail is shown in full in the middle of the frame over a blurred copy of itself.
    // The wide thumbnail already has its own play button + "Watch the Tour", so the overlay ones are hidden on desktop.
    posterWide: '/images/palm-jebel-ali-desktop-video-thumbnail.jpg', // compressed copy of the .png (2.3 MB → smaller, same picture)
    title: 'Palm Jebel Ali property tour',
    playLabel: 'Watch the Tour',
    // Tablet / phone section text
    eyebrow: 'Property Tour',
    heading: 'Explore Palm Jebel Ali',
    subheading: 'Discover the villas, interiors and beachfront lifestyle.',
  },

  highlights: {
    // eyebrow: 'The Beach Collection · Frond J',
    eyebrow: 'Palm Jebel Ali By Nakheel',
    title: 'Key Highlights',
    image: img('hf0frhe'),
    imageBadge: { value: 'Completion', label: 'Est. March 2030' },
    items: [
      // { icon: 'Waves', title: 'Only 20 Villas, Each With Its Own Beach Frontage' },
      { icon: 'Home', title: '5 & 6-Bedroom Beach Villas in 5 Architect Designs' },
      { icon: 'Tag', title: 'Starting From AED 26.03M (USD 7.09M)' },
      { icon: 'CalendarCheck', title: '70/30 Payment Plan' },
      // { icon: 'Wallet', title: 'EOI Open: AED 100,000 Deposit Per Villa' },
      { icon: 'Wallet', title: '20% on Booking' },
      { icon: 'LayoutGrid', title: '7,724 – 8,558 sq ft Built-Up on ~7,400 – 7,700 sq ft Plots' },
      { icon: 'MapPin', title: 'Frond J, Palm Jebel Ali — 5 km Access Road to Sheikh Zayed Road' },
    ],
    ctas: [{ label: 'Book a Free Consultation', href: '#enquire' }],
  },

  amenities: {
    eyebrow: 'Life on the Sand',
    title: 'Amenities',
    description:
      'Every villa has a ground floor, two upper floors, a roof terrace and a lift to every level — with a garage, maid’s and driver’s rooms and laundry included',
    items: [
      { icon: 'Waves', title: 'Pool by the Sea', text: 'Space for a private pool on the beach side of every villa (built by the owner).', image: img('3aoqec7') },
      { icon: 'Sun', title: 'Beach Lounges', text: 'Sunken seating and open terraces that look straight out to the water.', image: img('w8xx10e') },
      { icon: 'Home', title: 'Family Rooms', text: 'A family or games room on the ground floor, a step from the garden and beach.', image: img('govdz06') },
      { icon: 'Building2', title: 'Studies & Home Offices', text: 'Ocean Whisper has a study; Baia Luna a timber-lined home office.', image: img('9aybmiz') },
      { icon: 'UtensilsCrossed', title: 'Show Kitchen & Dining', text: 'A show kitchen beside the main kitchen, and dining rooms facing the Gulf.', image: img('pf8tffk') },
      { icon: 'Sparkles', title: 'Roof Lounge & Terrace', text: 'A roof terrace and lounge for sunsets over the Arabian Gulf.', image: img('hf0frhe') },
    ],
  },

  // "Destinations"-style section after Amenities: five villa designs by five architects
  destinations: {
    layout: 'centered',
    titleBold: 'Five Architects,',
    titleLight: 'Five Beachfront Designs',
    background: img('2t0twt1', 1920),
    map: img('ij20fox'),
    mapAlt: 'Wave Crest beachfront villa on Frond J, Palm Jebel Ali',
    mapFramed: true,
    // Left-side slideshow (replaces `map` above). One image per villa — the same images
    // used and labelled for that villa elsewhere on this page. `slide` on an item below
    // makes that villa name clickable.
    slides: [
      {
        name: 'Bluejay',
        bedrooms: '6 Bedrooms',
        architect: 'SAOTA',
        image: img('f99vq78', 1280),
        srcSet: [[img('f99vq78', 640), 640], [img('f99vq78', 1280), 1280]],
        alt: 'Villa Bluejay by SAOTA — beachfront villa on Frond J, Palm Jebel Ali',
      },
      {
        name: 'Ocean Whisper',
        bedrooms: '6 Bedrooms',
        architect: 'SAOTA',
        // No exterior image of Ocean Whisper yet — this is its living room. Swap for an exterior when available.
        image: img('2cwjecr', 1280),
        srcSet: [[img('2cwjecr', 640), 640], [img('2cwjecr', 1280), 1280]],
        alt: 'Villa Ocean Whisper by SAOTA — living room with glass walls to the sea',
      },
      {
        name: 'Cyan Sky',
        bedrooms: '6 Bedrooms',
        architect: 'NAGA Architects',
        image: img('xm0xvu8', 1280),
        srcSet: [[img('xm0xvu8', 640), 640], [img('xm0xvu8', 1280), 1280]],
        alt: 'Villa Cyan Sky by NAGA Architects — beachfront villa with its cubic form',
      },
      {
        name: 'Wave Crest',
        bedrooms: '5 Bedrooms',
        architect: 'LW Design',
        image: img('ij20fox', 1280),
        srcSet: [[img('ij20fox', 640), 640], [img('ij20fox', 1280), 1280]],
        alt: 'Villa Wave Crest by LW Design — beachfront villa on Frond J, Palm Jebel Ali',
      },
      {
        name: 'Baia Luna',
        bedrooms: '5 Bedrooms',
        architect: 'WATG',
        image: img('6ex5be1', 1280),
        srcSet: [[img('6ex5be1', 640), 640], [img('6ex5be1', 1280), 1280]],
        alt: 'Villa Baia Luna by WATG — beachfront villa exterior',
      },
    ],
    tint: {
      base: '#12304d',
      multiply: 'rgba(15, 39, 64, 0.62)',
      gradient: 'linear-gradient(180deg, rgba(15,39,64,0) 0%, rgba(15,39,64,0.35) 55%, rgba(12,30,50,0.92) 100%)',
    },
    items: [
      { name: 'Bluejay', sub: '6 BR · SAOTA', iconName: 'House', slide: 0 },
      { name: 'Ocean Whisper', sub: '6 BR · SAOTA', iconName: 'Waves', slide: 1 },
      { name: 'Cyan Sky', sub: '6 BR · NAGA Architects', iconName: 'Building', slide: 2 },
      { name: 'Wave Crest', sub: '5 BR · LW Design', iconName: 'Palmtree', slide: 3 },
      { name: 'Baia Luna', sub: '5 BR · WATG', iconName: 'Gem', slide: 4 },
      { name: '20 Villas', sub: 'Only, on Frond J', iconName: 'Award' },
      { name: 'Private Beach', sub: 'For Every Villa', iconName: 'Sun' },
      { name: 'Lift & Roof Terrace', sub: 'In Every Home', iconName: 'Sparkles' },
    ],
    paragraphs: [
      'The Beach Collection is Nakheel’s line of villas set directly on the sand of Palm Jebel Ali. On Frond J, just 20 homes are spread across five designs from SAOTA, NAGA Architects, LW Design and WATG — from Bluejay’s central courtyard of timber and stone to Ocean Whisper’s glass walls and floating staircase, Cyan Sky’s cubic form, Wave Crest’s beachfront dining garden and Baia Luna’s double-height foyer and show garage.',
    ],
    cta: { label: 'Know More', href: '#enquire' },
  },

  floorPlans: {
    eyebrow: 'Layouts',
    title: 'Floor Plans',
    description:
      'Five beach villas over a ground floor, two upper floors and a roof terrace. Select a design to preview its layout.',
    lockPlans: true,
    sizeLabel: 'Total Built-Up Area',
    plans: [
      {
        id: 'bluejay',
        label: 'Bluejay',
        title: 'Bluejay · 6 Bedroom Villa',
        subtitle: 'By SAOTA · Plot 7,383 – 7,653 sq ft · From AED 26.03M',
        watermark: '6BR',
        variant: 5,
        image: img('acoro0a', 640),
        size: { sqft: '8,286', sqm: '769.8' },
      },
      {
        id: 'ocean-whisper',
        label: 'Ocean Whisper',
        title: 'Ocean Whisper · 6 Bedroom Villa',
        subtitle: 'By SAOTA · Plot 7,384 – 7,620 sq ft · From AED 26.03M',
        watermark: '6BR',
        variant: 5,
        image: img('ns3vm1y', 640),
        size: { sqft: '8,558', sqm: '795.1' },
      },
      {
        id: 'cyan-sky',
        label: 'Cyan Sky',
        title: 'Cyan Sky · 6 Bedroom Villa',
        subtitle: 'By NAGA Architects · Plot 7,383 – 7,682 sq ft · From AED 26.03M',
        watermark: '6BR',
        variant: 5,
        image: img('uja0xkz', 640),
        size: { sqft: '7,724', sqm: '717.6' },
      },
      {
        id: 'wave-crest',
        label: 'Wave Crest',
        title: 'Wave Crest · 5 Bedroom Villa',
        subtitle: 'By LW Design · Plot 7,384 – 7,591 sq ft · From AED 26.81M',
        watermark: '5BR',
        variant: 5,
        image: img('gf9a3og', 640),
        size: { sqft: '8,329', sqm: '773.8' },
      },
      {
        id: 'baia-luna',
        label: 'Baia Luna',
        title: 'Baia Luna · 5 Bedroom Villa',
        subtitle: 'By WATG · Plot 7,372 – 7,620 sq ft · From AED 26.81M',
        watermark: '5BR',
        variant: 5,
        image: img('8tpkau8', 640),
        size: { sqft: '8,197', sqm: '761.5' },
      },
    ],
    disclaimer:
      'Plans are indicative and not to scale. Areas are total built-up (garage included). Pools and landscaping are the owner’s responsibility. Final layouts, areas and prices are subject to confirmation by the developer.',
  },

  gallery: {
    eyebrow: 'Visual Tour',
    title: 'Gallery',
    description: 'Step inside the five beach villas of Frond J — from terraces over the sand to interiors finished in timber and stone.',
    images: [
      { src: img('3aoqec7'), alt: 'Cyan Sky villa pool at sunset on the beach', category: 'Exterior' },
      { src: img('2cwjecr'), alt: 'Ocean Whisper living room with glass walls to the sea', category: 'Interior' },
      { src: img('6ex5be1'), alt: 'Baia Luna beachfront villa exterior', category: 'Exterior' },
      { src: img('e995k97'), alt: 'Bluejay dining room', category: 'Interior' },
      { src: img('w8xx10e'), alt: 'Ocean Whisper sunken lounge facing the water', category: 'Lifestyle' },
      { src: img('aiz5zfc'), alt: 'Wave Crest main bedroom', category: 'Interior' },
      { src: img('xm0xvu8'), alt: 'Cyan Sky villa with its cubic form', category: 'Exterior' },
      { src: img('kv3f0ff'), alt: 'Baia Luna main bathroom', category: 'Interior' },
      { src: img('l4rj4o6'), alt: 'Baia Luna entrance and show garage', category: 'Lifestyle' },
      { src: img('2t0twt1'), alt: 'Palm Jebel Ali at dusk', category: 'Landscape' },
    ],
  },

  location: {
    layout: 'centered',
    eyebrow: 'Location',
    title: 'Frond J, Palm Jebel Ali',
    description:
      'Frond J sits on Palm Jebel Ali off Dubai’s southern coast, south-west of Dubai Marina and Palm Jumeirah, with a dedicated 5 km access road to Sheikh Zayed Road towards both central Dubai and Abu Dhabi.',
    map: img('2t0twt1'),
    mapAlt: 'Palm Jebel Ali at dusk',
    items: [
      { icon: 'TrainFront', name: 'UAE Exchange Metro Station', time: '16 min' },
      { icon: 'MapPin', name: 'Ibn Battuta Mall', time: '19 min' },
      { icon: 'Plane', name: 'Al Maktoum Int’l Airport (DWC)', time: '24 min' },
      { icon: 'Landmark', name: 'Expo City Dubai', time: '24 min' },
      { icon: 'Waves', name: 'Dubai Marina', time: '25 min' },
      { icon: 'Palmtree', name: 'Palm Jumeirah', time: '27 min' },
    ],
    note: 'Travel times are approximate (as published by Nakheel) and may vary depending on route, traffic and time of day.',
  },

  whyDubai: {
    eyebrow: 'Invest With Confidence',
    title: 'Why Dubai?',
    description:
      'A global city of opportunity, luxury and an unmatched lifestyle — with world-class infrastructure and a property market built for long-term growth.',
    image: unsplash('photo-1512453979798-5ea266f8880c', 2200),
    items: [
      { icon: 'Globe2', title: 'Global Business Hub', text: 'A gateway between East and West, home to thousands of international companies.' },
      { icon: 'Palmtree', title: 'World-Class Lifestyle', text: 'Beaches, fine dining, top schools and year-round sunshine.' },
      { icon: 'Plane', title: 'Exceptional Connectivity', text: 'One of the world’s busiest international airports, with most of the world within an 8-hour flight.' },
      { icon: 'TrendingUp', title: 'Investment Appeal', text: 'No personal income tax, freehold ownership for foreigners and long-term residency options for property investors.' },
      { icon: 'TrainFront', title: 'Modern Infrastructure', text: 'Metro, road networks and smart-city services built for the future.' },
      { icon: 'ShieldCheck', title: 'Safe & Stable', text: 'Consistently ranked among the safest cities in the world.' },
    ],
  },

  developer: {
    eyebrow: 'The Developer',
    name: 'Nakheel',
    logoSrc: '/images/palm-jebel-ali-logo.png',
    intro: 'Nakheel: The Developer Behind Dubai’s Palms',
    body: [
      'Nakheel, part of Dubai Holding, is the master developer that shaped Palm Jumeirah and Dubai Islands — and is now building Palm Jebel Ali, its largest island yet.',
      'The Beach Collection is Nakheel’s line of villas placed directly on the island’s sand, designed with some of the world’s leading architecture studios. Frond J is its most exclusive release, with just 20 homes.',
    ],
    stats: [
      { icon: 'Palmtree', value: 'Palm Jumeirah', label: 'Delivered' },
      { icon: 'Landmark', value: 'Dubai Islands', label: 'In progress' },
      { icon: 'Waves', value: 'Palm Jebel Ali', label: 'In progress' },
    ],
    statsNote: 'A landmark legacy: selected Nakheel communities.',
    pillars: [],
  },

  finalCta: {
    eyebrow: 'EOIs Now Open · Limited Villas',
    titleLine1: 'Secure Your Villa',
    titleLine2: 'on the Beach at Palm Jebel Ali',
    description:
      'Villas are allocated strictly in order of EOI deposit. Speak with our consultants for the latest prices, payment plan, floor plans and availability on Frond J.',
    image: img('6ex5be1'),
    perks: ['Latest price list & 70/30 payment plan', 'Full floor plans & 61-page brochure', 'EOI submission handled for you'],
  },

  footer: {
    showBrand: false,
    disclaimer:
      'All images are for illustrative purposes only. Specifications, prices and availability are subject to change and confirmation by the developer. A 4% Dubai Land Department registration fee and admin fee apply.',
  },
}

export default palmJebelAli
