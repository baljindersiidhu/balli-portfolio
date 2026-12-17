import { motion } from 'motion/react'
import { whyPoints } from '../../data/process'
import { site } from '../../data/site'
import { rise, stagger, viewport } from '../../lib/animations'
import { SHOW_PLACEHOLDERS } from '../../lib/utils'
import Mask from '../ui/Mask'

function Portrait() {
  const p = site.about.portrait
  if (p)
    return (
      <div className="print aspect-[4/5]">
        <img src={p.src} width={p.width} height={p.height} alt={`${site.name}, web developer`} loading="lazy" decoding="async" />
      </div>
    )
  return (
    <div className="relative flex aspect-[4/5] flex-col justify-between border border-ink p-5">
      <span className="meta">Portrait</span>
      <span aria-hidden="true" className="serif-i self-end text-[8rem] leading-[0.7] text-accent">B.</span>
      <div>
        <p className="font-medium">{site.name}</p>
        <p className="meta mt-1">{site.location}</p>
        {SHOW_PLACEHOLDERS && <span className="ph mt-3">[ADD PORTRAIT] /public/balli.webp</span>}
      </div>
    </div>
  )
}

/** About + why: a short letter-like introduction and six commitments set as a numbered list. */
export default function WhyBalli() {
  const a = site.about
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-x-[var(--gutter)] gap-y-12">
          <div className="col-span-12 lg:col-span-9">
            <p className="meta mb-6">About — {a.label.toLowerCase()}</p>
            <Mask
              id="about-title"
              className="t-display"
              lines={[[{ text: 'One developer.' }], [{ text: 'Fully ' }, { text: 'accountable', italic: true }], [{ text: 'for your website.' }]]}
              indent={['', 'md:pl-[16%]', '']}
            />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-x-[var(--gutter)] gap-y-14 md:mt-24">
          <div className="col-span-8 sm:col-span-5 md:col-span-4 lg:col-span-3">
            <Portrait />
          </div>
          <motion.div
            className="col-span-12 md:col-span-8 md:col-start-5 lg:col-span-5 lg:col-start-5"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {a.intro.map((para, i) => (
              <motion.p
                key={i}
                variants={rise}
                className={i === 0 ? 'serif text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] leading-[1.2] text-ink' : 'mt-6 max-w-lg text-ink-2'}
              >
                {para}
              </motion.p>
            ))}
          </motion.div>
        </div>

        <motion.ol
          className="mt-20 grid gap-x-[var(--gutter)] sm:grid-cols-2 md:mt-28 lg:grid-cols-3"
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {whyPoints.map((pt, i) => (
            <motion.li
              key={pt.title}
              variants={rise}
              className="border-t border-ink pb-10 pt-6"
            >
              <span className="font-mono text-[0.75rem] text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-5 text-[1.5rem] font-medium leading-tight tracking-[-0.035em]">{pt.title}</h3>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-2">{pt.body}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
