import Contact from '../components/sections/Contact'
import FAQ from '../components/sections/FAQ'
import Hero from '../components/sections/Hero'
import MockupOffer from '../components/sections/MockupOffer'
import Pricing from '../components/sections/Pricing'
import Process from '../components/sections/Process'
import SelectedWork from '../components/sections/SelectedWork'
import Services from '../components/sections/Services'
import Testimonials from '../components/sections/Testimonials'
import TrustBar from '../components/sections/TrustBar'
import WhyBalli from '../components/sections/WhyBalli'
import Seo from '../components/layout/Seo'
import { site } from '../data/site'

export default function Home() {
  return (
    <>
      <Seo title={site.seo.title} description={site.seo.description} path="/" />
      <Hero />
      <TrustBar />
      <SelectedWork />
      <MockupOffer />
      <Services />
      <WhyBalli />
      <Process />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  )
}
