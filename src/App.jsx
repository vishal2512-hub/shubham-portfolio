import { useRef } from 'react'
import { useDeviceProfile } from './hooks/useDeviceProfile'
import { useReveal } from './hooks/useReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import OwnerStrip from './components/OwnerStrip'
import Marquee from './components/Marquee'
import Showcase from './components/Showcase'
import Gallery from './components/Gallery'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const profile = useDeviceProfile()
  const mainRef = useRef(null)
  useReveal(mainRef, profile.reducedMotion) // GSAP scroll reveal for every [data-reveal] element

  return (
    <>
      <Navbar />
      <main ref={mainRef}>
        <Hero profile={profile} />
        <OwnerStrip />
        <Marquee />
        <Showcase profile={profile} />
        <Gallery profile={profile} />
        <About profile={profile} />
        <Services profile={profile} />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
