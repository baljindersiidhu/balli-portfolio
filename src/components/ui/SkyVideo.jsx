import { useEffect, useRef, useState } from 'react'

const SRC = '/media/clouds.mp4'
const POSTER = '/media/clouds-poster.webp'

/**
 * Full-bleed looping background video (skyscrapers rising through clouds).
 * - Loads only when the section is about to scroll into view, and pauses off screen.
 * - Reduced motion or data saver: shows the still poster instead of playing.
 * - Decorative only: hidden from assistive tech, muted, no controls.
 */
export default function SkyVideo() {
  const wrap = useRef(null)
  const video = useRef(null)
  const [load, setLoad] = useState(false)
  const [still] = useState(
    () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true,
  )

  useEffect(() => {
    if (still || !wrap.current) return
    const io = new IntersectionObserver(
      (entries) => {
        // several changes can arrive in one batch: the last one is the current state
        if (entries[entries.length - 1].isIntersecting) {
          setLoad(true)
          video.current?.play().catch(() => {})
        } else {
          video.current?.pause()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [still])

  return (
    <div ref={wrap} className="sky-video" aria-hidden="true">
      {still || !load ? (
        <img src={POSTER} alt="" loading="lazy" decoding="async" />
      ) : (
        <video ref={video} src={SRC} poster={POSTER} autoPlay muted loop playsInline preload="auto" disablePictureInPicture />
      )}
      <div className="sky-video__wash" />
    </div>
  )
}
