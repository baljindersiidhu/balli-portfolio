import { AnimatePresence, motion } from 'motion/react'
import { useId, useRef, useState } from 'react'
import { EASE } from '../../lib/animations'
import { cn } from '../../lib/utils'
import { RichText } from './Placeholder'

/**
 * Minimal accordion (WAI-ARIA pattern). Several items can be open at once.
 * Arrow keys / Home / End move between questions. The plus becomes a minus.
 */
export default function Accordion({ items }) {
  const [open, setOpen] = useState(() => new Set([0]))
  const base = useId()
  const buttons = useRef([])

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  const onKeyDown = (e, i) => {
    const n = items.length
    const map = { ArrowDown: (i + 1) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 }
    if (e.key in map) {
      e.preventDefault()
      buttons.current[map[e.key]]?.focus()
    }
  }

  return (
    <div className="border-t border-ink">
      {items.map((item, i) => {
        const isOpen = open.has(i)
        const btnId = `${base}-q${i}`
        const panelId = `${base}-a${i}`
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                ref={(el) => (buttons.current[i] = el)}
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="group grid w-full grid-cols-[2.25rem_1fr_1.25rem] items-baseline gap-3 py-5 text-left md:py-6"
              >
                <span className="font-mono text-[0.72rem] text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[clamp(1.1rem,1rem+0.45vw,1.35rem)] font-medium leading-snug tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent-ink">
                  {item.q}
                </span>
                <span aria-hidden="true" className="relative block size-3.5 self-center">
                  <span className="absolute left-0 top-1/2 h-px w-full bg-ink" />
                  <span className={cn('absolute left-1/2 top-0 h-full w-px bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)]', isOpen && 'scale-y-0')} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 pl-[2.25rem] pr-6 text-[1rem] leading-relaxed text-ink-2">
                    <RichText text={item.a} />
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
