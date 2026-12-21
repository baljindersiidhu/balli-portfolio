import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useColorMode } from '../../hooks/useDecor'
import DriftWall from '../reactbits/DriftWall'

const tile = (slug, name, title) => ({ image: `/projects/tiles/${slug}-${name}.webp`, title, href: `/work/${slug}` })

/** Real screenshots of real client sites only — each tile opens that project's case study. */
const ITEMS = [
  tile('blossom-landscaping', 'cover', 'Blossom Landscaping — homepage'),
  tile('hi-ampere-electrical', 'cover', 'Hi-Ampere Electrical — homepage'),
  tile('blossom-landscaping', 'before-after', 'Blossom Landscaping — before / after slider'),
  tile('blossom-landscaping', 'services', 'Blossom Landscaping — services'),
  tile('hi-ampere-electrical', 'mobile', 'Hi-Ampere Electrical — mobile'),
  tile('hi-ampere-electrical', 'services', 'Hi-Ampere Electrical — services'),
  tile('blossom-landscaping', 'mobile', 'Blossom Landscaping — mobile'),
  tile('hi-ampere-electrical', 'before-after', 'Hi-Ampere Electrical — before / after slider'),
  tile('hi-ampere-electrical', 'gallery', 'Hi-Ampere Electrical — project gallery'),
]

function useNarrow(query = '(max-width: 760px)') {
  const [narrow, setNarrow] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = (e) => setNarrow(e.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return narrow
}

/**
 * React Bits DriftWall in the hero: a tilted 3D wall of the client sites,
 * columns drifting in opposite directions. Hover lifts a tile into full colour;
 * a click opens the case study in-app (React Router) instead of a new tab.
 * Hidden from assistive tech — the same work is listed, with text, in "Selected work".
 */
export default function HeroWall() {
  const navigate = useNavigate()
  const dark = useColorMode() === 'dark'
  const narrow = useNarrow()

  const onClickCapture = (e) => {
    const a = e.target.closest?.('a[href^="/"]')
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigate(a.getAttribute('href'))
  }

  return (
    <div className="hero-wall" aria-hidden="true" onClickCapture={onClickCapture}>
      <DriftWall
        items={ITEMS}
        columns={narrow ? 4 : 5}
        tileWidth={narrow ? 150 : 220}
        tileHeight={narrow ? 98 : 143}
        gap={narrow ? 12 : 18}
        radius={12}
        tilt={18}
        turn={-16}
        roll={4}
        perspective={1100}
        depth={110}
        speed={narrow ? 22 : 30}
        direction="up"
        variance={0.45}
        parallax={0.7}
        lift={70}
        fade={0.55}
        dim={1}
        overlayColor={dark ? '#12140e' : '#f0f0e0'}
      />
    </div>
  )
}
