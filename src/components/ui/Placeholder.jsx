import { SHOW_PLACEHOLDERS, parsePlaceholders } from '../../lib/utils'

/**
 * Shows `[ADD …]` in development when `value` is missing.
 * In production: renders `fallback` (or nothing).
 */
export function Ph({ value, label, fallback = null, children }) {
  if (value !== null && value !== undefined && value !== '' && !(Array.isArray(value) && !value.length)) {
    return children ? children(value) : value
  }
  if (SHOW_PLACEHOLDERS) return <span className="ph">[ADD {label}]</span>
  return fallback
}

/** Renders text that may contain {{PLACEHOLDER: …}} tokens (see lib/utils). */
export function RichText({ text }) {
  return parsePlaceholders(text).map((part, i) =>
    part.type === 'placeholder' ? (
      <span key={i} className="ph mx-0.5">
        [CONFIRM: {part.value}]
      </span>
    ) : (
      <span key={i}>{part.value}</span>
    ),
  )
}

export default Ph
