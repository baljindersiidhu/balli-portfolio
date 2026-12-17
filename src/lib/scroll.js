/**
 * Smooth scrolling with Lenis, loaded lazily and only when it helps:
 * - not on touch devices (native momentum scrolling is better there)
 * - not when the visitor prefers reduced motion
 * Anchor links go through `scrollToId`, which uses Lenis when active and the
 * native API otherwise, then moves focus to the target for keyboard/screen-reader users.
 */
let lenis = null
let rafId = 0

export async function initSmoothScroll() {
  if (typeof window === 'undefined' || lenis) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = window.matchMedia('(pointer: coarse)').matches
  if (reduce || coarse) return
  const { default: Lenis } = await import('lenis')
  lenis = new Lenis({ duration: 1.05, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: false })
  const raf = (time) => {
    lenis?.raf(time)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)
}

export function destroySmoothScroll() {
  cancelAnimationFrame(rafId)
  lenis?.destroy()
  lenis = null
}

export function scrollToTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate, force: true })
  else window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' })
}

export function scrollToId(id, { focus = true, immediate = false } = {}) {
  const el = document.getElementById(id)
  if (!el) return false
  const offset = -88 // matches scroll-padding-top in globals.css
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (lenis) {
    lenis.resize() // page height may have changed (route change, accordions)
    // Lenis already honours the CSS scroll-padding-top set on <html>
    lenis.scrollTo(el, { duration: 1.1, immediate, force: true })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: reduce || immediate ? 'instant' : 'smooth' })
  }
  if (focus) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
  if (history.replaceState) history.replaceState(null, '', `#${id}`)
  return true
}
