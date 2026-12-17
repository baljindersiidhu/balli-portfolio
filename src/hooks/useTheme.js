import { useCallback, useEffect, useState } from 'react'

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

  useEffect(() => {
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

  const toggle = useCallback(() => {
    setMode((m) => {
      const next = m === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(KEY, next)
      } catch {
        /* private mode: still applies for this visit */
      }
      return next
    })
  }, [])

  return { mode, toggle }
}

export default useTheme
