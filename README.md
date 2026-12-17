# Balli — Freelance Web Developer Website

A website built to win clients for Baljinder Singh (Balli), a full-stack web developer. Its job is to convince small-business owners (trades, cafés, local services, e-commerce) in Canada, the USA and Australia to ask for a **free homepage mockup**.

- **Routes:** `/` (home), `/work/:slug` (one case study per project), anything else → 404
- **All content lives in `src/data/`.** Components contain no copy about projects, prices or FAQs.
- **Nothing is invented.** Missing facts show as gold `[ADD …]` tags in development and are hidden in production.

---

## Design system — “Paper & Ink”

Swiss/editorial: warm paper, ink, **one** accent. Square corners and hairline rules instead of cards and pills.

| Token | Light (paper, default) | Dark (ink) | Used for |
|---|---|---|---|
| `--bg` | `#F1EDE4` | `#141311` | Page |
| `--bg-2` | `#E8E2D6` | `#1C1B18` | Alternate bands (services, pricing) |
| `--ink` / `--ink-2` | `#151512` / `#3B3934` | `#EEE9DF` / `#CFC9BD` | Text |
| `--muted` | `#69655C` | `#9C968A` | Metadata |
| `--accent` | `#D2421F` vermilion | `#EF5F3E` | Rules, marks, hover fills |
| `--accent-ink` | `#B0361A` | `#F37A5D` | Accent as text (AA contrast) |
| `--invert-*` | ink band on paper | paper band on ink | The free-mockup band |

**Type:** Instrument Serif (voice: italics, numerals, prose), Geist Variable (structure: headlines, UI, body), Geist Mono (small uppercase metadata). All self-hosted via Fontsource; the above-the-fold files are preloaded. The scale is fluid (`clamp()`) and lives in `src/styles/globals.css`.

## Tech stack

| Purpose | Choice |
|---|---|
| App | React 19 + Vite 8, React Router 7 (case studies lazy-loaded and pre-fetched on idle) |
| Styling | Tailwind CSS v4 + semantic CSS custom properties (one component set for both themes) |
| Motion | Motion (`motion/react`), central config in `src/lib/animations.js` |
| React Bits | RotatingText, ScrollVelocity, VariableProximity, Magnet (see below) |
| Smooth scroll | Lenis, lazy-loaded, desktop + fine pointer only, off with reduced motion |
| Icons | lucide-react (arrows only) |
| SEO | React 19 `<title>`/`<meta>` + build-time HTML per route (`scripts/postbuild.mjs`) |
| Form | Formspree via `fetch`, honeypot spam protection |

GSAP was not added — nothing here needs more than Motion.

### React Bits components (actually used)

Installed from the **official React Bits registry** (`<Name>-JS-TW`) — the same files `npx shadcn@latest add https://reactbits.dev/r/<Name>-JS-TW` writes. Because `reactbits.dev`/`ui.shadcn.com` were not reachable from the build environment, `scripts/add-reactbits.mjs` downloads the registry JSON (reactbits.dev first, the React Bits GitHub repo as fallback) and writes the files unchanged into `src/components/reactbits/`. `components.json` is included, so on your own machine you can also use the shadcn CLI directly.

| Component | Where | Configuration |
|---|---|---|
| **RotatingText** | Hero — “Websites for *landscapers / plumbers / electricians…*” | Character slide, 18 ms stagger, 2.2 s interval, Instrument Serif italic in accent; static first word with reduced motion |
| **ScrollVelocity** | Trust band under the hero — industries (serif) and countries (sans), two rows in opposite directions | Base velocity 28, velocity mapping 0–4×; static line with reduced motion. Local change: removed default `drop-shadow` |
| **VariableProximity** | Contact headline and the giant footer “Balli.” wordmark | Geist `wght` axis 380→800 (headline) / 560→900 (wordmark), gaussian falloff. Local change: removed its Google Fonts `@import`, uses self-hosted Geist |
| **Magnet** | Primary “free mockup” buttons (hero, offer band) | Strength 5, max offset 12px; ignores touch and reduced motion |

