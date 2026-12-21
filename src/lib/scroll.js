/**
 * Native smooth scrolling for in-page anchors. Moves focus to the target so
 * keyboard and screen-reader users land where sighted users do.
 */
const NAV_OFFSET = 80 // height of the sticky TopNav

/** The cinematic home page runs Lenis smooth scrolling; use it when it's there. */
const lenis = () => window.__lenis

export function scrollToTop(immediate = true) {
  if (lenis()) lenis().scrollTo(0, { immediate })
  else window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' })
}

export function scrollToId(id, { focus = true, immediate = false } = {}) {
  const el = document.getElementById(id)
  if (!el) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
  if (lenis()) lenis().scrollTo(top, { immediate: reduce || immediate, duration: 1.8 })
  else window.scrollTo({ top, behavior: reduce || immediate ? 'instant' : 'smooth' })
  if (focus) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
  if (history.replaceState) history.replaceState(null, '', `#${id}`)
  return true
}
