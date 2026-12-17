/** Join class names, skipping falsy values. */
export const cn = (...parts) => parts.filter(Boolean).join(' ')

/** True in `npm run dev`; false in production builds. Placeholders only render when true. */
export const SHOW_PLACEHOLDERS = import.meta.env.DEV || import.meta.env.VITE_SHOW_PLACEHOLDERS === 'true'

const TOKEN = /\{\{PLACEHOLDER:\s*([^}]+)\}\}/

/**
 * Split text containing {{PLACEHOLDER: …}} tokens.
 * Production: drops every sentence that contains a token.
 * Development: returns parts so the token can render as a visible tag.
 */
export function parsePlaceholders(text) {
  if (!text) return []
  if (!SHOW_PLACEHOLDERS) {
    const clean = text
      .split(/(?<=[.!?])\s+/)
      .filter((s) => !TOKEN.test(s))
      .join(' ')
      .trim()
    return [{ type: 'text', value: clean }]
  }
  return text
    .split(/(\{\{PLACEHOLDER:[^}]+\}\})/)
    .filter(Boolean)
    .map((part) => {
      const m = part.match(TOKEN)
      return m ? { type: 'placeholder', value: m[1].trim() } : { type: 'text', value: part }
    })
}

export const isExternal = (href) => /^https?:\/\//.test(href)

export const prettyUrl = (url) => url?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
