import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { processSteps } from '../../data/process'
import { EASE_OUT, viewport } from '../../lib/animations'
import Mask from '../ui/Mask'

/**
 * Four steps as a ruled sequence with large serif numerals. A vermilion line
 * fills along the sequence as you scroll (scroll-linked, transform only).
 */
export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 })

  return (
    <section id="process" aria-labelledby="process-title" className="section">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-x-[var(--gutter)] gap-y-6">
          <p className="meta col-span-12 md:col-span-3">Process — four steps</p>
          <Mask
            id="process-title"
            className="t-h2 col-span-12 md:col-span-9"
            lines={[[{ text: 'From a ' }, { text: 'free mockup', italic: true }], [{ text: 'to a live website.' }]]}
          />
        </div>

        <div ref={ref} className="relative mt-16 md:mt-24">
          <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-line lg:bottom-auto lg:right-0 lg:h-px lg:w-auto">
            <motion.div style={{ scaleY: progress }} className="h-full w-[2px] origin-top bg-accent lg:hidden" />
            <motion.div style={{ scaleX: progress }} className="hidden h-[2px] w-full origin-left bg-accent lg:block" />
          </div>

          <ol className="grid lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.step} className="relative border-line pb-14 pl-8 lg:border-l lg:pb-0 lg:pl-6 lg:pr-6 lg:pt-10 lg:first:border-l-0 lg:first:pl-0">
                <div className="overflow-hidden">
                  <motion.span
                    aria-hidden="true"
                    className="serif block text-[clamp(4.5rem,3rem+5vw,8.5rem)] leading-[0.85] text-ink"
                    initial={{ y: '100%' }}
                    whileInView={{ y: '0%' }}
                    viewport={viewport}
                    transition={{ duration: 1.1, ease: EASE_OUT, delay: i * 0.12 }}
                  >
                    {s.step}
                  </motion.span>
                </div>
                <p className="meta mt-6 text-accent-ink">{s.note}</p>
                <h3 className="mt-2 text-[1.5rem] font-medium leading-tight tracking-[-0.035em]">
                  <span className="sr-only">Step {s.step}: </span>
                  {s.title}
                </h3>
                <p className="mt-3 max-w-sm text-[0.97rem] leading-relaxed text-ink-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
