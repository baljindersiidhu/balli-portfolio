import { lazy, Suspense } from 'react'
import { useLocation } from 'react-router-dom'
import { hasWebGL2, useColorMode, useIdle } from '../../hooks/useDecor'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

const AcidSquares = lazy(() => import('../reactbits/AcidSquares'))

/**
 * React Bits AcidSquares as a tiled "floor" under the footer: soft cushioned
 * tiles in Matcha greens that swell slowly, dip under the cursor and ripple on
 * click. `color` matches the footer background so the gaps show the page.
 * Decorative only — hidden from screen readers, loaded when idle, frozen for
 * reduced motion, skipped without WebGL2.
 */
export default function FooterFloor() {
  const mode = useColorMode()
  const idle = useIdle(3000)
  const reduce = usePrefersReducedMotion()
  // the cinematic home already runs a full-screen WebGL film; one canvas is enough there
  const onHome = useLocation().pathname === '/'
  if (!idle || !hasWebGL2() || (onHome && !reduce)) return null
  const dark = mode === 'dark'
  const small = window.innerWidth < 760
  return (
    <div className="footer-floor" aria-hidden="true">
      <Suspense fallback={null}>
        <AcidSquares
          key={mode}
          color={dark ? '#12140e' : '#f0f0e0'}
          accentColor={dark ? '#8db82c' : '#9cc23a'}
          secondaryColor={dark ? '#c0cba9' : '#3e481d'}
          lightMode={!dark}
          tileSize={0.9}
          gap={0.14}
          roundness={0.3}
          bulge={0.35}
          rotation={35}
          gloss={dark ? 0.6 : 0.4}
          waves={0.8}
          speed={0.4}
          pulse={0.8}
          pulseSpacing={1.6}
          lighting="split"
          tilt={0.78}
          zoom={1.1}
          depth={8}
          grain={0.06}
          fade={0.6}
          opacity={dark ? 0.9 : 0.85}
          hoverEffect="press"
          detail={small ? 'low' : 'medium'}
          paused={reduce}
          dpr={small ? 1 : 1.5}
        />
      </Suspense>
    </div>
  )
}
