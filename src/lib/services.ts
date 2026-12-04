export interface ServiceDuration {
  duration: string
  price: number
  /** Direct Vagaro booking link for this service + duration. Falls back to /book when absent. */
  vagaroUrl?: string
}

export interface Service {
  id: string
  name: string
  shortName: string
  description: string
  longDescription: string
  image: string
  imageAlt: string
  durations: ServiceDuration[]
  featured?: boolean
  tag?: string
  detailHref?: string
  startingPrice?: number
}

export interface Addon {
  name: string
  description: string
  price: number
}

export const BOOKING_URL = '/book'

// Vagaro "In Website" booking widget (Vagaro → Settings → Online Booking → Widgets).
// Regenerate the embed code in Vagaro and paste its <script src> here if the widget changes.
export const VAGARO_WIDGET_SRC =
  'https://www.vagaro.com//resources/WidgetEmbeddedLoader/OZqqDZ0mEJacT3qmV35y79oz34mC2PeFJ4mC30m9cyUeJUtjP0dDxkJEvwRapWUgZawifCs7fYJEPwMc8?v=w38jQthe0zyaxTGKJRFd4KU4TFYbmxo32QXlSGG9OQr#'
// Direct Vagaro links for Cryo T-Shock treatments. Not used while Cryo is
// email-appointment only — wire into src/app/cryo-t-shock/page.tsx to re-enable.
export const CRYO_VAGARO_LINKS = [
  { label: 'Body Sculpting', url: 'https://www.vagaro.com/cl/ftNOV9gQVdyiqtJwU85yDAvesgtjshUBjDtU-VYGyN0=' },
  { label: 'Small Area', url: 'https://www.vagaro.com/cl/InUXEgYqnSMxOlSrlWxYBk5eDZiaWpWcJC3RZRHxJas=' },
  { label: 'Facial', url: 'https://www.vagaro.com/cl/66E2BWMRAapB8gx2FoTO3vXRDdqWjlj86oyqt0MyJao=' },
]

// Direct Vagaro booking page — fallback if the embedded widget can't load.
export const VAGARO_BOOKING_PAGE = 'https://www.vagaro.com/kaomassage'
export const PHONE = '1 (408) 966-3188'
export const EMAIL = 'bookings@kaomassage.com'
export const ADDRESS = '20540 Stevens Creek Blvd Studio 26'
export const CITY_STATE_ZIP = 'Cupertino, CA 95014'
export const INSTAGRAM_URL = 'https://instagram.com/kaothaimassage'
export const GOOGLE_MAPS_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3169.5!2d-122.0!3d37.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zKao+Thai+Massage!5e0!3m2!1sen!2sus!4v1'

export const BUSINESS_HOURS = [
  { day: 'Monday', hours: '10:00 AM – 8:00 PM' },
  { day: 'Tuesday', hours: '10:00 AM – 8:00 PM' },
  { day: 'Wednesday', hours: '10:00 AM – 8:00 PM' },
  { day: 'Thursday', hours: '10:00 AM – 8:00 PM' },
  { day: 'Friday', hours: '10:00 AM – 8:00 PM' },
  { day: 'Saturday', hours: '9:00 AM – 7:00 PM' },
  { day: 'Sunday', hours: '10:00 AM – 6:00 PM' },
]

