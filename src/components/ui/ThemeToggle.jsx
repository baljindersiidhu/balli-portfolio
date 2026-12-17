import { motion } from 'motion/react'
import { useTheme } from '../../hooks/useTheme'
import { EASE } from '../../lib/animations'

/** A half-filled disc: paper ↔ ink. The fill slides across when toggled. */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next === 'dark' ? 'ink (dark)' : 'paper (light)'} theme`}
      className={`grid size-11 place-items-center text-ink ${className}`}
    >
      <span className="relative block size-[18px] overflow-hidden rounded-full border border-ink" aria-hidden="true">
        <motion.span
          className="absolute inset-y-0 left-0 w-full bg-ink"
          initial={false}
          animate={{ x: theme === 'dark' ? '50%' : '-50%' }}
          transition={{ duration: 0.6, ease: EASE }}
        />
      </span>
    </button>
  )
}