Each file starts with a header naming its source and any local change. They're excluded from lint (`.oxlintrc.json`) because they're vendored.

### Motion language — “ink & mask”

- **Page entrance:** nav drops in; a metadata strip staggers; the headline rises line by line out of masks; serif italic words animate per character; the Blossom print is uncovered by a clip-path wipe while the image settles from a slight zoom; the phone print follows.
- **Scroll:** section headlines rise from masks; project prints clip-reveal; list rows (meta, services, pricing, why-points) rise in short staggers; the process line fills with scroll progress; hero phone has light parallax. **Body paragraphs are never hidden.**
- **Projects:** image zoom on hover, accent underline sweeps under the title, and a vermilion “View case study” label follows the cursor (mouse only).
- **Navigation:** header condenses after scrolling; a 2px accent rule slides (`layoutId`) to the active section; the mobile menu wipes down with clip-path and its serif links rise in.
- **Services:** index rows expand in place (height animation); the plus folds into a minus.
- **Buttons:** accent fill wipes up from the bottom; the arrow swaps (old exits right, new enters left).
- **Routes:** the old page steps out in 0.2s; an ink panel lifts off the new page (first load excluded).
- **Reduced motion:** Motion's `reducedMotion="user"`, React Bits components fall back to static text, Lenis isn't loaded, CSS transitions collapse.

## Getting started

```bash
npm install
cp .env.example .env     # then fill in the values
npm run dev              # http://localhost:5173 (placeholders visible)
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server. `[ADD …]` placeholder tags are visible. |
| `npm run build` | Production build to `dist/`, then `scripts/postbuild.mjs` writes per-route HTML, `404.html`, `sitemap.xml`, `robots.txt` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | oxlint |
| `npm run check:placeholders` | Lists every unfinished value in `src/data/` |

Requires Node 20.19+ (22 recommended).

### Environment variables

| Variable | Required | Example |
|---|---|---|
| `VITE_FORMSPREE_ENDPOINT` | For the form to send | `https://formspree.io/f/abcdwxyz` |
| `VITE_SITE_URL` | For canonical URLs, OG tags, sitemap | `https://ballidev.com` (no trailing slash) |
| `VITE_SHOW_PLACEHOLDERS` | Optional | `true` to show `[ADD …]` tags in a production build |

