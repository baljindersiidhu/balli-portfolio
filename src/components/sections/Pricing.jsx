import { motion } from 'motion/react'
import { pricing } from '../../data/pricing'
import { site } from '../../data/site'
import { rise, stagger, viewport } from '../../lib/animations'
import { cn } from '../../lib/utils'
import Button from '../ui/Button'
import Mask from '../ui/Mask'
import { Ph } from '../ui/Placeholder'

const choose = (pkg) => window.dispatchEvent(new CustomEvent('balli:choose-package', { detail: `${pkg.name} package` }))

/** Pricing as a ruled comparison sheet — columns divided by hairlines, not boxed cards. */
export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section bg-bg-2">
      <div className="container-x">
        <div className="grid grid-cols-12 items-end gap-x-[var(--gutter)] gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <p className="meta mb-6">Pricing — three starting points</p>
            <Mask id="pricing-title" className="t-h2" lines={[[{ text: 'Clear packages.' }], [{ text: 'A fixed quote ' }, { text: 'before you pay.', italic: true }]]} />
          </div>
          <p className="col-span-12 max-w-md text-ink-2 lg:col-span-4 lg:col-start-9">{pricing.note}</p>
        </div>

        <motion.ul
          className="mt-16 grid border-t border-ink md:mt-20 lg:grid-cols-3"
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {pricing.packages.map((pkg, i) => (
            <motion.li
              key={pkg.id}
              variants={rise}
              className={cn(
                'relative flex flex-col border-b border-line py-10 lg:border-b-0 lg:px-8 lg:pb-4',
                i > 0 && 'lg:border-l',
                i === 0 && 'lg:pl-0',
                i === pricing.packages.length - 1 && 'lg:pr-0',
              )}
            >
              {pkg.highlighted && <span aria-hidden="true" className="absolute -top-px left-0 right-0 h-[3px] bg-accent lg:left-8 lg:right-8" />}
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[0.8rem] text-accent-ink">{pkg.number}</span>
                {pkg.highlighted && <span className="meta text-accent-ink">Recommended</span>}
              </div>
              <h3 className="serif mt-6 text-[3.4rem] leading-none tracking-[-0.02em]">{pkg.name}</h3>
              <p className="mt-4 min-h-[3.2em] text-[0.97rem] text-ink-2">{pkg.suitableFor}</p>

              <div className="mt-6 border-y border-line py-4">
                <p className="meta">Starting from</p>
                <p className="mt-1 text-[1.6rem] font-medium tracking-[-0.035em]">
                  <Ph value={pkg.price} label="PRICE" fallback={<span className="text-[1.1rem] text-ink-2">Quoted after your free mockup</span>} />
                </p>
              </div>

              <ul className="mt-6 grid gap-2.5 text-[0.95rem] text-ink-2">
                {pkg.features.map((f) => (
                  <li key={f} className="grid grid-cols-[1rem_1fr] gap-2">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-2.5 bg-ink" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10">
                <Button
                  href="#contact"
                  variant={pkg.highlighted ? 'solid' : 'outline'}
                  className="w-full"
                  onClick={() => choose(pkg)}
                  aria-label={`${pkg.cta} — ${pkg.name} package`}
                >
                  {pkg.cta}
                </Button>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink pt-5 md:flex-row md:items-baseline md:justify-between">
          <p className="meta">{pricing.paymentNote} Every project starts with a free homepage mockup.</p>
          <a href={`mailto:${site.email}?subject=Pricing%20question`} className="link w-fit py-1 text-[0.92rem] text-ink">
            Questions about pricing? {site.email}
          </a>
        </div>
      </div>
    </section>
  )
}
