import { useRef } from 'react'
import { site } from '../../data/site'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import VariableProximity from '../reactbits/VariableProximity'
import ContactForm from '../ui/ContactForm'
import { Ph } from '../ui/Placeholder'

const steps = ['You send your details', 'I design a homepage concept', 'You decide — no obligation']

/**
 * The headline uses React Bits <VariableProximity>: Geist's weight axis swells
 * around the cursor, so the invitation physically leans towards the reader.
 * (Static on touch devices and with reduced motion.)
 */
export default function Contact() {
  const c = site.contact
  const container = useRef(null)
  const reduce = usePrefersReducedMotion()

  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-ink" ref={container}>
      <div className="container-x">
        <p className="meta mb-6">Contact — start here</p>
        <h2 id="contact-title" className="max-w-[16ch] text-[clamp(2.6rem,1rem+5.6vw,7.2rem)] leading-[0.92] tracking-[-0.05em]">
          {reduce ? (
            <span style={{ fontWeight: 500 }}>{c.headline}</span>
          ) : (
            <VariableProximity
              label={c.headline}
              containerRef={container}
              fromFontVariationSettings="'wght' 380"
              toFontVariationSettings="'wght' 800"
              radius={160}
              falloff="gaussian"
              smoothing={0.18}
              style={{ fontFamily: "'Geist Variable', sans-serif" }}
            />
          )}
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-x-[var(--gutter)] gap-y-14 md:mt-20 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <p className="text-ink-2">{c.body}</p>
            <Ph value={c.responseNote} label="RESPONSE TIME (optional)">
              {(v) => <p className="meta mt-4">{v}</p>}
            </Ph>
            <ol className="mt-8 border-t border-line">
              {steps.map((s, i) => (
                <li key={s} className="flex items-baseline gap-3 border-b border-line py-3 text-[0.95rem]">
                  <span className="font-mono text-[0.7rem] text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
                  {s}
                </li>
              ))}
            </ol>
            <p className="meta mt-10">Prefer plain email?</p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent('Free homepage mockup')}`}
              className="link mt-1 inline-block py-1 text-[1.05rem] text-ink [overflow-wrap:anywhere]"
            >
              {site.email}
            </a>
          </aside>
          <div className="lg:col-span-8 lg:col-start-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
