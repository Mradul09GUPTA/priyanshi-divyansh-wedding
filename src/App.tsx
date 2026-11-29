import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import PageLoader from './components/PageLoader'
import EnvelopeOpening from './components/EnvelopeOpening'
import Petals from './components/Petals'
import Navbar from './components/Navbar'
import MusicPlayer from './components/MusicPlayer'
import HeroSection from './components/HeroSection'
import WelcomeSection from './components/WelcomeSection'
import Countdown from './components/Countdown'
import EventSection from './components/EventSection'
import VenueSection from './components/VenueSection'
import PhotoGallery from './components/PhotoGallery'
import WhatsAppShare from './components/WhatsAppShare'
import Footer from './components/Footer'

type Stage = 'loading' | 'envelope' | 'open'

export default function App() {
  const [stage, setStage] = useState<Stage>('loading')

  // Short branded loader (waits for web fonts, capped so it never hangs).
  useEffect(() => {
    const minimum = new Promise((r) => window.setTimeout(r, 1900))
    const fonts = Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((r) => window.setTimeout(r, 3500)),
    ])
    let cancelled = false
    void Promise.all([minimum, fonts]).then(() => !cancelled && setStage('envelope'))
    return () => {
      cancelled = true
    }
  }, [])

  // Keep the page still while the loader and envelope are showing.
  useEffect(() => {
    document.body.style.overflow = stage === 'open' ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [stage])

  const handleOpened = useCallback(() => {
    window.scrollTo(0, 0)
    setStage('open')
  }, [])

  const isOpen = stage === 'open'

  return (
    // reducedMotion="user" turns off transform animations for visitors who prefer less motion.
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{stage === 'loading' && <PageLoader key="loader" />}</AnimatePresence>
      <AnimatePresence>
        {stage === 'envelope' && <EnvelopeOpening key="envelope" onOpened={handleOpened} />}
      </AnimatePresence>

      {isOpen && (
        <>
          <Petals />
          <Navbar />
          <MusicPlayer />
        </>
      )}

      <main aria-hidden={!isOpen}>
        <HeroSection revealed={isOpen} />
        <WelcomeSection />
        <Countdown />
        <EventSection />
        <VenueSection />
        <PhotoGallery />
        <WhatsAppShare />
      </main>
      <Footer />
    </MotionConfig>
  )
}
