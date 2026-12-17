/**
 * Answers may contain `{{PLACEHOLDER: …}}` tokens for details still to confirm.
 * In development they render as gold [ADD …] tags; in production the sentence
 * containing a token is removed, so visitors never see an unfinished promise.
 */
export const faq = [
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. I already build websites for clients in Canada, and I work with businesses in the United States and Australia. Everything — calls, design reviews, payments — works remotely.',
  },
  {
    q: 'How does the free homepage mockup work?',
    a: 'Tell me about your business through the form or by email. I review what you need and prepare a homepage concept showing how your new site could look. If you like it, we discuss the full website. If not, you owe nothing.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'It depends on the number of pages and features. You’ll get a timeline with your quote, before any payment. {{PLACEHOLDER: Add a typical range, e.g. “Most small business sites take X–Y weeks.”}}',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'PayPal or Wise.',
  },
  {
    q: 'Do you require an upfront payment?',
    a: 'Yes — 50% upfront, after you have approved the homepage mockup and the quote. {{PLACEHOLDER: Confirm when the remaining 50% is due, e.g. “The remaining 50% is due before launch.”}}',
  },
  {
    q: 'Who manages hosting and domain registration?',
    a: 'I can set up deployment and guide you through registering your domain. {{PLACEHOLDER: Confirm your policy — who pays for hosting and whose name the accounts are in.}}',
  },
  {
    q: 'How many revisions are included?',
    a: 'Revisions are agreed in your quote so there are no surprises. {{PLACEHOLDER: Add the number of revision rounds included.}}',
  },
  {
    q: 'Will my website work on mobile?',
    a: 'Yes. Most of your customers will find you on their phone, so every site is designed and tested for phones first, then tablets and desktops.',
  },
  {
    q: 'Can you redesign my existing website?',
    a: 'Yes. Send me the link and I’ll include a redesigned homepage in your free mockup, so you can compare old and new side by side.',
  },
  {
    q: 'Do you provide maintenance after launch?',
    a: 'Yes. I offer ongoing maintenance for content updates, fixes and technical support. {{PLACEHOLDER: Add how maintenance is billed — monthly or per request.}}',
  },
]

export default faq
