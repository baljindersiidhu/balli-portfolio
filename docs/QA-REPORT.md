# Quality report — visual redesign (“Paper & Ink”)

Measured 10 December 2026 on the production build (`npm run build` → `vite preview`), headless Chromium. Local server, so expect small differences on Vercel.

## Acceptance checklist

| Criterion | Status | Evidence |
|---|---|---|
| Visual identity substantially different | ✅ | Navy/gold dark UI → warm paper, ink, single vermilion accent; Inter → Instrument Serif + Geist + Geist Mono; cards/pills → hairline rules, square buttons |
| No longer resembles an AI-generated portfolio | ✅ (judgement) | No split hero with floating mockups, no card grids, no gradients/glows/blobs; each section has its own composition (index list, ruled sheet, inverted band, letter form) |
| Intentional typography | ✅ | Serif italics only for the emphasised words, mono metadata, fluid `clamp()` scale, editorial indents |
| ≥3 real React Bits components | ✅ 4 | RotatingText (hero), ScrollVelocity (band), VariableProximity (contact headline + footer wordmark), Magnet (primary CTAs) — from the official registry files, verified in the DOM by tests |
| Motion used throughout, coherent | ✅ | One “ink & mask” language, central config `src/lib/animations.js` |
| Premium on desktop and mobile | ✅ | Screens at 1440 / 1280 / 1024 / 768 / 390 / 360, light + dark |
| Existing functionality works | ✅ | 46/46 interaction tests (below) |
| No fake content | ✅ | Only real projects; screenshots captured from the live client sites; no testimonials, prices or metrics invented |
| Production build succeeds | ✅ | 3 case-study HTML files, 404.html, sitemap, robots |
| No major console errors | ✅ | 0 errors/warnings across 30 page × width loads |

## Lighthouse 13.7

| Page | Device | Perf | A11y | Best pr. | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | Mobile (slow 4G, 4× CPU) | **87** | 100 | 100 | 100 | 3.5 s | 0 | 230 ms |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 | 40 ms |
| `/work/blossom-landscaping` | Mobile | **90** | 100 | 100 | 100 | 3.6 s | 0 | 70 ms |
| `/work/blossom-landscaping` | Desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |

Mobile performance is below 95 for the same reason as before: the page is client-rendered, so on a throttled phone the first meaningful paint waits for React + Motion (~130 kB gzip). Pre-rendering at build time is the real fix (see README). Motion's bundle actually got smaller (61 → 50 kB gzip) because BlurText/SpotlightCard were removed.

## Accessibility (axe-core, WCAG 2.0/2.1/2.2 A + AA + best practices)

**0 violations** — home, a case study and 404 × light and dark × 1440 and 390 (12 runs). One issue found and fixed during QA (invalid child inside a `<dl>`). Contrast: accent text uses `--accent-ink` (5.4:1 on paper, 6.1:1 on ink); metadata `--muted` ≥ 5:1.

## Interaction tests (Playwright): 46 / 46

Production hygiene (no placeholders, one h1, one meta description, JSON-LD, testimonials hidden, price fallback), theme toggle + persistence, anchor navigation + active indicator + condensed header, pricing → budget pre-select, filters (E-commerce → 1, All → 3), FAQ keyboard, case-study routes (title, canonical, scroll to top, next project, CTA → `/#contact`, browser Back), unknown slug + `/404`, form validation (6 errors, focus first, email message), mailto fallback, no dev notice in production, mobile menu (dialog, focus in, Escape, focus return, link closes + scrolls), tap targets ≥ 24 px, reduced motion (static headline, no Lenis), Formspree mocked 200 (success, exactly one request, honeypot sent) and 422 (error alert).

## Responsive sweep

`/`, all three case studies and `/404` at **1440, 1280, 1024, 768, 390, 360**: **no horizontal overflow**, no console errors. Fixed during iteration: offer band overflowing at 1024, hero phone print overlapping its caption on mobile, nav crowding at 768 (desktop nav now starts at 1024), footer email breaking mid-word, case-study chapter numbers skipping hidden chapters.

## Known limitations

- **Desktop screenshots are modest resolution.** Blossom's homepage print is 1600 px wide (captured in 2× tiles); the other desktop captures are 800 px, the maximum the capture browser allowed. They look fine at their display sizes but will be soft on large retina screens — replace with 1600–2400 px screenshots when you can (paths in MISSING-CONTENT.md).
- **Hi-Ampere “key features”** were taken from what is visible on hiampere.ca — please confirm they're all your work.
- **Shop With Balli has no screenshots**, so it's presented as a typographic index entry until you add them.
- The form is still tested only with mocked Formspree responses; send a real test message after deploying.
- Unknown routes return HTTP 200 on Vercel (the page is `noindex`); pre-rendering would fix this too.
