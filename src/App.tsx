
import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'

import PageLoader from './components/PageLoader'
import EnvelopeOpening from './components/EnvelopeOpening'
import Petals from './components/Petals'
import Navbar from './components/Navbar'
import MusicPlayer from './components/MusicPlayer'
import HeroSection from './components/HeroSection'
import WelcomeSection from './components/WelcomeSection'
import FamilySection from './components/FamilySection'
import Countdown from './components/Countdown'
import EventSection from './components/EventSection'
import VenueSection from './components/VenueSection'
import PhotoGallery from './components/PhotoGallery'
import Footer from './components/Footer'

import { useBackgroundMusic } from './hooks/useBackgroundMusic'
import { weddingConfig } from './data/weddingConfig'

type Stage = 'loading' | 'envelope' | 'open'

export default function App() {
  const [stage, setStage] = useState<Stage>('loading')

  // Music remains mounted throughout the invitation.
  const { playing, toggle, start, unavailable } =
    useBackgroundMusic(weddingConfig.musicSrc)

  useEffect(() => {
    const minimum = new Promise((r) => window.setTimeout(r, 1900))

    const fonts = Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((r) => window.setTimeout(r, 3500)),
    ])

    let cancelled = false

    void Promise.all([minimum, fonts]).then(
      () => !cancelled && setStage('envelope'),
    )

    return () => {
      cancelled = true
    }
  }, [])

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

  const handleStartMusic = useCallback(() => {
    void start()
  }, [start])

  const isOpen = stage === 'open'

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {stage === 'loading' && <PageLoader key="loader" />}
      </AnimatePresence>

      <AnimatePresence>
        {stage === 'envelope' && (
          <EnvelopeOpening
            key="envelope"
            onOpened={handleOpened}
            onStartMusic={handleStartMusic}
          />
        )}
      </AnimatePresence>

      {isOpen && (
        <>
          <Petals />
          <Navbar />
          <MusicPlayer
            playing={playing}
            toggle={toggle}
            unavailable={unavailable}
          />
        </>
      )}

      <main aria-hidden={!isOpen}>
        <HeroSection revealed={isOpen} />
        <WelcomeSection />
        <FamilySection />
        <Countdown />
        <EventSection />
        <VenueSection />
        <PhotoGallery />
      </main>

      <Footer />
    </MotionConfig>
  )
}
