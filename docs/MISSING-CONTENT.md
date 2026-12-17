# Missing content checklist

Run `npm run dev`. Every `[ADD …]` or `[CONFIRM …]` tag on the page is something below. `npm run check:placeholders` lists them in the data files.

## Must have before launch

- [ ] **Formspree endpoint** → `VITE_FORMSPREE_ENDPOINT` (see README → Contact form). Send a real test message.
- [ ] **Domain** → `VITE_SITE_URL`
- [ ] **Higher-resolution screenshots** (biggest remaining visual upgrade). Real screenshots of the live sites are already in `public/projects/` — captured from blossomlandscaping.ca and hiampere.ca — but most desktop ones are only 800 px wide. Replace with 1600–2400 px wide WebP files (same names) update `width`/`height` in `src/data/projects.js`, then run `python scripts/image-variants.py`:
  - [ ] Blossom Landscaping: `before-after`, `services`, `process`, `detail-*` (cover is already 1600 px)
  - [ ] Hi-Ampere Electrical: `cover.webp` (desktop) + 2–4 gallery shots
  - [ ] Shop With Balli: `cover.webp`, `mobile.webp`, gallery — until then it shows as a text-only entry
- [ ] **Pricing**: the "starting from" price for Starter, Business and Custom (`src/data/pricing.js`). Until then the site says "Quoted after your free mockup".
- [ ] **FAQ details** to confirm (`src/data/faq.js`). These sentences are hidden on the live site until confirmed:
  - [ ] Typical build time range
  - [ ] When the remaining 50% is due
  - [ ] Hosting/domain policy (who pays, whose name the accounts are in)
  - [ ] Number of revision rounds
  - [ ] How maintenance is billed

## Case-study details

- [ ] **Blossom Landscaping:** year, design decisions, any **verified** results the client confirms (enquiries, rankings and so on). Check the problem/solution text I wrote from your notes and correct anything that isn't right.
- [ ] **Hi-Ampere Electrical:** add the problem, goals, what you built, implementation, year and results. The six “key features” were taken from what's visible on hiampere.ca — confirm they're your work.
- [ ] **Shop With Balli:** live URL, GitHub URL (then change `status` to `'live'`).

## Personal / trust

- [ ] **Portrait photo** → `public/balli.webp` (about 800×1000) and `site.about.portrait` in `src/data/site.js`. A real face matters a lot for remote hiring.
- [ ] **GitHub profile URL** → `site.social.github`
- [ ] **LinkedIn profile URL** → `site.social.linkedin`
- [ ] **Testimonial** (optional, real only) → `src/data/testimonials.js`. Ask Blossom or Hi-Ampere for 2–3 sentences and permission to use their name. The section appears automatically.
- [ ] **Response time** (optional) → `site.contact.responseNote`. Only add it if you can always keep it.

## Copy to double-check

These are reasonable but they are promises. Edit them if they don't match how you work:
- "Works with your time zone — calls scheduled around your working hours" (`src/data/process.js`)
- "Clear, fixed quote after the free mockup — before any payment" (`src/data/pricing.js`)
- Market notes "Active clients" / "Taking projects" (`src/data/site.js`)
