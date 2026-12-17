import { useRef } from 'react'
import { contactNav, navigation } from '../../data/navigation'
import { site } from '../../data/site'
import { useHashNav } from '../../hooks/useHashNav'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { SHOW_PLACEHOLDERS } from '../../lib/utils'
import VariableProximity from '../reactbits/VariableProximity'
import { ArrowSwap } from '../ui/Button'

const YEAR = new Date().getFullYear()

/**
 * Footer: three short columns, then the name set enormous across the page.
 * The wordmark is React Bits <VariableProximity> — its weight follows the cursor.
 */
export default function Footer() {
  const hashNav = useHashNav()
  const ref = useRef(null)
  const reduce = usePrefersReducedMotion()
  const socials = [
    { label: 'GitHub', href: site.social.github },
    { label: 'LinkedIn', href: site.social.linkedin },
  ]

  return (
    <footer ref={ref} className="overflow-hidden border-t border-ink pt-14 md:pt-20">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-x-[var(--gutter)] gap-y-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <p className="serif max-w-md text-[1.6rem] leading-[1.2]">{site.footer.blurb}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-2 md:col-start-7">
            <p className="meta mb-4">Index</p>
            <ul className="grid gap-1">
              {[...navigation, contactNav].map((item) => (
                <li key={item.id}>
                  <a href={`/#${item.id}`} onClick={(e) => hashNav(e, `#${item.id}`)} className="link-quiet inline-block py-1 text-ink-2 hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 md:col-span-3 md:col-start-10">
            <p className="meta mb-4">Contact</p>
            <a href={`mailto:${site.email}`} className="group inline-flex items-center gap-2 py-1 text-ink [overflow-wrap:anywhere]">
              <span className="link">{site.email}</span>
              <ArrowSwap dir="up-right" className="text-accent-ink" />
            </a>
            <ul className="mt-4 grid gap-1">
              {socials.map((s) =>
                s.href ? (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-quiet inline-block py-1 text-ink-2 hover:text-ink">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ) : SHOW_PLACEHOLDERS ? (
                  <li key={s.label}>
                    <span className="ph">[ADD {s.label.toUpperCase()} URL]</span>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:justify-between md:mt-24">
          <p className="meta">
            © {YEAR} {site.name}
          </p>
          <p className="meta">{site.location} — working with CA · US · AU</p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="mt-6 select-none whitespace-nowrap pl-[calc(var(--gutter)-0.06em)] text-[clamp(7rem,2rem+33vw,36rem)] leading-[0.74] tracking-[-0.075em] text-ink"
        style={{ fontVariationSettings: "'wght' 600" }}
      >
        {reduce ? (
          <span style={{ fontWeight: 600 }}>
            {site.brand}
            <span className="text-accent">.</span>
          </span>
        ) : (
          <>
            <VariableProximity
              label={site.brand}
              containerRef={ref}
              fromFontVariationSettings="'wght' 560"
              toFontVariationSettings="'wght' 900"
              radius={260}
              falloff="gaussian"
              smoothing={0.15}
              style={{ fontFamily: "'Geist Variable', sans-serif" }}
            />
            <span className="text-accent">.</span>
          </>
        )}
      </p>
    </footer>
  )
}
