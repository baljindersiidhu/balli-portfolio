import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { services } from '../../data/services'
import { EASE, rise, stagger, viewport } from '../../lib/animations'
import { cn } from '../../lib/utils'
import Button from '../ui/Button'
import Mask from '../ui/Mask'

/**
 * A numbered service index. Each row opens in place (Motion height animation)
 * to show what's included, who it's for and a CTA. Hovering a closed row
 * nudges its title — it reads like a contents page, not a card grid.
 */
export default function Services() {
  const [open, setOpen] = useState(0)
  const base = useId()

  return (
    <section id="services" aria-labelledby="services-title" className="section bg-bg-2">
      <div className="container-x grid grid-cols-12 gap-x-[var(--gutter)] gap-y-12">
        <header className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="meta mb-6">Services — index</p>
            <Mask id="services-title" className="t-h2" lines={[[{ text: 'What I can' }], [{ text: 'build ' }, { text: 'for you.', italic: true }]]} />
            <p className="mt-8 max-w-sm text-ink-2">
              Four ways to work together. Not sure which you need? The free homepage mockup is the easiest place to start.
            </p>
          </div>
        </header>

        <motion.ol
          className="col-span-12 border-t border-ink lg:col-span-8"
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {services.map((s, i) => {
            const isOpen = open === i
            const panelId = `${base}-p${i}`
            const btnId = `${base}-b${i}`
            return (
              <motion.li key={s.id} variants={rise} className="border-b border-ink">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 py-6 text-left md:grid-cols-[5rem_1fr_auto] md:py-8"
                  >
                    <span className="font-mono text-[0.8rem] text-accent-ink">{s.id}</span>
                    <span
                      className={cn(
                        'text-[clamp(1.6rem,1.1rem+1.9vw,3rem)] font-medium leading-[1] tracking-[-0.045em] transition-transform duration-700 ease-[var(--ease-out-expo)]',
                        !isOpen && 'group-hover:translate-x-3',
                      )}
                    >
                      {s.title}
                    </span>
                    <span aria-hidden="true" className="relative block size-5 self-center">
                      <span className="absolute left-0 top-1/2 h-px w-full bg-ink" />
                      <span
                        className={cn(
                          'absolute left-1/2 top-0 h-full w-px bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)]',
                          isOpen && 'scale-y-0',
                        )}
                      />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0 }}
                      animate={{ height: 'auto', transition: { duration: 0.6, ease: EASE } }}
                      exit={{ height: 0, transition: { duration: 0.45, ease: EASE } }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-10 md:grid-cols-[5rem_1fr_1fr] md:gap-x-4">
                        <span className="hidden md:block" />
                        <div>
                          <p className="serif text-[1.5rem] leading-[1.25] text-ink md:text-[1.7rem]">{s.summary}</p>
                          <p className="mt-6 text-[0.95rem] text-ink-2">
                            <span className="meta mr-2">Ideal for</span>
                            {s.idealFor}
                          </p>
                          <div className="mt-6">
                            <Button href={s.cta.href} variant="text">
                              {s.cta.label}
                            </Button>
                          </div>
                        </div>
                        <div className="md:pl-8">
                          <p className="meta mb-2">Included</p>
                          <ul className="border-t border-line">
                            {s.includes.map((item) => (
                              <li key={item} className="border-b border-line py-2.5 text-[0.95rem] text-ink-2">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </motion.ol>
      </div>
    </section>
  )
}
