import { motion } from 'framer-motion'
import { useCountdown } from '../hooks/useCountdown'
import { weddingConfig } from '../data/weddingConfig'
import { GoldDivider } from './Ornaments'

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="gold-frame flex flex-col items-center rounded-xl bg-ivory/80 px-2 py-4 shadow-royal sm:px-6 sm:py-6">
      <span className="font-serif text-4xl font-semibold tabular-nums text-maroon sm:text-6xl" aria-hidden="true">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1 font-sans text-[0.65rem] uppercase tracking-[0.25em] text-brown sm:text-xs">{label}</span>
    </div>
  )
}

export default function Countdown() {
  const { days, hours, minutes, seconds, isOver } = useCountdown(weddingConfig.countdownTarget)

  return (
    <section id="countdown" aria-labelledby="countdown-title" className="section-pad bg-blush/60">
      <motion.div
        className="mx-auto max-w-3xl text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">Counting the moments</p>
        <h2 id="countdown-title" className="mt-3 text-4xl font-medium sm:text-5xl">
          {isOver ? 'The Celebrations Have Begun' : 'Until We Celebrate'}
        </h2>
        <GoldDivider className="mx-auto my-5 h-8 w-52" />

        {isOver ? (
          <p className="font-serif text-2xl italic text-brown">Thank you for being part of our journey.</p>
        ) : (
          <>
            <div
              role="timer"
              aria-live="off"
              aria-label={`${days} days, ${hours} hours, ${minutes} minutes and ${seconds} seconds until the celebrations begin`}
              className="grid grid-cols-4 gap-2 sm:gap-5"
            >
              <Unit value={days} label="Days" />
              <Unit value={hours} label="Hours" />
              <Unit value={minutes} label="Minutes" />
              <Unit value={seconds} label="Seconds" />
            </div>
            <p className="mt-6 font-sans text-sm text-brown/80">
              Counting down to 29 December 2026 (India Standard Time)
            </p>
          </>
        )}
      </motion.div>
    </section>
  )
}
