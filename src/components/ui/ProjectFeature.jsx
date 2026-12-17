import { motion, useMotionValue, useSpring } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { clipReveal, EASE, imageSettle, rise, stagger, viewport } from '../../lib/animations'
import { cn, prettyUrl, SHOW_PLACEHOLDERS } from '../../lib/utils'
import { ArrowSwap } from './Button'

/**
 * A project presented as a featured case study rather than a card.
 * Three compositions rotate so no two neighbours look alike:
 *  - 'wide'   : full-width print, title set huge underneath
 *  - 'right'  : text column left, print right
 *  - 'index'  : no screenshot available → a typographic index entry
 * On fine pointers a "View case study" label follows the cursor over the image.
 */
function useCursorLabel() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 })
  const [show, setShow] = useState(false)
  const handlers = {
    onPointerMove: (e) => {
      if (e.pointerType !== 'mouse') return
      const r = e.currentTarget.getBoundingClientRect()
      x.set(e.clientX - r.left)
      y.set(e.clientY - r.top)
      if (!show) setShow(true)
    },
    onPointerLeave: () => setShow(false),
  }
  return { sx, sy, show, handlers }
}

function Print({ project, aspect, priority }) {
  const { sx, sy, show, handlers } = useCursorLabel()
  return (
    <div className="relative" {...handlers}>
      <motion.div className={cn('print', aspect)} style={aspect ? undefined : { aspectRatio: `${project.coverImage.width} / ${project.coverImage.height}` }} variants={clipReveal} initial="hidden" whileInView="show" viewport={viewport}>
        <motion.img
          src={project.coverImage.src}
          width={project.coverImage.width}
          height={project.coverImage.height}
          alt={project.coverImage.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          variants={imageSettle}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.035] motion-reduce:!transform-none"
        />
      </motion.div>
      {project.mobileImage && (
        <motion.div
          className="absolute -bottom-8 right-[6%] w-[22%] max-w-[11rem]"
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
        >
          <div style={{ aspectRatio: `${project.mobileImage.width} / ${project.mobileImage.height}` }} className="print border-[4px] border-ink bg-ink transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-2">
            <img src={project.mobileImage.src} width={project.mobileImage.width} height={project.mobileImage.height} alt="" loading="lazy" decoding="async" />
          </div>
        </motion.div>
      )}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 hidden items-center gap-2 whitespace-nowrap bg-accent px-4 py-2.5 text-[0.88rem] font-medium text-white md:flex"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        initial={false}
        animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.6 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        View case study <span aria-hidden="true">→</span>
      </motion.span>
    </div>
  )
}

function Meta({ project, compact = false }) {
  const rows = [
    ['Type', project.kind],
    ['Sector', project.category],
    project.location && ['Location', project.location],
    ['Built with', project.technologies.slice(0, 3).join(', ')],
  ].filter(Boolean)
  return (
    <motion.dl className={cn('grid grid-cols-2 gap-x-6', !compact && 'sm:grid-cols-4')} variants={stagger(0.05)} initial="hidden" whileInView="show" viewport={viewport}>
      {rows.map(([k, v]) => (
        <motion.div key={k} variants={rise} className="border-t border-line py-3">
          <dt className="meta">{k}</dt>
          <dd className="mt-1 text-[0.92rem] text-ink">{v}</dd>
        </motion.div>
      ))}
    </motion.dl>
  )
}

function Title({ project, size = 'xl' }) {
  return (
    <h3
      className={cn(
        'relative inline font-medium tracking-[-0.055em]',
        size === 'xl' ? 'text-[clamp(2.6rem,1rem+6.2vw,7.5rem)] leading-[0.9]' : 'text-[clamp(2.2rem,1.2rem+3.6vw,4.6rem)] leading-[0.92]',
      )}
    >
      <span className="bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:0%_0.06em] bg-[position:0_92%] bg-no-repeat transition-[background-size] duration-700 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_0.06em]">
        {project.title}
      </span>
    </h3>
  )
}

export default function ProjectFeature({ project, index, layout }) {
  const no = String(index + 1).padStart(2, '0')
  const to = `/work/${project.slug}`
  const hasImage = Boolean(project.coverImage)
  const mode = !hasImage ? 'index' : layout

  if (mode === 'wide') {
    return (
      <Link to={to} className="group block">
        <div className="mb-6 flex items-baseline justify-between">
          <span className="font-mono text-[0.8rem] text-accent-ink">{no}</span>
          <span className="meta">{project.status === 'live' && project.liveUrl ? `Live — ${prettyUrl(project.liveUrl)}` : project.kind}</span>
        </div>
        <Print project={project} aspect="aspect-[16/10] md:aspect-[16/9]" />
        <div className="mt-16 grid grid-cols-12 gap-x-[var(--gutter)] gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <Title project={project} />
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="text-[1.05rem] leading-relaxed text-ink-2">{project.shortDescription}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-medium text-ink">
              <span className="link">Read the case study</span>
              <ArrowSwap className="text-accent-ink" />
            </span>
          </div>
          <div className="col-span-12">
            <Meta project={project} />
          </div>
        </div>
      </Link>
    )
  }

  if (mode === 'right') {
    return (
      <Link to={to} className="group grid grid-cols-12 gap-x-[var(--gutter)] gap-y-10">
        <div className="col-span-12 flex flex-col lg:order-2 lg:col-span-7">
          <Print project={project} />
        </div>
        <div className="col-span-12 flex flex-col lg:order-1 lg:col-span-5">
          <span className="font-mono text-[0.8rem] text-accent-ink">{no}</span>
          <div className="mt-6">
            <Title project={project} size="l" />
          </div>
          <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-ink-2">{project.shortDescription}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-medium text-ink">
            <span className="link">Read the case study</span>
            <ArrowSwap className="text-accent-ink" />
          </span>
          <div className="mt-auto pt-10">
            <Meta project={project} compact />
          </div>
        </div>
      </Link>
    )
  }

  // 'index' — honest, typographic presentation for projects without screenshots
  return (
    <Link to={to} className="group block border-y border-ink py-10 md:py-14">
      <div className="grid grid-cols-12 gap-x-[var(--gutter)] gap-y-6">
        <span className="col-span-12 font-mono text-[0.8rem] text-accent-ink md:col-span-1">{no}</span>
        <div className="col-span-12 md:col-span-6">
          <Title project={project} size="l" />
          <p className="mt-5 max-w-lg text-[1.02rem] leading-relaxed text-ink-2">{project.shortDescription}</p>
          {SHOW_PLACEHOLDERS && <span className="ph mt-4">[ADD SCREENSHOT] /public/projects/{project.slug}/cover.webp</span>}
        </div>
        <div className="col-span-12 md:col-span-5">
          <p className="meta mb-2">What it does</p>
          <ol className="border-t border-line">
            {project.features.slice(0, 4).map((f, i) => (
              <li key={f} className="flex gap-4 border-b border-line py-2.5 text-[0.95rem] text-ink-2">
                <span className="font-mono text-[0.7rem] text-muted">{String.fromCharCode(97 + i)}</span>
                {f}
              </li>
            ))}
          </ol>
          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="meta">
              {project.kind} · {project.technologies.slice(0, 2).join(' + ')}
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-ink">
              <span className="link">Case study</span>
              <ArrowSwap className="text-accent-ink" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
