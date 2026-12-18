import { lazy, Suspense, useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

const LineSpiral = lazy(() => import('../reactbits/LineSpiral'))

/** Follow the site's light/dark mode (set on <html data-mode> by useTheme). */
function useMode() {
  const read = () => (document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light')
  const [mode, setMode] = useState(read)
  useEffect(() => {
    const mo = new MutationObserver(() => setMode(read()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] })
    return () => mo.disconnect()
  }, [])
  return mode
}

/** Load the WebGL effect only after the page is idle, so it never delays the first paint. */
function useIdle() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const go = () => setReady(true)
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(go, { timeout: 1500 })
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(go, 600)
    return () => clearTimeout(id)
  }, [])
  return ready
}

const supportsWebGL2 = () => {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}

/**
 * React Bits LineSpiral as a decorative hero backdrop in Matcha greens.
 * Light mode draws ink lines; dark mode glows. Purely decorative (aria-hidden),
 * frozen for reduced-motion visitors, skipped where WebGL2 isn't available.
 */
export default function HeroSpiral() {
  const mode = useMode()
  const idle = useIdle()
  const reduce = usePrefersReducedMotion()
  const [ok] = useState(supportsWebGL2)
  if (!idle || !ok) return null
  const dark = mode === 'dark'
  return (
    <div className="hero-spiral" aria-hidden="true">
      <Suspense fallback={null}>
        <LineSpiral
          colors={dark ? ['#e3ebc8', '#c0cba9', '#8fa25a'] : ['#5f8a12', '#2c4a0c', '#8db82c']}
          lightMode={!dark}
          lines={6}
          layers={3}
          twist={1}
          speed={0.6}
          spin={0.15}
          thickness={dark ? 1 : 1.3}
          streaks={0.5}
          glow={dark ? 0.5 : 0.3}
          brightness={dark ? 0.8 : 1}
          fade={0.85}
          opacity={dark ? 0.55 : 0.5}
          mouseInteraction
          clickBurst
          paused={reduce}
          dpr={window.innerWidth < 760 ? 1 : 1.5}
        />
      </Suspense>
    </div>
  )
}
