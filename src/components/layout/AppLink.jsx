import { Link as RouterLink } from 'react-router-dom'
import { useHashNav } from '../../hooks/useHashNav'

/**
 * The link component every Astryx Link, Button, TopNavItem and ClickableCard
 * renders through (via <LinkProvider>):
 *  - '/#section' or '#section' → smooth-scroll on the home page, or go home first
 *  - '/route'                  → client-side navigation with React Router
 *  - anything else (http, mailto) → a normal anchor
 */
export default function AppLink({ href = '', onClick, ref, ...rest }) {
  const hashNav = useHashNav()

  if (href.startsWith('#') || href.startsWith('/#')) {
    const full = href.startsWith('/') ? href : `/${href}`
    return (
      <a
        ref={ref}
        href={full}
        onClick={(e) => {
          onClick?.(e)
          if (!e.defaultPrevented && !e.metaKey && !e.ctrlKey) hashNav(e, full)
        }}
        {...rest}
      />
    )
  }
  if (href.startsWith('/')) return <RouterLink ref={ref} to={href} onClick={onClick} {...rest} />
  return <a ref={ref} href={href} onClick={onClick} {...rest} />
}
