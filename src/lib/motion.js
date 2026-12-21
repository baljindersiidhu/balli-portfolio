/*
 * Motion helpers adapted from the "burst" product-hero brief:
 * colour flood from a point, fly-to-target chips and elastic bounces.
 * Everything checks prefers-reduced-motion and falls back to an instant change.
 */
import { gsap } from 'gsap'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)

/**
 * Run `update` (which must change the DOM synchronously) inside a View
 * Transition, revealing the new page as a circle growing out of (x, y)
 * until it covers the farthest corner + 40px. Falls back to an instant update.
 */
export function floodFrom(x, y, update) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update()
    return
  }
  const w = window.innerWidth
  const h = window.innerHeight
  const r = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 40
  const t = document.startViewTransition(update)
  t.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 850, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
    .catch(() => {})
}

/** Elastic "landed" bounce (scale 1.14 → 1). */
export function bounce(el) {
  if (!el || prefersReducedMotion()) return
  gsap.fromTo(el, { scale: 1.14 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' })
}

/**
 * A small chip with `label` leaves `fromEl` and is lobbed into `toEl`
 * (x eases in-out, y dips then lifts with back.in, spinning and shrinking),
 * then `toEl` bounces. Positions are viewport-fixed, so it works while the
 * page scrolls underneath.
 */
export function flyChip(fromEl, label, toEl) {
  if (!fromEl || !toEl || prefersReducedMotion()) {
    bounce(toEl)
    return
  }
  const a = fromEl.getBoundingClientRect()
  const b = toEl.getBoundingClientRect()
  const chip = document.createElement('div')
  chip.className = 'fly-chip'
  chip.textContent = label
  chip.setAttribute('aria-hidden', 'true')
  document.body.appendChild(chip)
  const cw = chip.offsetWidth
  const ch = chip.offsetHeight
  const x0 = a.left + a.width / 2 - cw / 2
  const y0 = a.top + a.height / 2 - ch / 2
  const x1 = b.left + b.width / 2 - cw / 2
  const y1 = b.top + b.height / 2 - ch / 2
  gsap.set(chip, { x: x0, y: y0, scale: 0.6, opacity: 0 })
  const tl = gsap.timeline({ onComplete: () => chip.remove() })
  tl.to(chip, { opacity: 1, scale: 1, duration: 0.15 })
  tl.to(chip, { x: x1, duration: 0.8, ease: 'power1.inOut' }, 0.15)
  tl.to(chip, { y: y1, duration: 0.8, ease: 'back.in(1.1)' }, 0.15)
  tl.to(chip, { rotation: 18, scale: 0.35, duration: 0.8, ease: 'power1.in' }, 0.15)
  tl.add(() => bounce(toEl), 0.9)
  tl.to(chip, { opacity: 0, duration: 0.1 }, 0.9)
}
