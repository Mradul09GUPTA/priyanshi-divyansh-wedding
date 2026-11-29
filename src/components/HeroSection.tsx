import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { CornerFloral, GoldDivider, Mandala } from './Ornaments'
import { weddingConfig } from '../data/weddingConfig'

const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export default function HeroSection({ revealed }: { revealed: boolean }) {
  /** Staggered entrance that starts once the envelope has opened. */
  const r = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-24 text-center"
    >
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[38%] h-[150vmin] w-[150vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.14]"
        animate={{ rotate: 360 }}
        transition={{ duration: 160, ease: 'linear', repeat: Infinity }}
        aria-hidden="true"
      >
        <Mandala className="h-full w-full" />
      </motion.div>
      <CornerFloral className="pointer-events-none absolute left-0 top-14 h-20 w-20 sm:h-40 sm:w-40" />
      <CornerFloral className="pointer-events-none absolute right-0 top-14 h-20 w-20 -scale-x-100 sm:h-40 sm:w-40" />

      <motion.p {...r(0.1)} lang="hi" className="relative font-deva text-xl text-maroon sm:text-2xl">
        ॥ श्री गणेशाय नमः ॥
      </motion.p>

      <motion.p {...r(0.3)} className="eyebrow relative mt-5">
        Together with our families
      </motion.p>

      

      <h1 id="hero-title" className="relative mt-6 font-serif text-[2.6rem] font-medium leading-tight tracking-[0.12em] text-maroon sm:mt-8 sm:text-7xl sm:tracking-[0.14em]">
        <motion.span {...r(0.7)} className="block">
          PRIYANSHI
        </motion.span>
        <motion.span {...r(0.85)} className="my-1 block font-script text-4xl normal-case tracking-normal text-gold sm:text-5xl">
          &amp;
        </motion.span>
        <motion.span {...r(1)} className="block">
          DIVYANSH
        </motion.span>
      </h1>

      <motion.div {...r(1.2)} className="relative mt-6 flex flex-col items-center">
        <GoldDivider className="h-8 w-56" />
        <p className="mt-3 font-serif text-xl italic text-brown sm:text-2xl">Two Souls, One Beautiful Journey</p>
        <p className="mt-5 font-serif text-2xl font-semibold tracking-[0.2em] text-maroon sm:text-3xl">
          {weddingConfig.dateRangeLabel}
        </p>
        <p className="mt-5 font-script text-3xl text-gold sm:text-4xl">You&rsquo;re Cordially Invited!</p>
      </motion.div>

      <motion.a
        {...r(1.5)}
        href="#welcome"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-maroon"
        aria-label="Scroll down to the welcome message"
      >
        <span className="eyebrow">Scroll</span>
        <ChevronDown className="scroll-hint h-6 w-6 text-gold" aria-hidden="true" />
      </motion.a>
    </section>
  )
}
