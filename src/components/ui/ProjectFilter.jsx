import { motion } from 'motion/react'
import { EASE } from '../../lib/animations'
import { cn } from '../../lib/utils'

/** Text tabs with a sliding rule — no pills. */
export default function ProjectFilter({ categories, counts, active, onChange }) {
  return (
    <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-7 gap-y-2">
      {categories.map((c) => {
        const on = c === active
        return (
          <button
            key={c}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(c)}
            className={cn(
              'relative flex min-h-11 items-baseline gap-1.5 text-[1rem] transition-colors duration-300',
              on ? 'text-ink' : 'text-muted hover:text-ink',
            )}
          >
            {c}
            <sup className="font-mono text-[0.65rem] text-muted">{counts[c]}</sup>
            {on && (
              <motion.span
                layoutId="filter-rule"
                className="absolute bottom-1.5 left-0 right-0 h-[2px] bg-accent"
                transition={{ duration: 0.5, ease: EASE }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
