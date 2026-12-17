import { useCallback, useEffect, useState } from 'react'

const KEY = 'balli-theme'

const read = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

/**
 * Theme state. The initial value is applied by an inline script in index.html
 * before first paint (saved choice → system preference → light), so there's no flash.
 * Until the visitor chooses, the site follows system changes live.
 */
export function useTheme() {
  const [theme, setThemeState] = useState(read)

  const apply = useCallback((next, persist) => {
    const root = document.documentElement
    root.classList.add('theme-transition')
    root.dataset.theme = next
    setThemeState(next)
    if (persist) {
      try {
        localStorage.setItem(KEY, next)
      } catch {
        /* storage unavailable (private mode) — theme still applies for this visit */
      }
    }
    window.setTimeout(() => root.classList.remove('theme-transition'), 400)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => {
      let saved = null
      try {
        saved = localStorage.getItem(KEY)
      } catch {
        /* ignore */
      }
      if (!saved) apply(e.matches ? 'dark' : 'light', false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [apply])

  const toggle = useCallback(() => apply(read() === 'dark' ? 'light' : 'dark', true), [apply])

  return { theme, toggle }
}

export default useTheme
