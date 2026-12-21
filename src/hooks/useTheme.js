import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { floodFrom } from '../lib/motion'

const KEY = 'balli-theme'

const systemPrefersDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches

const readSaved = () => {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

/**
 * Light / dark mode for the Astryx <Theme>. Saved choice → system preference.
 * index.html sets `color-scheme` on <html> before first paint, so there's no flash.
 * Until the visitor chooses, the site follows system changes live.
 */
export function useTheme() {
  const [mode, setMode] = useState(() => readSaved() ?? (systemPrefersDark() ? 'dark' : 'light'))

  // layout effect so the DOM is already updated when the view transition snapshots it
  useLayoutEffect(() => {
    document.documentElement.style.colorScheme = mode
    document.documentElement.dataset.mode = mode
  }, [mode])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => {
      if (!readSaved()) setMode(e.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  /**
   * Switch theme. With a click event, the new theme floods out of the button
   * as a growing circle (View Transitions); otherwise it changes instantly.
   */
  const toggle = useCallback(
    (event) => {
      const next = mode === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(KEY, next)
      } catch {
        /* private mode: still applies for this visit */
      }
      const el = event?.currentTarget
      const r = el?.getBoundingClientRect?.()
      const x = r ? r.left + r.width / 2 : window.innerWidth - 40
      const y = r ? r.top + r.height / 2 : 40
      floodFrom(x, y, () => flushSync(() => setMode(next)))
    },
    [mode],
  )

  return { mode, toggle }
}

export default useTheme
