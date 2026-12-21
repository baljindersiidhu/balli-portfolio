import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden'
import { useEffect, useRef, useState } from 'react'
import { whyPoints } from '../../data/process'
import { projects } from '../../data/projects'
import { site } from '../../data/site'
import { useColorMode } from '../../hooks/useDecor'
import AppLink from '../layout/AppLink'
import './cinema.css'

const HEADLINE = ['I build websites', 'that help local businesses', 'win more customers.']
const featured = projects.slice(0, 3)
const TILES = [
  'blossom-landscaping-cover', 'hi-ampere-electrical-cover', 'blossom-landscaping-before-after',
  'blossom-landscaping-services', 'hi-ampere-electrical-mobile', 'hi-ampere-electrical-services',
  'smartseat-cover', 'hi-ampere-electrical-before-after', 'smartseat-seat-timeline',
].map((n) => `/projects/tiles/${n}.webp`)

/** Title lines split into masked rows for the line-by-line reveal. */
const Lines = ({ as: Tag = 'h2', lines, className = '' }) => (
  <Tag className={`cb-t ${className}`}>
    {lines.map((l) => (
      <span className="l" key={l}>
        {l}
      </span>
    ))}
  </Tag>
)

/**
 * The cinematic home: a fixed WebGL film (src/cinema/engine.js) scrubbed by
 * scroll through four chapters, with text layers on top, followed by a
 * regular content sheet (services, pricing, FAQ, contact…) that slides over it.
 *
 * Accessibility: the film's text layers are decoration (aria-hidden, links out
 * of the tab order); a visually hidden summary carries the same words, and
 * every link is also in the header or the content sheet below.
 */
