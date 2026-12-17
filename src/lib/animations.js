/**
 * Motion language — "ink & mask".
 * Things don't fade in from nowhere: type rises out of a mask (like a line of
 * set type sliding into place), images are uncovered by a clip, rules draw.
 * Body copy is never hidden. One easing family; transform/opacity/clip only.
 */
export const EASE = [0.22, 1, 0.36, 1] // editorial
export const EASE_OUT = [0.16, 1, 0.3, 1] // expo-out
export const EASE_INOUT = [0.76, 0, 0.24, 1] // quart in-out, for wipes

export const DUR = { xs: 0.25, s: 0.45, m: 0.8, l: 1.1, xl: 1.4 }

export const viewport = { once: true, margin: '0px 0px -10% 0px' }

/** A line of type rising out of its mask. Parent must have overflow: hidden. */
export const lineRise = {
  hidden: { y: '108%' },
  show: (i = 0) => ({ y: '0%', transition: { duration: DUR.l, ease: EASE_OUT, delay: i * 0.09 } }),
}

/** Characters for serif italic words — a quicker, finer stagger. */
export const charRise = {
  hidden: { y: '110%', rotate: 6 },
  show: (i = 0) => ({ y: '0%', rotate: 0, transition: { duration: 0.9, ease: EASE_OUT, delay: i } }),
}

/** Image uncovered upward by a clip, while the picture settles from a slight zoom. */
export const clipReveal = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  show: (d = 0) => ({ clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: DUR.xl, ease: EASE_INOUT, delay: d } }),
}
export const imageSettle = {
  hidden: { scale: 1.18 },
  show: (d = 0) => ({ scale: 1, transition: { duration: 1.8, ease: EASE_OUT, delay: d } }),
}

/** A hairline drawing itself from the left. */
export const drawLine = {
  hidden: { scaleX: 0 },
  show: (d = 0) => ({ scaleX: 1, transition: { duration: DUR.xl, ease: EASE_INOUT, delay: d } }),
}

/** Small items (metadata, list rows): short rise, staggered by the parent. */
export const rise = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.m, ease: EASE } },
}
export const stagger = (step = 0.07, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
})

/** Route change: content steps out quickly; an ink panel uncovers the new page. */
export const pageExit = { opacity: 0, transition: { duration: 0.2, ease: EASE } }
export const coverPanel = {
  initial: { scaleY: 1 },
  animate: { scaleY: 0, transition: { duration: 0.7, ease: EASE_INOUT, delay: 0.05 } },
}
