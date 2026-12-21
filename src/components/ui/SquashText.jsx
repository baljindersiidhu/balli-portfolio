import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden'
import { gsap } from 'gsap'
import { prefersReducedMotion } from '../../lib/motion'

/**
 * Text whose letters squash and spring back when the pointer touches them
 * (scaleY .78 / scaleX 1.12 → 1 with elastic.out, anchored at the baseline).
 * Screen readers get the plain text; the letter spans are decoration.
 */
export default function SquashText({ text }) {
  const squash = (e) => {
    if (prefersReducedMotion()) return
    gsap.fromTo(
      e.currentTarget,
      { scaleY: 0.78, scaleX: 1.12 },
      { scaleY: 1, scaleX: 1, duration: 0.9, ease: 'elastic.out(1, 0.35)', overwrite: 'auto' },
    )
  }
  return (
    <>
      <VisuallyHidden>{text}</VisuallyHidden>
      <span aria-hidden="true" className="squash-text">
        {Array.from(text).map((ch, i) => (
          <span key={i} className="squash-text__ch" onPointerEnter={squash}>
            {ch === ' ' ? '\u00a0' : ch}
          </span>
        ))}
      </span>
    </>
  )
}
