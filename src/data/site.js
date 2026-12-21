/**
 * Global site content. Everything a visitor reads that isn't a project, service,
 * price or FAQ lives here. Values set to `null` are treated as "not provided yet":
 * in development they show as a gold [ADD …] tag, in production they are hidden.
 */
export const site = {
  name: 'Baljinder Singh',
  brand: 'Balli',
  title: 'Full-Stack Web Developer',
  location: 'Chandigarh, India',
  email: 'panjabicoder@gmail.com',

  // Set VITE_SITE_URL in .env / Vercel. Used for canonical URLs, OG tags and the sitemap.
  url: (
    import.meta.env?.VITE_SITE_URL ||
    (typeof process !== 'undefined' && process.env?.VITE_SITE_URL) ||
    'https://balli-portfolio.vercel.app'
  ).replace(/\/$/, ''),

  social: {
    github: null, // [ADD GITHUB URL] e.g. 'https://github.com/your-handle'
    linkedin: null, // [ADD LINKEDIN URL]
  },

  markets: [
    { code: 'CA', name: 'Canada', note: 'Active clients' },
    { code: 'US', name: 'United States', note: 'Taking projects' },
    { code: 'AU', name: 'Australia', note: 'Taking projects' },
  ],

  seo: {
    title: 'Balli — Websites for service businesses | Baljinder Singh, Web Developer',
    description:
      'I design and build professional websites for landscapers, plumbers, electricians, roofers, cafés and other local businesses in Canada, the USA and Australia. Get a free homepage mockup before you pay anything.',
  },

  hero: {
    // Three deliberate lines. `italic` words are set in the serif.
    lines: [
      [{ text: 'I build websites' }],
      [{ text: 'that help ' }, { text: 'local businesses', italic: true }],
      [{ text: 'win more customers.' }],
    ],
    intro:
      'Hi, I’m Balli — an independent web developer. I design and build websites that make service businesses look credible online and turn visitors into enquiries.',
    rotatingPrefix: 'Websites for',
    // Who the site is for — rotates in the hero (React Bits RotatingText)
    rotating: ['landscapers', 'plumbers', 'electricians', 'roofers', 'cleaners', 'cafés', 'local shops'],
    primaryCta: { label: 'Get a free homepage mockup', href: '#contact' },
    secondaryCta: { label: 'See selected work', href: '#work' },
    availability: 'Taking new projects',
    trustLine: 'Working with businesses across Canada, the USA and Australia.',
  },

  about: {
    label: 'Why work with me',
    heading: 'One developer. Fully accountable for your website.',
    intro: [
      'I’m Baljinder Singh — most people call me Balli. I’m a full-stack web developer based in Chandigarh, India, building websites for businesses in Canada and beyond.',
      'When you hire me, you get the person who actually designs and writes your website, from the first mockup to launch day and after.',
    ],
    portrait: null, // [ADD PORTRAIT] e.g. { src: '/balli.webp', width: 800, height: 1000 } — a real photo builds trust
  },

  trust: {
    // Scroll-velocity band (React Bits ScrollVelocity)
    band: ['Landscapers', 'Plumbers', 'Electricians', 'Roofers', 'Cleaners', 'Cafés & restaurants', 'Local services', 'Online stores'],
    headline: 'Already building websites for clients in Canada.',
    body: 'You work directly with the person building your site — one point of contact, written updates, and a clear plan before any payment.',
  },

  mockupOffer: {
    label: 'Free homepage mockup',
    title: 'See your new homepage before you spend a cent.',
    body: 'Send me your business details and I’ll design a homepage concept for you. If you like the direction, we talk about the full site. If not, you’ve lost nothing.',
    cta: 'Request my free mockup',
  },

  contact: {
    eyebrow: 'Start here',
    headline: 'Let’s build a website your customers will trust.',
    body: 'Tell me a little about your business. I’ll review your requirements and get back to you.',
    responseNote: null, // [ADD RESPONSE TIME] e.g. 'I reply within one business day.' — only add if you can keep it.
    industries: [
      'Landscaping',
      'Plumbing',
      'Electrical',
      'Roofing',
      'Cleaning',
      'Café / restaurant',
      'Other local service',
      'E-commerce',
      'Something else',
    ],
    // Budget choices map to packages so no figures are needed until pricing is final.
    budgets: [
      'Not sure yet — I’d like advice',
      'Starter package',
      'Business package',
      'Custom project',
    ],
  },

  footer: {
    blurb: 'Websites for service businesses that want to look credible online and win more enquiries. Designed and built by Baljinder Singh in Chandigarh, for clients worldwide.',
  },
}

export default site