export const services: Service[] = [
  {
    id: 'traditional-thai',
    name: 'Traditional Thai Massage',
    shortName: 'Thai Massage',
    description: 'A therapeutic art combining acupressure, assisted stretching, and energy work along the body\'s natural healing pathways.',
    longDescription: 'Rooted in ancient Ayurvedic healing traditions, Traditional Thai Massage works along the body\'s energy meridians — known as "Sen" lines — to release tension, improve flexibility, and restore energetic flow. Performed fully clothed on a floor mat, this technique uses rhythmic pressure, joint mobilization, and assisted yoga-like stretches to create a deeply restorative experience unlike any other massage modality.',
    image: 'https://images.unsplash.com/photo-1741522509438-a120c0bb5e88?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Therapist applying bodywork during a traditional Thai massage session',
    featured: true,
    tag: 'Most Popular',
    durations: [
      {
        duration: '60 min',
        price: 110,
        vagaroUrl: 'https://www.vagaro.com/cl/fUrSCm9sMcQDZVQexVZ0bEvCHMnb4MCq7fsWSikd-Gw=',
      },
      {
        duration: '90 min',
        price: 160,
        vagaroUrl: 'https://www.vagaro.com/cl/qY57gIKuBWdsVA8uSm1DvCVmy-G4k28FDc1eUYVXnLg=',
      },
      {
        duration: '120 min',
        price: 210,
        vagaroUrl: 'https://www.vagaro.com/cl/XcWOGUOFDl1DISdpxh-SkHSPA0eRcTVH7OsbjU5v6bM=',
      },
    ],
  },
  {
    id: 'thai-combination',
    name: 'Thai Combination Massage',
    shortName: 'Thai Combination',
    description: 'The best of both worlds — blending traditional Thai techniques with Western massage for total body balance.',
    longDescription: 'Our Thai Combination Massage artfully merges the stretching and pressure-point work of Traditional Thai Massage with the smooth flowing strokes of Swedish relaxation. This balanced approach addresses muscular tension while simultaneously promoting deep calm, making it an ideal choice for those who want both therapeutic and relaxation benefits in a single session.',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Therapist working with both hands on a client\'s back and shoulders',
    featured: true,
    durations: [
      {
        duration: '60 min',
        price: 105,
        vagaroUrl: 'https://www.vagaro.com/cl/zpe0nk-k8i7IxE5RAnil0ZYQ25K0BaizuScf~pcZQow=',
      },
      {
        duration: '90 min',
        price: 155,
        vagaroUrl: 'https://www.vagaro.com/cl/Hb9UOb--hoMnDi9l64pwkpOfYQeTgT1pq0gcOuXAooQ=',
      },
      {
        duration: '120 min',
        price: 205,
        vagaroUrl: 'https://www.vagaro.com/cl/qm-EThPRhHAupuNbu0-77nlgjpGoQtMpfGbczs8e0x8=',
      },
    ],
  },
  {
    id: 'deep-tissue',
    name: 'Deep Tissue Massage',
    shortName: 'Deep Tissue',
    description: 'Targeted therapeutic work reaching deep muscle layers to dissolve chronic tension and restore mobility.',
    longDescription: 'Our Deep Tissue Massage uses firm, deliberate pressure and slow strokes to reach the deeper layers of muscle and connective tissue. Especially beneficial for chronic pain, postural issues, and areas of persistent tightness, this treatment goes beyond surface relaxation to create lasting relief. Our therapists are trained to listen to your body, adjusting pressure and technique to meet your specific therapeutic needs.',
    image: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Therapist applying firm pressure to a client\'s back muscles during deep tissue massage',
    featured: true,
    durations: [
      {
        duration: '60 min',
        price: 120,
        vagaroUrl: 'https://www.vagaro.com/cl/WjNsF5Jiz7mKqZv0HoV1quENMbduDpbZkDdgczxQPVg=',
      },
      {
        duration: '90 min',
        price: 175,
        vagaroUrl: 'https://www.vagaro.com/cl/39e2veSDw3elWcaKpz3sAfpPx8jCQ2E848R3r2lOMX8=',
      },
      {
        duration: '120 min',
        price: 230,
        vagaroUrl: 'https://www.vagaro.com/cl/4RlqtvrIEuYS3KzmOO4fuA3OOwelPi1WY9hGvYunqFM=',
      },
    ],
  },
  {
    id: 'swedish',
    name: 'Swedish Relaxation Massage',
    shortName: 'Swedish',
    description: 'The classic full-body relaxation massage, using gentle flowing strokes to melt away stress and tension.',
    longDescription: 'Our Swedish Relaxation Massage uses long, gliding strokes, light kneading, and rhythmic tapping to promote deep relaxation throughout the entire body. This gentle yet effective modality improves circulation, eases muscle tension, and activates the parasympathetic nervous system — leaving you in a state of profound calm. Ideal for first-time massage clients or those simply seeking restorative rest.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Client resting in prone position during a calming Swedish relaxation massage',
    durations: [
      {
        duration: '60 min',
        price: 105,
        vagaroUrl: 'https://www.vagaro.com/cl/8lZBhmMIX4e8DdFY1P8uNkGP4xLtlcv~FRjRlkagBFs=',
      },
      {
        duration: '90 min',
        price: 155,
        vagaroUrl: 'https://www.vagaro.com/cl/CXI17r8cAfu7Xbdv0vdbMCaa4aPkt3Rh0-TbNBU1EEo=',
      },
      {
        duration: '120 min',
        price: 205,
        vagaroUrl: 'https://www.vagaro.com/cl/Ue8-qs4i6NnmnaKhFg3b5tTTofkN8zrNuOEJkaaraUQ=',
      },
    ],
  },
  {
    id: 'aromatherapy',
    name: 'Aromatherapy Massage',
    shortName: 'Aromatherapy',
    description: 'Swedish massage elevated with therapeutic essential oils, chosen to balance mind, body, and spirit.',
    longDescription: 'Aromatherapy Massage combines the healing power of touch with the science of plant-based essential oils. Our therapists select from a curated collection of premium oils — including lavender, eucalyptus, and lemongrass — to craft a sensory experience tailored to your needs. Whether you seek stress relief, immune support, or emotional balance, the oils are blended and applied to create a truly holistic healing session.',
    image: 'https://images.unsplash.com/photo-1672015521020-ab4f86d5cc00?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Natural massage oil bottles and botanicals arranged for an aromatherapy session',
    durations: [
      {
        duration: '60 min',
        price: 115,
        vagaroUrl: 'https://www.vagaro.com/cl/hsXzmvPt2JlCexQUd6SQUAFj0P4rt-V5WAwpTnO4Yac=',
      },
      {
        duration: '90 min',
        price: 165,
        vagaroUrl: 'https://www.vagaro.com/cl/pO3bL46pxH8J2GnRYeiE9l9pRRmQbkCawbRLNVNcnhI=',
      },
      {
        duration: '120 min',
        price: 220,
        vagaroUrl: 'https://www.vagaro.com/cl/IGpmYO6jTt5ksDYBa4Vx1KG2z9xT~dYQXWLppRPlqrk=',
      },
    ],
  },
  {
    id: 'hot-stone',
    name: 'Hot Stone Massage',
    shortName: 'Hot Stone',
    description: 'Smooth heated basalt stones melt tension from the deepest muscles for an extraordinary therapeutic experience.',
    longDescription: 'Hot Stone Massage uses polished, heated basalt stones placed on key energy centers of the body and incorporated directly into the massage strokes. The penetrating heat loosens tight muscles, improves circulation, and allows our therapists to work more deeply with less pressure. The result is a profoundly relaxing and therapeutic experience that addresses both physical tension and energetic imbalance.',
    image: 'https://images.unsplash.com/photo-1696841212541-449ca29397cc?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Heated basalt stones placed along a client\'s back during hot stone massage',
    tag: 'Signature',
    durations: [
      {
        duration: '60 min',
        price: 130,
        vagaroUrl: 'https://www.vagaro.com/cl/iW1W~43TgnkZyEPkmLxcTPVWcSFFXVolxR~-7rl6JeA=',
      },
      {
        duration: '90 min',
        price: 185,
        vagaroUrl: 'https://www.vagaro.com/cl/MyogjXRnfb2SWMGnKl4YQRiAmal3y0JOEZ9B2rsY724=',
      },
      {
        duration: '120 min',
        price: 240,
        vagaroUrl: 'https://www.vagaro.com/cl/k~pqar3z3dwt2DYfrW-RF6d3QqhpUExDuTy~T2yzQro=',
      },
    ],
  },
  {
    id: 'foot-reflexology',
    name: 'Foot Reflexology',
    shortName: 'Foot Reflexology',
    description: 'A precise pressure-point therapy on the feet that promotes healing and balance throughout the entire body.',
    longDescription: 'Foot Reflexology is based on the principle that specific points on the feet correspond to organs and systems throughout the body. By applying precise pressure to these reflex points, our therapists stimulate the body\'s natural healing processes, reduce stress, and restore energetic balance. A wonderful standalone treatment or complement to any full-body massage.',
    image: 'https://images.unsplash.com/photo-1675159364623-6938e10245f0?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Therapist applying precise pressure to reflex points on a client\'s foot',
    durations: [
      {
        duration: '30 min',
        price: 60,
        vagaroUrl: 'https://www.vagaro.com/cl/Uw~YvBbSRTxUhkgH5LAbNXMbynHkMr8Tub3S6fQMkv8=',
      },
      {
        duration: '60 min',
        price: 95,
        vagaroUrl: 'https://www.vagaro.com/cl/OZhBROQFKJAmui9rLxF~UATjiPhsmVIQ3DHZywk7YDk=',
      },
    ],
  },
  {
    id: 'cryo-t-shock',
    name: 'Cryo T-Shock',
    shortName: 'Cryo T-Shock',
    description: 'Italian-engineered thermal therapy for body contouring, cellulite reduction, and skin rejuvenation — no needles, no downtime.',
    longDescription: 'Cryo T-Shock alternates warm and cold cycles on targeted areas of the body or face to trigger fat-cell apoptosis, tighten skin, smooth cellulite, and brighten the complexion. Each protocol is customized to your goals, with best results across a series of 5–10 sessions.',
    image: '/cryo-hero.jpg',
    imageAlt: 'Toned female torso illustrating body-contouring results from Cryo T-Shock thermal therapy',
    tag: 'New',
    detailHref: '/cryo-t-shock',
    startingPrice: 350,
    durations: [],
  },
  {
    id: 'head-neck-shoulder',
    name: 'Head / Neck / Shoulder Relief',
    shortName: 'HNS Relief',
    description: 'Targeted relief for the areas most affected by stress, screen time, and modern life.',
    longDescription: 'Our Head, Neck & Shoulder treatment is a focused, therapeutic session designed to address the most common areas of tension in modern life. Using a combination of acupressure, stretching, and targeted massage techniques, this session releases the compression and tightness that accumulates from long hours at a desk, poor posture, or stress. An excellent express option for those short on time but in need of real relief.',
    image: 'https://images.unsplash.com/photo-1700522924565-9fad1c05469e?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Therapist working on a client\'s upper back and shoulder muscles in a professional spa',
    durations: [
      {
        duration: '30 min',
        price: 65,
        vagaroUrl: 'https://www.vagaro.com/cl/1H6GAmK9RllCgQwbiyB7qsrDdOGf~1yxt-lnAH470hg=',
      },
    ],
  },
]

export const addons: Addon[] = [
  {
    name: 'CBD Enhancement',
    description: 'Premium CBD-infused oil for deeper anti-inflammatory relief and enhanced relaxation',
    price: 20,
  },
  {
    name: 'Hot Stone Add-On',
    description: 'Add the healing warmth of heated basalt stones to any massage session',
    price: 20,
  },
  {
    name: 'Aromatherapy Add-On',
    description: 'Elevate your session with a custom-blended therapeutic essential oil',
    price: 15,
  },
]

export const featuredServices = services.filter((s) => s.featured)
