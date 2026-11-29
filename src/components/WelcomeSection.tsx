import { motion } from 'framer-motion'
import { Flower, GoldDivider, PalaceSkyline } from './Ornaments'

export default function WelcomeSection() {
  return (
    <section
      id="welcome"
      aria-labelledby="welcome-title"
      className="relative overflow-hidden bg-maroon text-ivory"
      style={{ background: 'linear-gradient(180deg, #713B35 0%, #5e302b 100%)' }}
    >
      <PalaceSkyline className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full text-maroon-deep opacity-70 sm:h-64" />
      <PalaceSkyline className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full translate-y-1 text-gold opacity-[0.12] sm:h-64" />
      <Flower className="pointer-events-none absolute -left-10 top-10 h-40 w-40 opacity-25" />
      <Flower className="pointer-events-none absolute -right-12 top-1/3 h-44 w-44 opacity-20" />

      <motion.div
        className="section-pad relative mx-auto flex max-w-2xl flex-col items-center pb-48 text-center sm:pb-64"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9 }}
      >
        <p className="eyebrow">With blessings</p>
        <h2 id="welcome-title" className="mt-3 font-serif text-4xl font-medium text-ivory sm:text-6xl">
          A Royal Celebration
        </h2>
        <GoldDivider className="my-6 h-8 w-56" />
        <p className="font-serif text-xl leading-relaxed text-ivory/95 sm:text-2xl">
          With the blessings of our elders and the love of our families, we invite you to join us as we
          celebrate the beginning of a beautiful journey together.
        </p>
        <p className="mt-6 font-serif text-xl italic leading-relaxed text-gold-soft sm:text-2xl">
          Your presence will make our celebrations even more special.
        </p>
      </motion.div>
    </section>
  )
}