export default function CinemaHome({ children, onFail }) {
  const root = useRef(null)
  const host = useRef(null)
  const engine = useRef(null)
  const mode = useColorMode()
  const modeRef = useRef(mode)
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    modeRef.current = mode
    engine.current?.setMode(mode)
  }, [mode])

  useEffect(() => {
    let alive = true
    let instance = null
    import('../../cinema/engine')
      .then(({ createCinema }) => {
        // React StrictMode (dev) runs this effect twice; skip the cancelled run
        // so two engines never share — and fight over — one WebGL context.
        if (!alive) return null
        // each engine draws on its own fresh canvas, removed again on destroy
        const canvas = document.createElement('canvas')
        canvas.className = 'cinema-canvas'
        canvas.setAttribute('aria-hidden', 'true')
        host.current.appendChild(canvas)
        return createCinema({
          canvas,
          root: root.current,
          mode: modeRef.current,
          reduce: false,
          assets: {
            tiles: TILES,
            shots: featured.map((p) => ({ title: p.title, kind: p.kind, cover: p.coverImage, mobileImage: p.mobileImage })),
          },
          onProgress: (f) => alive && setProgress(f),
        }).catch((err) => {
          canvas.remove()
          throw err
        })
      })
      .then((inst) => {
        if (!inst) return
        if (!alive) {
          inst.destroy()
          return
        }
        instance = engine.current = inst
        setReady(true)
        inst.intro()
      })
      .catch((err) => {
        console.warn('Cinematic home unavailable, using the standard page.', err)
        if (alive) onFail?.()
      })
    return () => {
      alive = false
      instance?.destroy()
      engine.current = null
    }
  }, [onFail])

  return (
    <div className="cinema" ref={root} data-ready={ready ? '' : undefined}>
      {/* loader */}
      <div className="cinema-loader" aria-hidden="true">
        <div className="cinema-ring">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" className="track" />
            <circle cx="50" cy="50" r="48" className="arc" style={{ strokeDashoffset: 301.6 * (1 - progress) }} />
          </svg>
          <span>{Math.round(progress * 100)}</span>
        </div>
      </div>

      <div ref={host} className="cinema-canvas-host" aria-hidden="true" />

      {/* What the film says, for screen readers and search engines */}
      <VisuallyHidden>
        <h1>{HEADLINE.join(' ')}</h1>
        <p>{site.hero.intro}</p>
        <h2>Selected work</h2>
        <ul>
          {featured.map((p) => (
            <li key={p.slug}>
              {p.title}: {p.shortDescription}
            </li>
          ))}
        </ul>
        <h2>{site.about.heading}</h2>
        {site.about.intro.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <ul>
          {whyPoints.map((w) => (
            <li key={w.title}>
              {w.title}: {w.body}
            </li>
          ))}
        </ul>
      </VisuallyHidden>

      {/* ---------- text layers (fixed, one per chapter) ---------- */}
      <div className="cinema-layer" data-layer aria-hidden="true">
        <div className="cb cb-landing" data-block data-chapter="0" data-at="0" data-in="0" data-hold="0.04" data-out="0.32" data-kind="landing">
          <div className="cb-scrim" />
          <div className="cb-inner">
            <div className="cb-k">{site.name} — independent web developer</div>
            <Lines as="div" lines={HEADLINE} className="cb-xl" />
            <div className="cb-btns">
              <AppLink href="/#contact" className="cb-btn cb-btn--solid" tabIndex={-1}>
                Get a free homepage mockup
              </AppLink>
              <AppLink href="/#work" className="cb-btn" tabIndex={-1}>
                See the work
              </AppLink>
            </div>
          </div>
        </div>
        <div className="cb cb-bottom" data-block data-chapter="0" data-at="0.62" data-in="0.3" data-hold="0.06" data-out="0.24">
          <div className="cb-scrim" />
          <Lines lines={['Websites for landscapers,', 'electricians, cafés', 'and local shops.']} />
          <p className="cb-p">{site.hero.intro}</p>
        </div>
      </div>

      <div className="cinema-layer" data-layer aria-hidden="true">
        {featured.map((p, i) => (
          <div
            key={p.slug}
            className={`cb ${i % 2 ? 'cb-left' : 'cb-right'}`}
            data-block
            data-chapter="1"
            data-at={[0.2, 0.44, 0.66][i]}
            data-in="0.08"
            data-hold={i === 2 ? 0.12 : 0.08}
            data-out="0.07"
          >
          <div className="cb-scrim" />
            <div className="cb-k">
              {String(i + 1).padStart(2, '0')} · {p.category}
              {p.location ? ` · ${p.location}` : ''}
            </div>
            <Lines lines={[p.title]} />
            <p className="cb-p">{p.shortDescription}</p>
            <div className="cb-btns">
              <AppLink href={`/work/${p.slug}`} className="cb-btn" tabIndex={-1}>
                Read the case study
              </AppLink>
              {p.liveUrl && (
                <a href={p.liveUrl} className="cb-btn cb-btn--ghost" target="_blank" rel="noreferrer" tabIndex={-1}>
                  Live site ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="cinema-layer" data-layer aria-hidden="true">
        <div className="cb cb-top" data-block data-chapter="2" data-at="0.12" data-in="0.12" data-hold="0.1" data-out="0.1">
          <div className="cb-scrim" />
          <div className="cb-k">{site.about.label}</div>
          <Lines lines={['One developer.', 'Fully accountable.']} />
          <p className="cb-p">{site.about.intro[0]}</p>
        </div>
        {[whyPoints.slice(0, 3), whyPoints.slice(3, 6)].map((group, gi) => (
          <div
            key={gi}
            className={`cb ${gi ? 'cb-right' : 'cb-left'}`}
            data-block
            data-chapter="2"
            data-at={[0.42, 0.64][gi]}
            data-in="0.12"
            data-hold="0.05"
            data-out="0.08"
          >
          <div className="cb-scrim" />
            <Lines lines={gi ? ['Built around', 'your business'] : ['No agency', 'layers']} />
            <ul className="cb-p cb-list">
              {group.map((w) => (
                <li key={w.title}>
                  <strong>{w.title}.</strong> {w.body}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="cb cb-mag-text" data-block data-chapter="2" data-at="0.86" data-in="0.1" data-hold="0.2" data-out="0.05">
          <div className="cb-scrim" />
          <Lines lines={['It starts with', 'a free mockup']} />
          <p className="cb-p">{site.mockupOffer.body}</p>
        </div>
        <div className="cinema-mag" data-magnifier>
          <svg viewBox="0 0 300 300" fill="none">
            <g className="mag-cross">
              <path d="M150 132v-14M150 168v14M132 150h-14M168 150h14" />
            </g>
            <g className="mag-c1">
              <circle cx="150" cy="150" r="149" strokeDasharray="460 20 2 20" />
            </g>
            <g className="mag-c2">
              <circle cx="150" cy="150" r="138" strokeDasharray="2 6" opacity=".6" />
            </g>
          </svg>
          <div className="mag-label">
            Your homepage <span>1 : 1 mockup</span>
          </div>
        </div>
      </div>

      <div className="cinema-layer" data-layer aria-hidden="true">
        <div className="cb cb-outro" data-block data-chapter="3" data-at="0.74" data-in="0.1" data-hold="1" data-out="0.1">
          <div className="cb-scrim" />
          <div className="cb-k">Your turn</div>
          <Lines lines={['Your business', 'could be next.']} />
          <p className="cb-p">{site.mockupOffer.body}</p>
          <div className="cb-btns">
            <AppLink href="/#contact" className="cb-btn cb-btn--solid" tabIndex={-1}>
              Get a free homepage mockup
            </AppLink>
            <AppLink href="/#projects" className="cb-btn" tabIndex={-1}>
              See all projects
            </AppLink>
          </div>
        </div>
      </div>

      <div className="cinema-prompt" aria-hidden="true">
        Scroll to explore<i />
      </div>

      {/* ---------- scroll distance for each chapter ---------- */}
      <section className="cinema-chapter" data-chapter id="top" style={{ height: '260vh' }} />
      <section className="cinema-chapter" data-chapter id="work" style={{ height: '520vh' }} />
      <section className="cinema-chapter" data-chapter id="about" style={{ height: '480vh' }} />
      <section className="cinema-chapter" data-chapter style={{ height: '140vh' }} />

      {/* ---------- regular content slides over the film ---------- */}
      <div className="cinema-sheet" data-sheet>
        {children}
      </div>
    </div>
  )
}
