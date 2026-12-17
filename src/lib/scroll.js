/**
 * Native smooth scrolling for in-page anchors. Moves focus to the target so
 * keyboard and screen-reader users land where sighted users do.
 */
const NAV_OFFSET = 80 // height of the sticky TopNav

export function scrollToTop(immediate = true) {
  window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' })
}

export function scrollToId(id, { focus = true, immediate = false } = {}) {
  const el = document.getElementById(id)
  if (!el) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
  window.scrollTo({ top, behavior: reduce || immediate ? 'instant' : 'smooth' })
  if (focus) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
  if (history.replaceState) history.replaceState(null, '', `#${id}`)
  return true
}
