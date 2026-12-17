/**
 * Structured data (JSON-LD). Pure function, also used at build time by the
 * Vite config and scripts/postbuild.mjs. Only facts that exist in the data
 * files — no invented address, phone or registration.
 */
import { services } from '../data/services.js'

export function siteJsonLd(site, url = site.url) {
  const sameAs = Object.values(site.social).filter(Boolean)
  const person = {
    '@type': 'Person',
    '@id': `${url}/#person`,
    name: site.name,
    alternateName: site.brand,
    jobTitle: site.title,
    email: `mailto:${site.email}`,
    url,
    address: { '@type': 'PostalAddress', addressLocality: 'Chandigarh', addressCountry: 'IN' },
    ...(sameAs.length ? { sameAs } : {}),
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      {
        '@type': 'ProfessionalService',
        '@id': `${url}/#service`,
        name: `${site.brand} — ${site.title}`,
        description: site.seo.description,
        url,
        email: site.email,
        founder: { '@id': `${url}/#person` },
        areaServed: site.markets.map((m) => ({ '@type': 'Country', name: m.name })),
        knowsAbout: ['Web design', 'Web development', 'React', 'Spring Boot', 'Local SEO'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Website services',
          itemListElement: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, description: s.summary },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${url}/#website`,
        url,
        name: `${site.brand} — Web Developer`,
        publisher: { '@id': `${url}/#person` },
      },
    ],
  }
}
