import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Seo from '../components/layout/Seo'
import MockupOffer from '../components/sections/MockupOffer'
import Button, { ArrowSwap } from '../components/ui/Button'
import Mask from '../components/ui/Mask'
import { Ph } from '../components/ui/Placeholder'
import { getProject, projects } from '../data/projects'
import { site } from '../data/site'
import { clipReveal, EASE, imageSettle, rise, stagger, viewport } from '../lib/animations'
import { prettyUrl, SHOW_PLACEHOLDERS } from '../lib/utils'
import NotFound from './NotFound'

const has = (v) => v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0)

/** One chapter: number + label in the margin, content in the text column. Hidden in production if empty. */
function Chapter({ n, label, value, phLabel, children }) {
  if (n === null) return null
  return (
    <section className="grid grid-cols-12 gap-x-[var(--gutter)] gap-y-5 border-t border-line py-12 md:py-16">
      <h2 className="col-span-12 flex items-baseline gap-3 md:col-span-3">
        <span className="font-mono text-[0.72rem] text-accent-ink">{String(n).padStart(2, '0')}</span>
        <span className="meta !text-ink">{label}</span>
      </h2>
      <div className="col-span-12 md:col-span-8 md:col-start-5">{has(value) ? children(value) : <span className="ph">[ADD {phLabel}]</span>}</div>
    </section>
  )
}

const Prose = (v) => <p className="serif max-w-3xl text-[clamp(1.45rem,1.15rem+1vw,2.1rem)] leading-[1.3] text-ink">{v}</p>

const List = (v) => (
  <motion.ol className="grid gap-x-10 border-t border-line sm:grid-cols-2" variants={stagger(0.05)} initial="hidden" whileInView="show" viewport={viewport}>
    {v.map((item, i) => (
      <motion.li key={item} variants={rise} className="grid grid-cols-[1.75rem_1fr] border-b border-line py-3.5 text-[1rem] leading-relaxed text-ink-2">
        <span className="font-mono text-[0.7rem] leading-[2.2] text-muted">{String.fromCharCode(97 + i)}</span>
        {item}
      </motion.li>
    ))}
  </motion.ol>
)

