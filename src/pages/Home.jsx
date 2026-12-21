import { useCallback, useState } from 'react'
import CinemaHome from '../components/cinema/CinemaHome'
import Seo from '../components/layout/Seo'
import About from '../components/sections/About'
import Contact from '../components/sections/Contact'
import FAQ from '../components/sections/FAQ'
import Hero from '../components/sections/Hero'
import MockupOffer from '../components/sections/MockupOffer'
import Pricing from '../components/sections/Pricing'
import Process from '../components/sections/Process'
import Services from '../components/sections/Services'
import Testimonials from '../components/sections/Testimonials'
import Trust from '../components/sections/Trust'
import Work from '../components/sections/Work'
import { site } from '../data/site'
import { hasWebGL2 } from '../hooks/useDecor'
import { usePrefersReducedMotion } from '../hooks/useReducedMotion'

/** Everything after the film: the practical part of the page. */
const Content = ({ cinematic }) => (
  <>
    <Trust />
    {cinematic ? <Work id="projects" eyebrow="All projects" title="Browse every project." /> : <Work />}
    {!cinematic && <MockupOffer />}
    <Services />
    {!cinematic && <About />}
    <Process />
    <Pricing />
    <Testimonials />
    <FAQ />
    <Contact />
  </>
)

/**
 * Home. With WebGL2 and motion allowed, it is the cinematic film followed by
 * the content sheet; otherwise (reduced motion, no WebGL2, or a load error)
 * the standard page with the regular hero.
 */
export default function Home() {
  const reduce = usePrefersReducedMotion()
  const [failed, setFailed] = useState(false)
  const onFail = useCallback(() => setFailed(true), [])
  const cinematic = !reduce && !failed && hasWebGL2()
  return (
    <>
      <Seo title={site.seo.title} description={site.seo.description} path="/" />
      {cinematic ? (
        <CinemaHome onFail={onFail}>
          <Content cinematic />
        </CinemaHome>
      ) : (
        <>
          <Hero />
          <Content />
        </>
      )}
    </>
  )
}
