import { lazy, Suspense } from 'react'
import { hasWebGL2, useColorMode, useIdle } from '../../hooks/useDecor'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

const LineSpiral = lazy(() => import('../reactbits/LineSpiral'))

/**
 * React Bits LineSpiral as a decorative hero backdrop in Matcha greens.
 * Light mode draws ink lines; dark mode glows. Purely decorative (aria-hidden),
 * frozen for reduced-motion visitors, skipped where WebGL2 isn't available.
 */
export default function HeroSpiral() {
  const mode = useColorMode()
  const idle = useIdle()
  const reduce = usePrefersReducedMotion()
  if (!idle || !hasWebGL2()) return null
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