function Shot({ img, className, aspect = '', priority = false, caption }) {
  return (
    <figure className={className}>
      <motion.div className={`print ${aspect}`} style={{ aspectRatio: `${img.width} / ${img.height}` }} variants={clipReveal} initial="hidden" {...(priority ? { animate: 'show', custom: 0.35 } : { whileInView: 'show', viewport })}>
        <motion.img
          src={img.src}
          width={img.width}
          height={img.height}
          alt={img.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          variants={imageSettle}
          initial="hidden"
          {...(priority ? { animate: 'show', custom: 0.35 } : { whileInView: 'show', viewport })}
        />
      </motion.div>
      {caption && <figcaption className="meta mt-3">{caption}</figcaption>}
    </figure>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFound />

  const i = projects.indexOf(project)
  const next = projects[(i + 1) % projects.length]
  const title = `${project.title} — Case study | ${site.brand}, Web Developer`
  const description = project.shortDescription

  const meta = [
    { k: 'Type', v: project.kind },
    { k: 'Sector', v: project.category },
    project.location && { k: 'Location', v: project.location },
    { k: 'Year', v: project.year, ph: 'YEAR' },
    { k: 'Status', v: { live: 'Live', completed: 'Completed', 'in-progress': 'In progress', archived: 'Archived' }[project.status] },
    { k: 'Website', v: project.liveUrl && prettyUrl(project.liveUrl), ph: 'LIVE LINK' },
  ]
    .filter(Boolean)
    .filter((m) => has(m.v) || SHOW_PLACEHOLDERS)

  const visible = (v) => has(v) || SHOW_PLACEHOLDERS
  const order = ['background', 'problem', 'goals', 'solution', 'designDecisions', 'implementation', 'features', 'result']
  const numbers = {}
  order.filter((k) => visible(project[k])).forEach((k, idx) => (numbers[k] = idx + 1))
  const num = (k) => numbers[k] ?? null
  const galleryNo = String(Object.keys(numbers).length + 1).padStart(2, '0')

  const words = project.title.split(' ')
  const titleLines = words.length > 1 ? [words.slice(0, -1).join(' '), [{ text: words.at(-1), italic: true }]] : [project.title]

  return (
    <article>
      <Seo
        title={title}
        description={description}
        path={`/work/${project.slug}`}
        image={project.coverImage?.src ?? '/og.png'}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description,
          url: `${site.url}/work/${project.slug}`,
          ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
          keywords: project.technologies.join(', '),
          creator: { '@type': 'Person', name: site.name, alternateName: site.brand, url: site.url },
        }}
      />

      <header className="container-x pt-28 md:pt-36">
        <div className="flex items-baseline justify-between border-b border-line pb-3">
          <Link to="/#work" className="meta group inline-flex min-h-11 items-center gap-2 hover:text-ink">
            <ArrowLeft aria-hidden="true" className="size-3.5 transition-transform duration-500 group-hover:-translate-x-1" />
            All work
          </Link>
          <span className="meta">
            Case study {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <Mask as="h1" trigger="load" delay={0.1} className="t-hero mt-10 md:mt-14" lines={titleLines} />

        <div className="mt-10 grid grid-cols-12 gap-x-[var(--gutter)] gap-y-8 md:mt-14">
          <motion.p
            className="lede col-span-12 max-w-2xl md:col-span-7"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
          >
            {description}
          </motion.p>
          <motion.div
            className="col-span-12 flex flex-wrap items-center gap-x-6 gap-y-3 md:col-span-5 md:justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {project.liveUrl ? (
              <Button href={project.liveUrl}>Visit the live site</Button>
            ) : (
              SHOW_PLACEHOLDERS && <span className="ph">[ADD LIVE LINK]</span>
            )}
            {project.githubUrl ? (
              <Button href={project.githubUrl} variant="text">
                View the code
              </Button>
            ) : (
              SHOW_PLACEHOLDERS && project.kind === 'Personal project' && <span className="ph">[ADD GITHUB LINK]</span>
            )}
          </motion.div>
        </div>

        <motion.dl
          className="mt-14 grid grid-cols-2 border-t border-ink sm:grid-cols-3 lg:grid-cols-6"
          initial="hidden"
          animate="show"
          variants={stagger(0.05, 0.6)}
        >
          {meta.map((m) => (
            <motion.div key={m.k} variants={rise} className="border-b border-line py-4 pr-4">
              <dt className="meta">{m.k}</dt>
              <dd className="mt-1 truncate text-[0.95rem] text-ink">
                <Ph value={m.v} label={m.ph ?? m.k.toUpperCase()} fallback="—" />
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </header>

      {/* Hero imagery: the real site, desktop + phone */}
      {project.coverImage ? (
        <div className="container-x mt-14 md:mt-20">
          <div className="grid grid-cols-12 items-end gap-x-[var(--gutter)] gap-y-8">
            <Shot img={project.coverImage} priority className="col-span-12 md:col-span-9" caption={`Desktop — ${project.liveUrl ? prettyUrl(project.liveUrl) : project.title}`} />
            {project.mobileImage && (
              <Shot
                img={project.mobileImage}
                priority
                className="col-span-6 col-start-4 sm:col-span-4 sm:col-start-5 md:col-span-3"
                aspect="border-[5px] border-ink bg-ink"
                caption="Mobile"
              />
            )}
          </div>
        </div>
      ) : (
        SHOW_PLACEHOLDERS && (
          <div className="container-x mt-14">
            <span className="ph">[ADD SCREENSHOTS] /public/projects/{project.slug}/cover.webp + mobile.webp</span>
          </div>
        )
      )}

      <div className="container-x mt-20 md:mt-32">
        {/* numbers count only the chapters that are shown */}
        <Chapter n={num('background')} label="Background" value={project.background} phLabel="PROJECT BACKGROUND">
          {Prose}
        </Chapter>
        <Chapter n={num('problem')} label="The problem" value={project.problem} phLabel="ACTUAL CLIENT PROBLEM">
          {Prose}
        </Chapter>
        <Chapter n={num('goals')} label="Goals" value={project.goals} phLabel="PROJECT GOALS">
          {List}
        </Chapter>
        <Chapter n={num('solution')} label="Solution" value={project.solution} phLabel="WHAT YOU BUILT">
          {Prose}
        </Chapter>
        <Chapter n={num('designDecisions')} label="Design decisions" value={project.designDecisions} phLabel="DESIGN DECISIONS">
          {Prose}
        </Chapter>
        <Chapter n={num('implementation')} label="Technical implementation" value={project.implementation} phLabel="IMPLEMENTATION DETAILS">
          {(v) => (
            <>
              {List(v)}
              <p className="meta mt-6">Built with — {project.technologies.join(' · ')}</p>
            </>
          )}
        </Chapter>
        <Chapter n={num('features')} label="Key features" value={project.features} phLabel="KEY FEATURES">
          {List}
        </Chapter>
        <Chapter n={num('result')} label="Result" value={project.result} phLabel="RESULT">
          {(v) => (
            <div>
              {Prose(v)}
              <div className="mt-6">
                <Ph value={project.verifiedOutcome} label="VERIFIED OUTCOME — only numbers the client confirmed">
                  {(o) => <p className="border-l-2 border-accent pl-5 text-[1.05rem] text-ink">{o}</p>}
                </Ph>
              </div>
            </div>
          )}
        </Chapter>
      </div>

      {/* Gallery — alternating print sizes */}
      {has(project.screenshots) ? (
        <section aria-label="Screenshots" className="container-x mt-10 border-t border-line pt-12 md:pt-16">
          <h2 className="meta mb-10 flex items-baseline gap-3">
            <span className="font-mono text-[0.72rem] text-accent-ink">{galleryNo}</span>
            <span className="!text-ink">Gallery — from the live site</span>
          </h2>
          <ul className="grid grid-cols-12 gap-x-[var(--gutter)] gap-y-14">
            {project.screenshots.map((s, idx) => {
              const pattern = ['col-span-12 md:col-span-8', 'col-span-12 md:col-span-4 md:self-end', 'col-span-12 md:col-span-5', 'col-span-12 md:col-span-7', 'col-span-12 md:col-span-8 md:col-start-3']
              return (
                <li key={s.src} className={pattern[idx % pattern.length]}>
                  <Shot img={s} caption={`${String(idx + 1).padStart(2, '0')} — ${s.caption ?? s.alt}`} />
                </li>
              )
            })}
          </ul>
        </section>
      ) : (
        SHOW_PLACEHOLDERS && (
          <div className="container-x mt-8">
            <span className="ph">[ADD GALLERY SCREENSHOTS] /public/projects/{project.slug}/</span>
          </div>
        )
      )}

      {next && next !== project && (
        <nav aria-label="Next project" className="container-x mt-24 md:mt-36">
          <Link to={`/work/${next.slug}`} className="group block border-t border-ink pt-8 pb-16 md:pb-24">
            <span className="meta">Next case study</span>
            <span className="mt-6 flex items-end justify-between gap-6">
              <span className="text-[clamp(2.6rem,1rem+6vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.055em]">
                <span className="bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:0%_0.06em] bg-[position:0_92%] bg-no-repeat transition-[background-size] duration-700 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_0.06em]">
                  {next.title}
                </span>
              </span>
              <ArrowSwap className="mb-2 !size-10 text-accent-ink md:!size-16" />
            </span>
          </Link>
        </nav>
      )}

      <MockupOffer />
    </article>
  )
}
