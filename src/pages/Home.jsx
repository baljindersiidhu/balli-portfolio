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

export default function Home() {
  return (
    <>
      <Seo title={site.seo.title} description={site.seo.description} path="/" />
      <Hero />
      <Trust />
      <Work />
      <MockupOffer />
      <Services />
      <About />
      <Process />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  )
}
