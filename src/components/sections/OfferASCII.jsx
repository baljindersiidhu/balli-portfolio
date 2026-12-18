import { lazy, Suspense } from 'react'
import { hasWebGL2, useColorMode, useIdle } from '../../hooks/useDecor'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

const GradientASCII = lazy(() => import('../reactbits/GradientASCII'))

/**
 * React Bits GradientASCII inside the free-mockup card: a ring of drifting
 * characters (the "eclipse" shape) framing the call-to-action button.
 * Decorative only — hidden from screen readers, loaded when idle, still for
 * reduced-motion visitors (the component handles that), skipped without WebGL2.
 */
export default function OfferASCII() {
  const mode = useColorMode()
  const idle = useIdle(2500)
  const reduce = usePrefersReducedMotion()
  if (!idle || !hasWebGL2()) return null
  const dark = mode === 'dark'
  return (
    <div className="offer-ascii" aria-hidden="true">
      <Suspense fallback={null}>
        <GradientASCII
          key={mode}
          shape="eclipse"
          colors={dark ? ['#3e481d', '#8fa25a', '#c0cba9', '#eef3dc'] : ['#c9d6a0', '#8fa25a', '#5f7a1c', '#2c3a10']}
          lightMode={!dark}
          characters=" .:-=+*#%@"
          cellSize={14}
          density={0.75}
          glyphOpacity={dark ? 0.85 : 0.7}
          gradientOpacity={dark ? 0.5 : 0.35}
          glow={dark ? 0.25 : 0.1}
          softness={0.7}
          scale={1.15}
          flow={0.5}
          speed={reduce ? 0 : 0.7}
          grain={0.04}
          clickEffect="wave"
          fontFamily='"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
          dpr={window.innerWidth < 760 ? 1 : 1.5}
        />
      </Suspense>
    </div>
  )
}