Never commit `.env` (it's in `.gitignore`). Formspree endpoints are public by design. They are not secret keys.

---

## Contact form (Formspree)

1. Create a free account at formspree.io and verify **panjabicoder@gmail.com**.
2. Create a new form with that address as the recipient. Copy the endpoint (`https://formspree.io/f/xxxxxxx`).
3. Put it in `.env` locally and in Vercel → Settings → Environment Variables. Then redeploy.
4. Send a real test message from the live site and confirm it arrives. **Only then is the form "working".**

How it behaves:
- Client-side validation: required fields, email format, optional URL check. Errors appear inline, are linked with `aria-describedby`, and focus jumps to the first invalid field.
- Loading state, success state and error state (including Formspree's own error messages).
- Duplicate submissions are blocked while a request is in flight and after success.
- Spam: Formspree's `_gotcha` honeypot field. You can also turn on reCAPTCHA/Turnstile in the Formspree dashboard without code changes.
- **If no endpoint is set,** a dev-only notice appears. In production, submitting opens the visitor's email app with their details pre-filled, so an enquiry is never silently lost.
- The **Pricing** buttons pre-select the matching budget option in the form.

---

## Editing content

| File | Controls |
|---|---|
| `src/data/site.js` | Name, email, hero copy, trust bar, about text, portrait, mockup offer, contact options, social links, SEO title/description |
| `src/data/projects.js` | Projects → gallery cards, filters, case-study pages, sitemap, social previews |
| `src/data/services.js` | The four services |
| `src/data/process.js` | Process steps + "Why work with me" points |
| `src/data/pricing.js` | Packages, prices, notes |
| `src/data/faq.js` | FAQ. `{{PLACEHOLDER: …}}` sentences are hidden in production. |
| `src/data/testimonials.js` | Real testimonials only. The section stays hidden while this is empty. |
| `src/data/navigation.js` | Nav items (`id` = section id) |

### Adding a project

1. Put images in `public/projects/<slug>/`: `cover.webp` (about 1600×1000) and `mobile.webp` (about 780×1600). Add extra screenshots for the gallery.
2. Add an object to the `projects` array in `src/data/projects.js`. Copy an existing entry, give it a unique `slug` and set
   `coverImage: { src: '/projects/<slug>/cover.webp', width: 1600, height: 1000 }`.
3. That's it. The card, the filter (a new `category` creates a new filter button), the `/work/<slug>` page, the "next project" link, the sitemap and the social-preview HTML are all generated.

Any field left `null` or `[]` is hidden in production. In dev it shows an `[ADD …]` tag.

Tip: `npx @squoosh/cli --webp auto cover.png` (or any WebP exporter) keeps images small.

---

## How the main systems work

**Theme.** A tiny inline script in `index.html` sets `data-theme` before first paint: saved choice → system preference → light (paper). No flash. `useTheme` toggles it, saves to `localStorage` (`balli-theme`) and follows live system changes until the visitor picks a theme. All colours are semantic CSS variables in `src/styles/globals.css` with two palettes (paper and ink are two designed palettes, not an inversion).

**Animation.** See “Motion language” above; all variants are in `src/lib/animations.js`.

**Smooth scroll.** Lenis loads after first paint, only on fine-pointer devices without reduced motion. All `#section` links go through `scrollToId()`, which uses Lenis or native scrolling, honours `scroll-padding-top` and moves focus to the target section for keyboard and screen-reader users.

**SEO.** Each page renders its own title, description, canonical and OG/Twitter tags. After build, `postbuild.mjs` writes `dist/work/<slug>/index.html` with those tags baked in, so link previews (WhatsApp, LinkedIn, iMessage) and crawlers see them without running JS. JSON-LD uses `ProfessionalService` + `Person` + `WebSite` (`src/lib/schema.js`) with only real facts: name, email, city, countries served, services. There is no street address, phone or registration. Case studies add `CreativeWork`.

---

## Project structure

```
src/
  components/
    layout/      Navbar, Footer, PageTransition, Seo
    sections/    Hero, TrustBar, SelectedWork, MockupOffer, Services, WhyBalli,
                 Process, Pricing, Testimonials, FAQ, Contact
    ui/          Button (+ArrowSwap), MagneticButton, Mask, ThemeToggle,
                 ProjectFeature, ProjectFilter, Accordion, ContactForm, Placeholder
    reactbits/   RotatingText, ScrollVelocity, VariableProximity, Magnet  (official registry files)
  data/          site, projects, services, process, pricing, testimonials, faq, navigation
  hooks/         useTheme, useActiveSection, useReducedMotion, useHashNav
  lib/           animations, scroll (Lenis), schema (JSON-LD), utils
  pages/         Home, CaseStudy, NotFound
  styles/        globals.css (tokens, type scale, components)
scripts/postbuild.mjs, scripts/add-reactbits.mjs
docs/            DEPLOYMENT.md, BACKEND-PLAN.md, MISSING-CONTENT.md, QA-REPORT.md
```

See **docs/DEPLOYMENT.md** to go live, **docs/MISSING-CONTENT.md** for what to supply, **docs/QA-REPORT.md** for test results and **docs/BACKEND-PLAN.md** for Phase 2.

## Credits

React Bits components © David Haz (DavidHDev/react-bits), MIT licence. Each file says where it came from and what (if anything) changed.
