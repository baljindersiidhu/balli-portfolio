/**
 * Projects drive the gallery, the filters, the case-study routes, the sitemap
 * and the per-route social preview HTML. To add a project, append an object
 * with a unique `slug` — nothing else in the codebase needs to change.
 *
 * Rules:
 * - Only real projects and real facts. Unknown fields stay `null`.
 * - `null` text fields render as a visible [ADD …] tag in development and are
 *   hidden in production. `coverImage: null` renders a labelled placeholder frame.
 * - Images go in /public/projects/<slug>/ (WebP/AVIF, ~1600px wide for covers).
 *   Set width/height so the browser can reserve space and avoid layout shift.
 *
 * `status`: 'live' (publicly online) | 'completed' | 'in-progress' | 'archived'
 * `kind`:   'Client project' | 'Personal project'
 */
export const projects = [
  {
    id: 1,
    slug: 'blossom-landscaping',
    title: 'Blossom Landscaping',
    category: 'Trades',
    kind: 'Client project',
    location: 'Calgary, Canada',
    year: null, // [ADD YEAR]
    featured: true,
    status: 'live',
    liveUrl: 'https://blossomlandscaping.ca',
    githubUrl: null, // client work — usually private
    shortDescription:
      'A multi-page, search-friendly website for a Calgary landscaping company, built to be found on Google for local searches.',
    background:
      'Blossom Landscaping is a landscaping business serving Calgary. The site is their main way of presenting services to homeowners and collecting quote requests.',
    problem:
      'The first version was a single-page application. It looked rich, but one-page apps give search engines very little to index — a problem for a local business that depends on people finding it on Google.',
    goals: [
      'Make every service discoverable by Google as its own page',
      'Target Calgary with local SEO',
      'Keep quote requests and contact forms working reliably',
      'Keep the site fast while serving many images',
    ],
    solution:
      'I rebuilt the site from a single-page app into a multi-page, SEO-focused architecture, then handled indexing end to end: sitemap, Google Search Console submission, and fixing SSL and indexing issues along the way.',
    designDecisions: null, // [ADD DESIGN DECISIONS] e.g. colour, layout or content choices and why
    implementation: [
      'Converted the SPA into a multi-page architecture so each service has its own indexable URL',
      'Built a shared CSS/JS build system used across all pages',
      'Created the XML sitemap (26 pages) and submitted it to Google Search Console',
      'Troubleshot SSL and indexing issues',
      'Configured Vercel routing with rewrites (vercel.json) and fixed client-side routing bugs',
      'Forms handled with EmailJS; images served through Cloudinary',
    ],
    features: [
      'Quote calculator',
      'Before / after image slider',
      'Quote and contact forms (EmailJS)',
      'Floating call, WhatsApp and free-quote buttons',
      'Service and service-area pages for local SEO',
      'Blog section',
    ],
    technologies: ['React', 'Tailwind CSS', 'EmailJS', 'Cloudinary', 'Vercel'],
    result: 'Live in production, with a 26-page sitemap submitted to Google Search Console.',
    verifiedOutcome: null, // [ADD VERIFIED RESULT] only real numbers the client has confirmed
    // Screenshots captured from the live site (desktop 1440px layout, mobile 390px).
    coverImage: { src: '/projects/blossom-landscaping/cover.webp', width: 1600, height: 966, alt: 'Blossom Landscaping homepage on desktop — “Transform your outdoor space in Calgary”' },
    mobileImage: { src: '/projects/blossom-landscaping/mobile.webp', width: 585, height: 1211, alt: 'Blossom Landscaping homepage on a phone' },
    screenshots: [
      { src: '/projects/blossom-landscaping/before-after.webp', width: 800, height: 500, alt: 'Before / after slider comparing a yard before and after landscaping', caption: 'Before / after slider' },
      { src: '/projects/blossom-landscaping/services.webp', width: 800, height: 500, alt: 'Services overview with photo cards for lawn care, snow removal and patios', caption: 'Services overview' },
      { src: '/projects/blossom-landscaping/detail-headline.webp', width: 800, height: 500, alt: 'Close-up of the homepage headline typography', caption: 'Hero typography' },
      { src: '/projects/blossom-landscaping/detail-cta.webp', width: 800, height: 500, alt: 'Close-up of the homepage calls to action: Get free quote, View projects, Call now', caption: 'Calls to action' },
      { src: '/projects/blossom-landscaping/process.webp', width: 800, height: 500, alt: 'Four-step process section', caption: 'Process section' },
    ],
  },
  {
    id: 2,
    slug: 'hi-ampere-electrical',
    title: 'Hi-Ampere Electrical',
    category: 'Trades',
    kind: 'Client project',
    location: 'Edmonton, Canada',
    year: null, // [ADD YEAR]
    featured: true,
    status: 'live',
    liveUrl: 'https://hiampere.ca',
    githubUrl: null,
    shortDescription:
      'A professional website for an Edmonton electrical contractor, built in React and Tailwind CSS.',
    background: 'Hi-Ampere Electrical is an electrical contractor based in Edmonton.',
    problem: null, // [ADD ACTUAL CLIENT PROBLEM]
    goals: [],
    solution: null, // [ADD WHAT YOU BUILT]
    designDecisions: null,
    implementation: [], // [ADD IMPLEMENTATION DETAILS]
    // Features visible on the live site (hiampere.ca).
    features: [
      '24/7 emergency banner with click-to-call',
      'Rotating hero headline and live “open now” status bar',
      'Sticky call bar on mobile and WhatsApp button',
      'Interactive services panel with one-click quote requests',
      'Project gallery with category filters',
      'Before / after comparison',
      'Testimonials, service areas and FAQ sections',
      'Free quote request form',
    ],
    technologies: ['React', 'Tailwind CSS'],
    result: 'Live in production for a paying client.',
    verifiedOutcome: null, // [ADD VERIFIED RESULT]
    coverImage: { src: '/projects/hi-ampere-electrical/cover.webp', width: 955, height: 597, alt: 'Hi-Ampere Electrical homepage on desktop — “Licensed electricians for EV chargers” with a live dispatch card' },
    mobileImage: { src: '/projects/hi-ampere-electrical/mobile.webp', width: 405, height: 878, alt: 'Hi-Ampere Electrical homepage on a phone, with a sticky “Call now · 24/7 emergency” bar' },
    screenshots: [
      { src: '/projects/hi-ampere-electrical/services.webp', width: 800, height: 500, alt: 'Interactive services panel listing eight electrical services, with Emergency Electrical Repairs selected', caption: 'Interactive services panel' },
      { src: '/projects/hi-ampere-electrical/why.webp', width: 800, height: 500, alt: 'Dark “Licensed people, honest prices” section with six reason cards', caption: 'Why Hi-Ampere' },
      { src: '/projects/hi-ampere-electrical/before-after.webp', width: 800, height: 500, alt: 'Before / after slider comparing an outdated electrical panel with a modern 200A breaker panel', caption: 'Before / after slider' },
      { src: '/projects/hi-ampere-electrical/gallery.webp', width: 800, height: 500, alt: 'Recent projects gallery with Residential, Commercial, Lighting and Emergency filters', caption: 'Project gallery with filters' },
    ],
  },
  {
    id: 4,
    slug: 'smartseat',
    title: 'SmartSeat',
    category: 'Web app',
    kind: 'Personal project',
    location: null,
    year: null,
    featured: true,
    status: 'live',
    liveUrl: 'https://smartseat-app.onrender.com',
    githubUrl: 'https://github.com/baljindersiidhu/SmartSeat',
    shortDescription:
      'A full-stack bus booking platform that sells each seat by the stretch, so one seat can carry several passengers on the same trip.',
    background:
      'A full-stack project built around a problem seen while booking intercity bus tickets in India, with passenger, bus operator and platform admin roles.',
    problem:
      'When a passenger gets off at Ludhiana, their seat rides empty to Amritsar, because normal booking sites sell a seat for the whole route. That wastes capacity on every multi-stop route.',
    goals: [
      'Sell one physical seat to several passengers whose journeys do not overlap',
      'Never double-book a seat, even when many people click it at the same moment',
      'Offer a seat-change plan when no single seat is free for the whole journey',
      'Give operators a dashboard that shows the revenue earned from resold stretches',
    ],
    solution:
      'Journeys are modelled as half-open segment ranges, so a seat is a timeline rather than a yes/no flag. A Spring Boot API runs the allocation engine and booking flow, and a React app shows live seat maps by stretch.',
    designDecisions:
      'The allocation engine is plain Java with no framework code, so it can be unit tested on its own. The backend is a modular monolith (auth, routes, trips, booking, payment, operator, admin), and payments sit behind one interface so a mock gateway and Razorpay can be swapped by configuration.',
    implementation: [
      'BitSet per seat: checking whether a seat is free on a stretch takes O(segments)',
      'Greedy farthest-reach seat-change plan, which uses the minimum number of seat changes',
      'Trip row locked with SELECT … FOR UPDATE while holding a seat; the losing request gets 409 Conflict',
      '10-minute seat holds that expire through a scheduled job',
      'Live seat updates over WebSocket (STOMP), sent only after the transaction commits',
      'JWT auth with role-based access for passengers, operators and admins',
      'E-ticket emails with QR codes, sent asynchronously after commit',
    ],
    features: [
      'Search by stretch, with fares charged per kilometre travelled',
      'Live seat map that frees seats at stops along the way',
      'Seat-change plan when no seat is free end to end',
      'Mock and Razorpay payments',
      'Operator dashboard with segment-resale revenue',
      'Admin panel for operators, stops and routes',
    ],
    technologies: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'WebSocket', 'Docker'],
    result:
      'Live demo on Render with a Neon PostgreSQL database. A JUnit test sends 20 simultaneous holds for one seat in CI (exactly one wins), and a k6 load test races 200+ users for one seat with zero double bookings.',
    verifiedOutcome: null,
    coverImage: { src: '/projects/smartseat/cover.webp', width: 943, height: 589, alt: 'SmartSeat homepage — “Book the stretch you ride.” with a bus search form over an illustrated Punjab highway' },
    mobileImage: { src: '/projects/smartseat/mobile.webp', width: 405, height: 878, alt: 'SmartSeat homepage and bus search form on a phone' },
    screenshots: [
      { src: '/projects/smartseat/seat-timeline.webp', width: 800, height: 500, alt: 'Diagram of seat 14 sold to three passengers on non-overlapping stretches between Chandigarh and Amritsar', caption: 'One seat, three passengers' },
      { src: '/projects/smartseat/routes.webp', width: 800, height: 500, alt: 'Popular routes grid with photo cards for Chandigarh to Amritsar, Delhi to Amritsar, Pathankot and Bathinda', caption: 'Popular routes' },
    ],
  },
  {
    id: 3,
    slug: 'shop-with-balli',
    title: 'Shop With Balli',
    category: 'E-commerce',
    kind: 'Personal project',
    location: null,
    year: null,
    featured: false,
    status: 'completed', // change to 'live' once liveUrl is added
    liveUrl: null, // [ADD LIVE LINK]
    githubUrl: null, // [ADD GITHUB LINK]
    shortDescription:
      'A React e-commerce storefront with product search, a persistent cart and a wishlist, built with Redux Toolkit.',
    background:
      'A personal project to build a complete shopping experience in React — the parts an online store actually needs, from browsing to checkout-ready cart.',
    problem:
      'Online shoppers expect their cart and saved items to survive a page refresh, and expect to find products quickly. The goal was to build those behaviours properly with predictable state management.',
    goals: [
      'Browse and search a real product catalogue',
      'Keep cart and wishlist between visits',
      'Move items between wishlist and cart easily',
    ],
    solution:
      'A React single-page store powered by the DummyJSON product API, with global state in Redux Toolkit and routing in React Router.',
    designDecisions: null,
    implementation: [
      'Redux Toolkit slices for cart and wishlist, both persisted to localStorage',
      'Product detail pages driven by route parameters (useParams)',
      'Search filtering across the product list',
      'Live cart and wishlist count badges in the navigation',
    ],
    features: [
      'Product listing and product detail pages',
      'Search filtering',
      'Cart with persistence',
      'Wishlist with per-item “Add to cart” and a bulk “Move to cart” action',
    ],
    technologies: ['React', 'Redux Toolkit', 'React Router', 'Tailwind CSS', 'DummyJSON API'],
    result: 'Complete, working storefront flow from product search to cart.',
    verifiedOutcome: null,
    coverImage: null,
    mobileImage: null,
    screenshots: [],
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)

/** Filters are generated from the data, so a new category appears automatically. */
export const projectCategories = ['All', ...new Set(projects.map((p) => p.category))]

export default projects
