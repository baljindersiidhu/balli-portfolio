# Balli — Freelance Web Developer Website

A website built to win clients for Baljinder Singh (Balli), a full-stack web developer. Its job is to convince small-business owners (trades, cafés, local services, e-commerce) in Canada, the USA and Australia to ask for a **free homepage mockup**.

- **Routes:** `/` (home), `/work/:slug` (one case study per project), anything else → 404
- **All content lives in `src/data/`.** Components contain no copy about projects, prices or FAQs.
- **Nothing is invented.** Missing facts show as `[ADD …]` tags in development and are hidden in production.

---

## Design system — Astryx + Matcha theme

The UI is built with **[Astryx](https://astryx.design)** (`@astryxdesign/core` v0.7), Meta's open-source React design system, using its built-in **Matcha** theme (`@astryxdesign/theme-matcha`): warm cream surfaces, deep matcha green, a Bricolage Grotesque for headings (replacing the theme’s handwritten Playwrite face, which was hard to read) and DM Sans for text. Light and dark modes come from the theme.

Rules followed (from `AGENTS.md`, written by `npx astryx init`):
- Layout comes from Astryx components (`AppShell`, `TopNav`, `Section`, `VStack`/`HStack`, `Grid`) — no hand-made layout CSS.
- Colours, radii and spacing come from the theme. There are no hex values in components.
- Run `npx astryx doctor --built .` to check the setup.

| Section | Astryx pieces (template it follows) |
|---|---|
| Header | React Bits **PillNav** (glass logo bubble + section links, sliding dot for the section in view, folds into its own menu on phones) + Astryx `Button`s for the theme switch and CTA |
| Hero | Cinematic 3D film (see below). Fallback hero: React Bits MaskedHeading + DriftWall of real client screenshots |
| Selected work | `TabList` filters + `ClickableCard` grid (Classic Gallery) |
| Free mockup offer | `Card variant="green"` |
| Services / FAQ | `CollapsibleGroup` divided accordions |
| Process | `Stepper` |
| Pricing | three `Card`s + `Badge` |
| Contact | `TextInput`, `Selector`, `TextArea`, `Banner` (Two-column Form) |
| Case study | two columns + sticky facts card (Course Detail) |

**Header.** `src/components/layout/SiteNav.jsx` uses React Bits PillNav. Its links render through `AppLink`, so they scroll smoothly on the home page and go home first from a case study. The dot follows the section in view (`useActiveSection`). On narrow screens the links fold into PillNav’s own menu.

**Hero headline.** The headline is React Bits **MaskedHeading** (needs `gsap`): real photos from the Blossom Landscaping site (`public/hero/heading-texture.webp`) show through the letters, drift slowly and follow the mouse, with an outline so every letter stays readable. The real `<h1>` holds the same sentence as plain text for search engines and screen readers; the masked letters next to it are decoration (`aria-hidden`), because the effect splits text into SVG letters that would otherwise read as “Ibuildwebsites…”.

**Hero DriftWall.** `src/components/sections/HeroWall.jsx` shows React Bits DriftWall: a tilted 3D wall of real screenshots from Blossom Landscaping and Hi-Ampere Electrical, columns drifting in opposite directions. Hovering lifts a tile into full colour; clicking opens that case study in the same tab. Tile images are small 3:2 crops in `public/projects/tiles/` (about 110 KB in total). Local change to the component: its tile links are taken out of the keyboard tab order, because the wall repeats each tile many times and the same projects are linked in “Selected work”. The wall is hidden from screen readers for the same reason.

**Hero backdrop.** `HeroSpiral.jsx` loads React Bits LineSpiral after the page is idle (its own 8 KB chunk), in Matcha greens: ink lines in light mode, glowing lines in dark mode. It reacts to the cursor and clicks, is hidden from screen readers, freezes for reduced-motion visitors and is skipped where WebGL2 isn't available. Tune it in `src/components/sections/HeroSpiral.jsx`.

**Free-mockup card.** `OfferASCII.jsx` adds React Bits GradientASCII ("eclipse" shape) behind the call-to-action button, with the same rules: loaded when idle, decorative only, frozen for reduced motion, skipped without WebGL2. Mouse movement scrambles the characters; a click sends a wave.

**Footer floor.** `src/components/layout/FooterFloor.jsx` adds React Bits AcidSquares as a band of cushioned tiles under the footer text (same rules again). Tiles dip under the cursor and ripple on click; `color` matches the footer background so the gaps show the page.

**Small local additions** (`src/styles/app.css`): fluid sizes for page titles (Matcha's fixed display size split words on phones), and the few utility classes the React Bits **RotatingText** in the hero needs now that Tailwind is gone.

## Tech stack

| Purpose | Choice |
|---|---|
| App | React 19 + Vite 8, React Router 7 (case studies lazy-loaded and pre-fetched on idle) |
| UI | Astryx core + Matcha theme (StyleX under the hood) |
| Animation | Astryx's built-in transitions; GSAP (only for MaskedHeading); React Bits **LineSpiral** (WebGL hero backdrop), **GradientASCII** (character ring around the free-mockup button), **AcidSquares** (3D tiled floor under the footer) and **RotatingText** (uses Motion) |
| Icons | Astryx `Icon` with built-in glyphs + lucide-react for a few extras |
| SEO | React 19 `<title>`/`<meta>` + build-time HTML per route (`scripts/postbuild.mjs`) |
| Form | Formspree via `fetch`, honeypot spam protection |
| Images | `scripts/image-variants.py` makes 320/640/960 px copies; `Media` serves them with `srcset` |

Changing the theme: `npx astryx theme add <name>` (e.g. `neutral`) writes `src/astryx-themes.js`; set `defaultThemeSlug` there.

## Cinematic home (`src/cinema/engine.js`, `src/components/cinema/`)

The home page is a scroll-driven 3D film, inspired by the “Northline Migration” reference (techniques only — no code, models or images from it are used). One fixed three.js canvas, four scenes, each with its own camera and render target, scrubbed by scroll (GSAP ScrollTrigger + Lenis smooth scroll):

| Chapter | Scene | Text on screen |
|---|---|---|
| 1 · 260vh | **Vortex** — 220 real client screenshots orbit like a flock; the camera rises into the light | Headline + CTAs, then “Websites for landscapers…” |
| 2 · 520vh | **Work flight** — the camera flies past each project as a large floating screen (desktop + phone shots) | One caption per project with case-study / live-site links |
| 3 · 480vh | **Blueprint** — the camera sinks through wireframe page layouts | Why work with me (six points) → “It starts with a free mockup” |
| 4 · 140vh | **Outro** — calm drift behind the content | — |

Transitions between scenes: soft circle reveal (1→2), tilted line wipe (2→3), magnifier zoom with ripple (3→4, with the ring UI). The final pass adds a cursor fluid ripple, chromatic aberration, vignette and grain. Light and dark themes have their own palettes.

After the film, the regular page (tools band, all projects with filters, services, process, pricing, FAQ, contact) slides up over it as a sheet; the canvas stops rendering once covered.

- **Loader:** a ring fills while screenshots load; the camera then pushes in and the headline grows (scroll unlocks after ~1.8 s).
- **Fallback:** with “reduce motion”, without WebGL2, or if the engine fails to load, the home page is the standard layout with the regular hero.
- **Accessibility/SEO:** the film’s words are also in a visually hidden summary (the real `<h1>` and `<h2>`s); its on-screen copies are decoration, and every link is also in the header or the content below.
- **Tuning:** scene layout, counts and colours are at the top of each scene class in `engine.js`; chapter lengths and caption timing (`data-at`, `data-in`, `data-hold`, `data-out`) are in `CinemaHome.jsx`.
- **Cost:** three.js + the engine load as a separate ~154 KB (gzipped) chunk on the home page only.

## Motion and effects (React Bits)

All from the official React Bits registry (`<Name>-JS-CSS`), MIT licence. Each file in `src/components/reactbits/` says where it came from.

| Where | Component | What it does |
|---|---|---|
| Whole site | ClickSpark | Small burst of sparks on every click |
| Header | PillNav | Glass nav with hover fill and a dot for the section in view |
| Hero | MaskedHeading, RotatingText, DriftWall, LineSpiral, StarBorder, CountUp | Photo-filled headline, rotating trades, 3D wall of real screenshots, spiral backdrop, star around the main CTA, counting “2 live” |
| Every section title | SplitText | Words rise in from a mask on scroll |
| Every section intro | BlurText | Intro sharpens word by word |
| Every section body | AnimatedContent | Content glides up as it enters the screen |
| Trust band | LogoLoop | Scrolling row of the tools the projects really use |
| Selected work | GlareHover | Light streak across a project card on hover |
| Free-mockup card | GradientASCII, ShinyText | Character ring round the button, light sweep over the label |
| Why work with me | MagicBento | Six commitments in a bento grid with a cursor glow |
| Pricing | SpotlightCard | Soft light follows the cursor across each package |
| Contact | DotGrid | Dots lean toward the cursor; a click sends a shock wave |
| Footer | AcidSquares | 3D tile floor |
| Case study | TiltedCard | Cover screenshot tilts toward the cursor |
| 404 page | DecryptedText | “Error 404” decodes itself |

All of them respect “reduce motion”. Text effects keep a plain copy for screen readers and search engines. The WebGL backgrounds load after the page and pause off-screen.

### Motion system (`src/lib/motion.js`, `src/hooks/useHeroMotion.js`)

Ideas adapted from a GSAP “burst” product-hero brief:

- **Theme flood.** Switching light/dark reveals the new theme as a circle growing out of the theme button (View Transitions API; instant where unsupported or with reduced motion).
- **Hero burst-in.** The screenshot wall opens as a circle from its bottom-right corner while scaling .86 → 1; the label, intro, rotating line, buttons and facts rise in with a .06 s stagger. The photo-filled headline waits for its font, then wipes in.
- **Pointer parallax.** Hero layers drift by depth (wall 6, spiral 14, headline −5, eased 0.06 per frame) using the CSS `translate` property so they never fight GSAP. Mouse and trackpad only.
- **Fly-to-target.** Choosing a pricing package lobs a “… package” chip into the header’s Free mockup pill, which bounces (`elastic.out`), while the form below is pre-filled.
- **Letter squash.** The footer wordmark’s letters squash and spring back under the pointer.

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

To show it in the hero wall too, add a 480×312 crop to `public/projects/tiles/` and an entry in `HeroWall.jsx`. Then run `python scripts/image-variants.py` (needs `pip install pillow`) so phones get smaller copies.

---

## How the main systems work

**Theme.** A tiny inline script in `index.html` sets the colour scheme before first paint: saved choice → system preference. `useTheme` toggles it, saves to `localStorage` (`balli-theme`) and passes `mode` to Astryx's `<Theme>`; it follows live system changes until the visitor picks a mode.

**Links.** Every Astryx `Link`, `Button` and `ClickableCard`, and the PillNav links, render through `AppLink` (via `LinkProvider`): `/#section` scrolls on the home page (or goes home first), `/route` uses React Router, anything else is a normal link.

**Scrolling.** Native smooth scroll. `scrollToId()` moves focus to the target section for keyboard and screen-reader users; links in the mobile drawer wait for it to close first.

**SEO.** Each page renders its own title, description, canonical and OG/Twitter tags. After build, `postbuild.mjs` writes `dist/work/<slug>/index.html` with those tags baked in, so link previews (WhatsApp, LinkedIn, iMessage) and crawlers see them without running JS. JSON-LD uses `ProfessionalService` + `Person` + `WebSite` (`src/lib/schema.js`) with only real facts: name, email, city, countries served, services. There is no street address, phone or registration. Case studies add `CreativeWork`.

---

## Project structure

```
src/
  App.jsx        Theme + LinkProvider + AppShell + routes
  astryx-themes.js   generated by `npx astryx theme add` (Matcha)
  components/
    layout/      SiteNav, SiteFooter, AppLink, Seo
    sections/    Hero, Trust, Work, MockupOffer, Services, About, Process,
                 Pricing, Testimonials, FAQ, Contact
    ui/          PageSection, Media, CheckList, FactList, ContactForm
    reactbits/   RotatingText (official React Bits registry file)
  data/          site, projects, services, process, pricing, testimonials, faq, navigation, imageVariants.json
  hooks/         useTheme, useActiveSection, useReducedMotion, useHashNav
  lib/           scroll, schema (JSON-LD), utils
  pages/         Home, CaseStudy, NotFound
  styles/        app.css (small additions only)
scripts/postbuild.mjs, scripts/image-variants.py
AGENTS.md        Astryx rules for AI coding tools (from `npx astryx init`)
docs/            DEPLOYMENT.md, BACKEND-PLAN.md, MISSING-CONTENT.md, QA-REPORT.md
```

See **docs/DEPLOYMENT.md** to go live, **docs/MISSING-CONTENT.md** for what to supply, **docs/QA-REPORT.md** for test results and **docs/BACKEND-PLAN.md** for Phase 2.

## Credits

Astryx © Meta Platforms, MIT licence. React Bits PillNav, MaskedHeading, DriftWall, LineSpiral, GradientASCII, AcidSquares and RotatingText © David Haz (DavidHDev/react-bits), MIT licence.
