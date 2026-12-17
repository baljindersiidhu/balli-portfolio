import { motion } from 'motion/react'
import { projects } from '../../data/projects'
import { site } from '../../data/site'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { rise, stagger, viewport } from '../../lib/animations'
import { prettyUrl } from '../../lib/utils'
import ScrollVelocity from '../reactbits/ScrollVelocity'
import Mask from '../ui/Mask'

const liveClientSites = projects.filter((p) => p.kind === 'Client project' && p.status === 'live' && p.liveUrl)

/**
 * 1. React Bits <ScrollVelocity>: who I build for, in large serif type that
 *    drifts and speeds up with the reader's scrolling (two rows, opposite ways).
 * 2. A short editorial statement about the international client base, with the
 *    actual live client sites as proof.
 */
export default function TrustBar() {
  const reduce = usePrefersReducedMotion()
  const t = site.trust
  const sep = <span className="mx-[0.35em] inline-block text-accent">✳</span>

  return (
    <section aria-labelledby="trust-title" className="overflow-hidden border-y border-ink py-10 md:py-14">
      <div aria-hidden="true" className="select-none">
        {reduce ? (
          <p className="serif-i whitespace-nowrap px-[var(--gutter)] text-[clamp(2.6rem,1rem+6vw,7rem)] leading-none">
            {t.band.slice(0, 4).join(' · ')}
          </p>
        ) : (
          <ScrollVelocity
            texts={[
              <span key="a" className="serif-i font-normal text-[clamp(2.8rem,1rem+6.4vw,7.5rem)] leading-[1.05] tracking-[-0.03em] text-ink">
                {t.band.map((w, i) => (
                  <span key={i}>
                    {w}
                    {sep}
                  </span>
                ))}
              </span>,
              <span key="b" className="font-sans font-medium text-[clamp(1.4rem,0.9rem+2vw,2.6rem)] leading-[1.2] tracking-[-0.04em] text-muted">
                {site.markets.map((m, i) => (
                  <span key={i}>
                    {m.name}
                    <span className="mx-[0.6em] text-accent">—</span>
                  </span>
                ))}
              </span>,
            ]}
            velocity={28}
            numCopies={4}
            damping={50}
            stiffness={400}
            velocityMapping={{ input: [0, 1000], output: [0, 4] }}
            parallaxClassName="py-1"
            scrollerClassName="!font-normal !text-[length:inherit] !leading-[inherit]"
          />
        )}
      </div>

      <div className="container-x mt-10 grid grid-cols-12 gap-x-[var(--gutter)] gap-y-8 md:mt-14">
        <Mask
          id="trust-title"
          className="col-span-12 text-[clamp(1.9rem,1.2rem+2.4vw,3.4rem)] leading-[1] tracking-[-0.045em] md:col-span-7"
          lines={[[{ text: 'Already building websites' }], [{ text: 'for clients in ' }, { text: 'Canada.', italic: true }]]}
        />
        <motion.div
          className="col-span-12 grid content-end gap-5 md:col-span-5"
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p variants={rise} className="max-w-md text-ink-2">
            {t.body}
          </motion.p>
          <motion.ul variants={rise} className="border-t border-line" aria-label="Live client websites">
            {liveClientSites.map((p) => (
              <li key={p.slug} className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link-quiet py-1 font-medium text-ink">
                  {prettyUrl(p.liveUrl)}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <span className="meta">{p.location}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  )
}
