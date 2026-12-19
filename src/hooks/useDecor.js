import { useEffect, useState } from 'react'

/** The site's light/dark mode, kept in sync with <html data-mode> (set by useTheme). */
export function useColorMode() {
  const read = () => (document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light')
  const [mode, setMode] = useState(read)
  useEffect(() => {
    const mo = new MutationObserver(() => setMode(read()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] })
    return () => mo.disconnect()
  }, [])
  return mode
}

/** True once the browser is idle, so decorative WebGL never delays the first paint. */
export function useIdle(timeout = 1500) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const go = () => setReady(true)
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(go, { timeout })
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(go, 600)
    return () => clearTimeout(id)
  }, [timeout])
  return ready
}

let webgl2
/** Whether WebGL2 is available (checked once). */
export function hasWebGL2() {
  if (webgl2 === undefined) {
    try {
      webgl2 = Boolean(document.createElement('canvas').getContext('webgl2'))
    } catch {
      webgl2 = false
    }
  }
  return webgl2
}

/** Live result of a CSS media query (e.g. '(max-width: 760px)'). */
export function useMediaQuery(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = (e) => setMatch(e.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}
