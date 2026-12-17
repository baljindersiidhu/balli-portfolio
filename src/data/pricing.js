/**
 * Prices are null until finalised. In production a null price shows
 * "Quote after mockup" (true for every project); in development it shows [ADD PRICE].
 * Set `price` to a string like 'CA$1,200' and `currencyNote` if useful.
 */
export const pricing = {
  note: 'Final pricing depends on your project’s requirements. You’ll get a clear, fixed quote after the free mockup — before any payment.',
  paymentNote: '50% upfront via PayPal or Wise.',
  packages: [
    {
      id: 'starter',
      number: '01',
      name: 'Starter',
      price: null, // [ADD PRICE]
      suitableFor: 'Small businesses that need a professional online presence.',
      features: [
        'Custom-designed website',
        'Responsive on every device',
        'Essential business pages',
        'Contact form',
        'Basic SEO setup',
        'Deployment assistance',
      ],
      cta: 'Start with a free mockup',
      highlighted: false,
    },
    {
      id: 'business',
      number: '02',
      name: 'Business',
      price: null, // [ADD PRICE]
      suitableFor: 'Established businesses that want a stronger online presence.',
      features: [
        'Everything in Starter',
        'Additional custom pages',
        'Advanced UI interactions',
        'Service-specific landing pages',
        'Enhanced SEO setup',
        'Third-party integrations',
      ],
      cta: 'Start with a free mockup',
      highlighted: true,
    },
    {
      id: 'custom',
      number: '03',
      name: 'Custom',
      price: null, // [ADD PRICE]
      suitableFor: 'Businesses that need more advanced functionality.',
      features: [
        'Custom front end',
        'Back-end development where required',
        'REST API integrations',
        'Database functionality',
        'Authentication where required',
        'Custom business workflows',
      ],
      cta: 'Discuss your project',
      highlighted: false,
    },
  ],
}

export default pricing
