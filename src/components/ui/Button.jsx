import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useHashNav } from '../../hooks/useHashNav'
import { cn, isExternal } from '../../lib/utils'

/** Two arrows stacked; on hover the first leaves and the second arrives. */
export function ArrowSwap({ dir = 'right', className }) {
  const Icon = dir === 'down' ? ArrowDown : dir === 'up-right' ? ArrowUpRight : ArrowRight
  return (
    <span className={cn('arrow-swap', className)} aria-hidden="true">
      <Icon strokeWidth={1.75} />
      <Icon strokeWidth={1.75} />
    </span>
  )
}

/**
 * Every CTA and link-with-arrow goes through here.
 * variant: 'solid' (ink block) | 'outline' | 'text' (underlined link + arrow)
 * href: '#section' smooth-scrolls (or goes home first), '/route' uses the router,
 * 'http…' opens in a new tab.
 */
export default function Button({ href, children, variant = 'solid', arrow = 'right', className, onClick, type = 'button', ...rest }) {
  const hashNav = useHashNav()
  const external = href && isExternal(href)
  const dir = external ? 'up-right' : arrow
  const cls = cn(
    variant === 'text' ? 'group inline-flex min-h-11 items-center gap-2 font-medium' : cn('btn', variant === 'outline' && 'btn-outline'),
    dir === 'down' && 'arrow-down',
    className,
  )
  const inner = (
    <>
      <span className={variant === 'text' ? 'link' : undefined}>{children}</span>
      {arrow && <ArrowSwap dir={dir} className={variant === 'text' ? 'text-accent-ink' : undefined} />}
    </>
  )

  if (!href)
    return (
      <button type={type} className={cls} onClick={onClick} {...rest}>
        {inner}
      </button>
    )
  if (href.startsWith('#') || href.startsWith('/#'))
    return (
      <a
        href={href.startsWith('/') ? href : `/${href}`}
        className={cls}
        onClick={(e) => {
          onClick?.(e)
          hashNav(e, href)
        }}
        {...rest}
      >
        {inner}
      </a>
    )
  if (external || href.startsWith('mailto:'))
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} onClick={onClick} {...rest}>
        {inner}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    )
  return (
    <Link to={href} className={cls} onClick={onClick} {...rest}>
      {inner}
    </Link>
  )
}
