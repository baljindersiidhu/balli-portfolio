# Quality report — Astryx rebuild (Matcha theme)

Measured 18 December 2026 on the production build (`npm run build` → `vite preview`) in headless Chromium. This was a local server, so expect small differences on Vercel. Screenshots are in `docs/screenshots/`.

## Checks

| Check | Result |
|---|---|
| Build | ✅ Passes. Writes 3 case-study HTML files, 404.html, sitemap.xml and robots.txt |
| Lint (`npm run lint`) | ✅ 0 warnings |
| `npx astryx doctor --built dist` | ✅ 27 pass, 0 warn, 0 fail |
| `npx astryx doctor --built .` (source style) | ⚠️ 1 warning, explained below |
| Horizontal overflow | ✅ None in 28 combinations: 4 pages × 1440/1024/768/390/360 px, with light and dark at 1440 and 390 |
| Console errors/warnings | ✅ None in the same 28 loads |
| Accessibility (axe-core, WCAG 2.2 AA + best practice) | ✅ 0 violations in 12 runs: home, case study and 404 × 1440/390 × light/dark |
| Interaction tests | ✅ 18/18 (below) |

### Source-style warning

The remaining notes are intentional:
- `AppLink` renders a plain `<a>`. It is the link component Astryx itself renders through.
- The vendored React Bits `RotatingText` uses its own markup.
- A few inline styles remain: centring the 1200 px content column, the scroll offset for anchored sections, and object-fit on screenshots. Astryx has no image component yet.

## Interaction tests (18/18 pass)

**Work filter**
- Filtering by E-commerce shows 1 project.
- "All" shows 3 projects.

**Theme toggle**
- Switches to dark.
- Saves the choice.
- Keeps the choice after a reload.

**Pricing**
- A pricing button pre-selects "Business package" in the form.
- It scrolls to the contact section.

**Contact form**
- Submitting it empty shows inline errors and focuses the first invalid field.
- An invalid email shows its own message.
- A valid submission without a Formspree endpoint opens the mailto fallback and shows the fallback notice.

**Pages and navigation**
- Each case study has its own title and exactly one `<h1>`.
- The "Next case study" card navigates.
- An unknown project slug shows the 404 page.
- On mobile, the menu drawer opens, shows the links, and "Pricing" scrolls to the pricing section.
- No page errors occurred.

## Lighthouse 13.7

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Home, desktop | 99 | 100 | 100 | 100 |
| Home, mobile (slow 4G emulation) | 63–71 across runs | 100 | 100 | 100 |
| Case study, desktop | 99 | 100 | 100 | 100 |
| Case study, mobile | 73 | 100 | 100 | 100 |

**Honest note on mobile performance:** it is lower than the Paper & Ink version (87). Astryx's runtime is large:
- about 300 KB of gzipped JavaScript;
- a 578 KB component stylesheet (83 KB gzipped);
- the AppShell alone pulls in the bottom-sheet, gesture and layer systems.

Screenshots already get smaller copies through `srcset`. Further gains would need prerendering the home page to static HTML, or a lighter design system. On desktop and on real 4G/5G phones the site loads fast.

## Not verified

- **The form has not sent a real message.** That needs a Formspree endpoint (see README).
- Real iOS Safari and Android Chrome, because only Chromium was tested here.
