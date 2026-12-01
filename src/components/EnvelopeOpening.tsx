
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CornerFloral, Flower, Mandala } from './Ornaments'
import { weddingConfig } from '../data/weddingConfig'

interface Props {
  onOpened: () => void
  onStartMusic: () => void
}

/** Burst of flowers released when the envelope opens. */
const BURST = Array.from({ length: 10 }, (_, i) => {
  const angle = (i / 10) * Math.PI * 2 - Math.PI / 2
  const dist = 120 + (i % 3) * 50

  return {
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist * 0.8 - 40,
    size: 26 + (i % 4) * 8,
    rot: i * 40 - 120,
  }
})

export default function EnvelopeOpening({
  onOpened,
  onStartMusic,
}: Props) {
  const [opened, setOpened] = useState(false)
  const reduce = useReducedMotion()
  const timer = useRef<number>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(timer.current)
  }, [])

  const open = () => {
    if (opened) return

    setOpened(true)

    // Start background music immediately when the envelope is clicked.
    onStartMusic()

    // Let the opening animation play, then show the invitation.
    timer.current = window.setTimeout(
      onOpened,
      reduce ? 900 : 3000,
    )
  }

  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-hidden bg-maroon-deep px-4"
      style={{
        background:
          'radial-gradient(ellipse at center, #7d433c 0%, #522822 75%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
    >
      {/* Decorative backdrop */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[140vmin] w-[140vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{
          duration: 120,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        <Mandala className="h-full w-full" />
      </motion.div>

      <CornerFloral className="pointer-events-none absolute left-0 top-0 h-28 w-28 opacity-70 sm:h-44 sm:w-44" />

      <CornerFloral className="pointer-events-none absolute right-0 top-0 h-28 w-28 -scale-x-100 opacity-70 sm:h-44 sm:w-44" />

      <CornerFloral className="pointer-events-none absolute bottom-0 left-0 h-28 w-28 -scale-y-100 opacity-70 sm:h-44 sm:w-44" />

      <CornerFloral className="pointer-events-none absolute bottom-0 right-0 h-28 w-28 -scale-100 opacity-70 sm:h-44 sm:w-44" />

      <motion.p
        className="relative z-10 mb-14 text-center font-deva text-xl tracking-wide text-gold-soft sm:text-2xl"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        lang="hi"
      >
        ॥ श्री गणेशाय नमः ॥
      </motion.p>

      {/* The envelope */}
      <div className="relative z-10 [perspective:1400px]">
        <button
          type="button"
          onClick={open}
          disabled={opened}
          aria-label="Open the wedding invitation"
          className="relative block aspect-[3/2] w-[min(86vw,24rem)] cursor-pointer rounded-md focus-visible:outline-gold disabled:cursor-default"
        >
          {/* Back of the envelope */}
          <div className="absolute inset-0 rounded-md bg-[#5b2d27] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]" />

          {/* The letter */}
          <motion.div
            className="absolute inset-x-[5%] bottom-[2%] top-[6%]"
            style={{ zIndex: 3 }}
            animate={opened ? { y: '-58%' } : { y: 0 }}
            transition={{
              delay: reduce ? 0 : 0.7,
              duration: reduce ? 0.2 : 1,
              ease,
            }}
          >
            <div className="flex h-full flex-col items-center justify-start gap-1 rounded-sm border border-gold bg-ivory px-3 pt-4 text-center shadow-lg">
              <p className="font-sans text-[0.55rem] uppercase tracking-[0.3em] text-gold">
                Together with our families
              </p>

              <p className="font-serif text-[1.65rem] leading-none tracking-[0.12em] text-maroon">
                PRIYANSHI
              </p>

              <p className="font-script text-2xl leading-none text-gold">
                &amp;
              </p>

              <p className="font-serif text-[1.65rem] leading-none tracking-[0.12em] text-maroon">
                DIVYANSH
              </p>
            </div>
          </motion.div>

          {/* Front pocket */}
          <div
            className="absolute inset-0 rounded-b-md bg-maroon"
            style={{
              zIndex: 4,
              clipPath:
                'polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)',
            }}
          >
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 300 200"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 200 L150 108 L300 200 M0 0 L150 108 L300 0"
                stroke="#C7A66A"
                strokeOpacity="0.45"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>

          {/* Top flap */}
          <motion.div
            className="absolute left-0 top-0 h-[54%] w-full"
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
            initial={{ rotateX: 0, zIndex: 5 }}
            animate={
              opened
                ? { rotateX: 180, zIndex: 1 }
                : { rotateX: 0, zIndex: 5 }
            }
            transition={{
              rotateX: {
                duration: reduce ? 0.2 : 0.9,
                ease,
              },
              zIndex: {
                delay: reduce ? 0 : 0.4,
                duration: 0,
              },
            }}
          >
            <div
              className="absolute inset-0 bg-[#7d443d]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                backfaceVisibility: 'hidden',
              }}
            />

            <div
              className="absolute inset-0 bg-blush"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                backfaceVisibility: 'hidden',
                transform: 'rotateX(180deg)',
              }}
            />
          </motion.div>

          {/* Wax seal */}
          <motion.div
            className="absolute left-1/2 top-[54%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold shadow-lg ring-2 ring-gold-soft sm:h-16 sm:w-16"
            style={{ zIndex: 6 }}
            animate={
              opened
                ? { opacity: 0, scale: 0.4 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.4 }}
          >
            <span className="font-script text-2xl leading-none text-maroon-deep sm:text-3xl">
              P&amp;D
            </span>
          </motion.div>
        </button>

        {/* Flower burst when opened */}
        {opened && !reduce && (
          <div
            className="pointer-events-none absolute left-1/2 top-1/2"
            aria-hidden="true"
          >
            {BURST.map((b, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  width: b.size,
                  height: b.size,
                  marginLeft: -b.size / 2,
                  marginTop: -b.size / 2,
                }}
                initial={{
                  x: 0,
                  y: 0,
                  scale: 0,
                  opacity: 0,
                  rotate: 0,
                }}
                animate={{
                  x: b.x,
                  y: b.y,
                  scale: 1,
                  opacity: [0, 1, 1, 0],
                  rotate: b.rot,
                }}
                transition={{
                  delay: 0.9 + i * 0.04,
                  duration: 1.8,
                  ease: 'easeOut',
                }}
              >
                <Flower className="h-full w-full" />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <motion.p
        className="relative z-10 mt-14 text-center font-sans text-xs uppercase tracking-[0.35em] text-gold-soft"
        initial={{ opacity: 0 }}
        animate={
          opened
            ? { opacity: 0 }
            : { opacity: [0.4, 1, 0.4] }
        }
        transition={
          opened
            ? { duration: 0.3 }
            : { duration: 2.4, repeat: Infinity, delay: 1 }
        }
      >
        Tap the envelope to open
      </motion.p>

      <p className="sr-only">
        {weddingConfig.coupleNames} wedding invitation. Activate the envelope
        button to open it.
      </p>
    </motion.div>
  )
}
