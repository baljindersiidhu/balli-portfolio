import { motion } from 'motion/react'
import { site } from '../../data/site'
import { EASE, viewport } from '../../lib/animations'
import MagneticButton from '../ui/MagneticButton'
import Mask from '../ui/Mask'

/**
 * The free-mockup offer as an inverted, full-bleed band — the one place the
 * page flips to ink. Used on the home page and at the end of every case study.
 */
export default function MockupOffer({ headingLevel = 'h2' }) {
  const o = site.mockupOffer
  return (
    <aside aria-label={o.label} className="bg-invert text-invert-ink">
      <div className="container-x grid grid-cols-12 gap-x-[var(--gutter)] gap-y-10 py-20 md:py-28">
        <div className="col-span-12 min-w-0 lg:col-span-8 xl:col-span-9">
          <p className="mb-8 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-invert-muted">
            <span className="mr-2 inline-block size-1.5 bg-accent align-middle" aria-hidden="true" />
            {o.label} — no payment, no obligation
          </p>
          <Mask
            as={headingLevel}
            className="t-display"
            lines={[[{ text: 'See your new homepage' }], [{ text: 'before you spend ' }, { text: 'a cent.', italic: true }]]}
          />
        </div>
        <motion.div
          className="col-span-12 grid min-w-0 content-end gap-8 lg:col-span-4 xl:col-span-3"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        >
          <p className="text-[1.02rem] leading-relaxed text-invert-muted">{o.body}</p>
          <MagneticButton
            href="#contact"
            className="w-full !bg-invert-ink !text-invert hover:!text-white"
            magnet={{ style: { display: 'block' } }}
          >
            {o.cta}
          </MagneticButton>
        </motion.div>
      </div>
    </aside>
  )
}
