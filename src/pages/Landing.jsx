import TopBar from '../components/TopBar'
import Hero from '../components/Hero'
import PainSection from '../components/PainSection'
import Testimonials from '../components/Testimonials'
import Gallery from '../components/Gallery'
import Benefits from '../components/Benefits'
import WhatYouGet from '../components/WhatYouGet'
import Bonus from '../components/Bonus'
import Pricing from '../components/Pricing'
import FAQ from '../components/FAQ'
import Guarantee from '../components/Guarantee'
import Footer from '../components/Footer'
import ExitIntent from '../components/ExitIntent'

export default function Landing() {
  return (
    <>
      <ExitIntent />
      <TopBar />
      <Hero />
      <PainSection />
      <Testimonials />
      <Gallery />
      <Benefits />
      <WhatYouGet />
      <Bonus />
      <Pricing />
      <FAQ />
      <Guarantee />
      <Footer />
    </>
  )
}
