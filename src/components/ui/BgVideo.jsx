import { useEffect, useRef, useState } from 'react'

/**
 * Full-bleed looping background video for a section (decorative).
 * - Loads only when the section is about to scroll into view, and pauses off screen.
 * - Reduced motion or data saver: shows the still poster instead of playing.
 * - Hidden from assistive tech, muted, no controls.
 * `variant` picks the colour wash in app.css (.bg-video--sky, .bg-video--silk).
 */
export default function BgVideo({ src, poster, variant }) {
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
    <div ref={wrap} className={`bg-video${variant ? ` bg-video--${variant}` : ''}`} aria-hidden="true">
      {still || !load ? (
        <img src={poster} alt="" loading="lazy" decoding="async" />
      ) : (
        <video ref={video} src={src} poster={poster} autoPlay muted loop playsInline preload="auto" disablePictureInPicture />
      )}
      <div className="bg-video__wash" />
    </div>
  )
}
