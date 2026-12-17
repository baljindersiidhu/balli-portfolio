import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { projects } from '../../data/projects'
import { site } from '../../data/site'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { clipReveal, EASE, EASE_OUT, imageSettle } from '../../lib/animations'
import { prettyUrl } from '../../lib/utils'
import RotatingText from '../reactbits/RotatingText'
import Button from '../ui/Button'
import MagneticButton from '../ui/MagneticButton'
import Mask from '../ui/Mask'

const featured = projects.find((p) => p.featured && p.coverImage) ?? projects[0]

const fadeIn = (delay) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
})

/** Meta strip above the statement: who, what, where, availability. */
function MetaStrip() {
  const h = site.hero
  const items = [
    <span key="name">
      {site.name} <span className="text-ink-2">— “{site.brand}”</span>
    </span>,
    'Independent web developer',
    <span key="where">
      {site.location.split(',')[0]}, IN <span aria-hidden="true">→</span> CA · US · AU
    </span>,
    <span key="avail" className="inline-flex items-center gap-2 text-ink">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 [animation-duration:2.6s]" />
        <span className="relative inline-flex size-2 rounded-full bg-accent" />
      </span>
      {h.availability}
    </span>,
  ]
  return (
    <motion.ul
      className="meta grid grid-cols-2 gap-x-6 gap-y-2 border-b border-line pb-4 md:grid-cols-4"
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } }}
    >
      {items.map((it, i) => (
        <motion.li
          key={i}
          variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
          className={i === 3 ? 'md:justify-self-end' : undefined}
        >
          {it}
        </motion.li>
      ))}
    </motion.ul>
  )
}

/** The real Blossom Landscaping site: a large desktop print with the phone version set into it. */
function Showcase() {
  const ref = useRef(null)
  const reduce = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60])

  return (
    <figure ref={ref} className="relative mt-16 grid grid-cols-12 gap-x-[var(--gutter)] md:mt-24">
      <div className="relative col-span-12 md:col-span-9 md:col-start-2 lg:col-span-8 lg:col-start-3">
        <motion.div className="print" style={{ aspectRatio: `${featured.coverImage.width} / ${featured.coverImage.height}` }} variants={clipReveal} custom={0.7} initial="hidden" animate="show">
          <motion.img
            src={featured.coverImage.src}
            width={featured.coverImage.width}
            height={featured.coverImage.height}
            alt={featured.coverImage.alt}
            fetchPriority="high"
            decoding="async"
            variants={imageSettle}
            custom={0.7}
            initial="hidden"
            animate="show"
          />
        </motion.div>

      {featured.mobileImage && (
        <motion.div
          style={{ y: phoneY }}
          className="absolute -bottom-[18%] -right-1 z-10 w-[27%] max-w-[15rem] md:-right-[12%] md:w-[22%] xl:-right-[16%] xl:w-[24%]"
        >
          <motion.div
            className="print border-[5px] border-ink bg-ink sm:border-[7px]"
            style={{ aspectRatio: `${featured.mobileImage.width} / ${featured.mobileImage.height}` }}
            variants={clipReveal}
            custom={1.05}
            initial="hidden"
            animate="show"
          >
            <img src={featured.mobileImage.src} width={featured.mobileImage.width} height={featured.mobileImage.height} alt={featured.mobileImage.alt} decoding="async" />
          </motion.div>
        </motion.div>
      )}
      </div>

      <motion.figcaption
        className="col-span-12 mt-5 grid gap-1 pr-[34%] md:col-span-4 md:col-start-2 md:pr-0 lg:col-start-3"
        {...fadeIn(1.4)}
      >
        <span className="meta">Fig. 01 — Live client website</span>
        <span className="text-[0.95rem] text-ink-2">
          <span className="serif-i text-[1.15rem] text-ink">{featured.title}</span>, {featured.location} ·{' '}
          <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className="link inline-block py-1">
            {prettyUrl(featured.liveUrl)}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </span>
      </motion.figcaption>
    </figure>
  )
}

export default function Hero() {
  const h = site.hero
  const reduce = usePrefersReducedMotion()
  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip pt-24 pb-24 md:pt-28 md:pb-36">
      <div className="container-x">
        <MetaStrip />

        <Mask
          as="h1"
          id="hero-title"
          trigger="load"
          delay={0.35}
          className="t-hero mt-10 md:mt-14"
          lines={h.lines}
          indent={['', 'md:pl-[12%]', '']}
        />

        <div className="mt-12 grid grid-cols-12 gap-x-[var(--gutter)] gap-y-10 md:mt-16">
          <motion.p className="lede col-span-12 max-w-[30rem] md:col-span-5 lg:col-span-4" {...fadeIn(0.9)}>
            {h.intro}
          </motion.p>

          <motion.div
            className="col-span-12 self-end md:col-span-7 lg:col-span-4"
            {...fadeIn(1.0)}
            aria-label={`${h.rotatingPrefix} ${h.rotating.join(', ')}`}
            role="text"
          >
            <p className="meta mb-2">For local service businesses</p>
            <p aria-hidden="true" className="flex flex-wrap items-baseline gap-x-[0.3em] text-[clamp(1.7rem,1.2rem+1.6vw,2.6rem)] leading-[1.05] tracking-[-0.035em]">
              <span>{h.rotatingPrefix}</span>
              {reduce ? (
                <span className="serif-i text-accent-ink">{h.rotating[0]}</span>
              ) : (
                <RotatingText
                  texts={h.rotating}
                  effect="slide"
                  splitBy="characters"
                  staggerDuration={0.018}
                  staggerFrom="first"
                  rotationInterval={2200}
                  transition={{ type: 'spring', damping: 30, stiffness: 380 }}
                  mainClassName="serif-i text-accent-ink overflow-hidden pb-[0.12em] -mb-[0.12em]"
                  splitLevelClassName="overflow-hidden pb-[0.12em] -mb-[0.12em]"
                />
              )}
            </p>
          </motion.div>

          <motion.div
            className="col-span-12 flex flex-col gap-4 self-end lg:col-span-4 lg:items-end"
            {...fadeIn(1.1)}
          >
            <MagneticButton href={h.primaryCta.href} className="w-full sm:w-auto sm:min-w-[19rem]" magnet={{ style: { display: 'block' } }}>
              {h.primaryCta.label}
            </MagneticButton>
            <Button href={h.secondaryCta.href} variant="text" arrow="down">
              {h.secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        <Showcase />
      </div>

      {/* Scroll cue: a single rule that draws, no bouncing chevrons */}
      <motion.div
        aria-hidden="true"
        className="container-x mt-28 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <motion.div
          className="rule-ink origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.6, ease: EASE_OUT, delay: 1.6 }}
        />
      </motion.div>
    </section>
  )
}
