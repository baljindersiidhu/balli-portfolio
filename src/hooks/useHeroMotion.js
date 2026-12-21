import { gsap } from 'gsap'
import { useEffect, useLayoutEffect } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/**
 * Hero motion, from the burst brief:
 *  - burst-in: copy rises in with a stagger; the screenshot wall bursts open
 *    as a circle from its bottom-right corner while scaling .86 → 1.
 *  - pointer parallax: layers drift by depth (eased 0.06 per frame) using the
 *    CSS `translate` property, so they never fight GSAP's transforms.
 */
const DEPTHS = [
  ['.hero-wall', 6],
  ['.hero-spiral', 14],
  ['.hero-masked', -5],
]

export function useHeroMotion(rootRef) {
  // The photo-filled headline measures its letters; hide it until the
  // heading font has loaded so it never flashes in the fallback face.
  useLayoutEffect(() => {
    const el = rootRef.current?.querySelector('.hero-masked')
    if (!el) return undefined
    let alive = true
    el.style.visibility = 'hidden'
    const show = () => alive && (el.style.visibility = '')
    const timer = setTimeout(show, 1500) // never wait longer than this
    ;(document.fonts?.ready ?? Promise.resolve()).then(show)
    return () => {
      alive = false
      clearTimeout(timer)
      el.style.visibility = ''
    }
  }, [rootRef])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        '.hero-wall',
        { clipPath: 'circle(0% at 97% 88%)', scale: 0.86, transformOrigin: '97% 88%' },
        { clipPath: 'circle(150% at 97% 88%)', scale: 1, duration: 1.05, ease: 'power2.out', clearProps: 'clipPath,scale,transform' },
        0.08,
      )
      tl.from('[data-burst]', { y: 14, opacity: 0, duration: 0.5, stagger: 0.06, clearProps: 'transform,opacity' }, 0.3)
    }, root)
    return () => ctx.revert()
  }, [rootRef])

  useEffect(() => {
    const root = rootRef.current
    const fine = window.matchMedia?.('(pointer: fine)').matches
    if (!root || !fine) return undefined
    let tx = 0
    let ty = 0
    let mx = 0
    let my = 0
    let raf = 0
    const onMove = (e) => {
      tx = e.clientX / window.innerWidth - 0.5
      ty = e.clientY / window.innerHeight - 0.5
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const tick = () => {
      raf = 0
      mx += (tx - mx) * 0.06
      my += (ty - my) * 0.06
      // looked up each frame: the spiral mounts later, after the page is idle
      for (const [sel, d] of DEPTHS) {
        const el = root.querySelector(sel)
        if (el) el.style.translate = `${(-mx * d * 2).toFixed(2)}px ${(-my * d * 1.4).toFixed(2)}px`
      }
      if (Math.abs(tx - mx) > 0.0005 || Math.abs(ty - my) > 0.0005) raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
      DEPTHS.forEach(([sel]) => {
        const el = root.querySelector(sel)
        if (el) el.style.translate = ''
      })
    }
  }, [rootRef])
}
