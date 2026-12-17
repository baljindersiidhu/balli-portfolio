import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { contactNav, navigation } from '../../data/navigation'
import { site } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useHashNav } from '../../hooks/useHashNav'
import { EASE, EASE_INOUT, EASE_OUT } from '../../lib/animations'
import { scrollToTop } from '../../lib/scroll'
import { cn } from '../../lib/utils'
import { ArrowSwap } from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'

const SECTION_IDS = [...navigation.map((n) => n.id), contactNav.id]

export function Wordmark({ onClick, className }) {
  const location = useLocation()
  return (
    <Link
      to="/"
      onClick={(e) => {
        onClick?.()
        if (location.pathname === '/') {
          e.preventDefault()
          scrollToTop(false)
          history.replaceState(null, '', '/')
        }
      }}
      className={cn('group inline-flex items-baseline gap-2 py-2.5 leading-none', className)}
    >
      <span className="text-[1.45rem] font-semibold tracking-[-0.06em] text-ink">
        {site.brand}
        <span className="text-accent">.</span>
      </span>
      <span className="serif-i hidden text-[1.05rem] text-muted transition-colors duration-300 group-hover:text-ink sm:inline">
        web developer
      </span>
      <span className="sr-only"> — {site.name}, home</span>
    </Link>
  )
}

export default function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [condensed, setCondensed] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS, isHome)
  const hashNav = useHashNav()
  const menuBtn = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    const sentinel = document.getElementById('top-sentinel')
    if (!sentinel) return undefined
    const io = new IntersectionObserver(([e]) => setCondensed(!e.isIntersecting))
    io.observe(sentinel)
    return () => io.disconnect()
  }, [location.pathname])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll('a, button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    const btn = menuBtn.current
    requestAnimationFrame(() => panel.current?.querySelector('a')?.focus())
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      btn?.focus()
    }
  }, [open])

  const [prevPath, setPrevPath] = useState(location.pathname)
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname)
    setOpen(false)
  }

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => hashNav(null, `#${id}`))
  }

  return (
    <>
      <span id="top-sentinel" aria-hidden="true" className="absolute top-0 h-8 w-px" />
      <motion.header
        initial={{ y: '-100%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.1 }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500',
          condensed || open ? 'bg-bg/92 shadow-[0_1px_0_var(--line)] backdrop-blur-[6px]' : 'bg-transparent',
        )}
      >
        <nav
          aria-label="Main"
          className={cn(
            'container-x grid grid-cols-[1fr_auto] items-center gap-6 transition-[height] duration-500 ease-[var(--ease-editorial)] lg:grid-cols-[1fr_auto_1fr]',
            condensed ? 'h-14' : 'h-20',
          )}
        >
          <Wordmark onClick={() => setOpen(false)} />

          <ul className="hidden items-center gap-7 lg:flex">
            {navigation.map((item, i) => {
              const isActive = isHome && active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative flex items-baseline gap-1.5 py-2 text-[0.92rem] transition-colors duration-300',
                      isActive ? 'text-ink' : 'text-muted hover:text-ink',
                    )}
                  >
                    <span className="font-mono text-[0.62rem] tracking-normal text-muted">0{i + 1}</span>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-accent"
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center justify-end gap-2 sm:gap-4">
            <a
              href={`/#${contactNav.id}`}
              onClick={(e) => go(e, contactNav.id)}
              className="group hidden min-h-11 items-center gap-2 whitespace-nowrap text-[0.92rem] font-medium text-ink lg:inline-flex"
            >
              <span className="size-1.5 bg-accent" aria-hidden="true" />
              <span className="link-quiet">Free mockup</span>
              <ArrowSwap className="text-accent-ink" />
            </a>
            <ThemeToggle />
            <button
              ref={menuBtn}
              type="button"
              className="flex min-h-11 items-center gap-2 px-1 text-[0.92rem] font-medium text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-6" aria-hidden="true">
                <span className={cn('absolute left-0 top-0 h-px w-full bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)]', open && 'translate-y-1.5 rotate-45')} />
                <span className={cn('absolute bottom-0 left-0 h-px w-full bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)]', open && '-translate-y-1.5 -rotate-45')} />
              </span>
              <span>{open ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-bg pt-20 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.7, ease: EASE_INOUT } }}
            exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.5, ease: EASE_INOUT } }}
          >
            <ul className="container-x flex flex-1 flex-col justify-center">
              {[...navigation, contactNav].map((item, i) => (
                <li key={item.id} className="overflow-hidden border-b border-line">
                  <motion.a
                    href={`/#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%', transition: { duration: 0.8, ease: EASE_OUT, delay: 0.25 + i * 0.05 } }}
                    className="flex items-baseline justify-between py-3"
                  >
                    <span className="serif-i text-[2.9rem] leading-none text-ink">{item.label}</span>
                    <span className="font-mono text-[0.7rem] text-muted">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="container-x grid gap-1 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
              <p className="meta">Write to me</p>
              <a href={`mailto:${site.email}`} className="link w-fit text-[1.05rem] text-ink">
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
