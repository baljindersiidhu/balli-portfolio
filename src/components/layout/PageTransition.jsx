import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { coverPanel, pageExit } from '../../lib/animations'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Route change: the old page steps out in 0.2s, the new page is already
 * rendered underneath while an ink panel lifts away from it. Content is
 * never held back waiting for an animation.
 */
// The very first page load gets no cover: the hero's own entrance plays instead.
let firstLoad = true

export default function PageTransition({ children }) {
  const reduce = usePrefersReducedMotion()
  const [cover] = useState(() => !firstLoad)
  useEffect(() => {
    firstLoad = false
  }, [])
  if (reduce) return children
  return (
    <motion.div initial={false} animate={{ opacity: 1 }} exit={pageExit}>
      {cover && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] origin-top bg-ink"
          variants={coverPanel}
          initial="initial"
          animate="animate"
        />
      )}
      {children}
    </motion.div>
  )
}
