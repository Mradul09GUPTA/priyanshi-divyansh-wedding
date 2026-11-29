import { motion } from 'framer-motion'
import { Mandala } from './Ornaments'

export default function PageLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-ivory"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      role="status"
      aria-live="polite"
      aria-label="Loading the invitation"
    >
      <div className="relative h-40 w-40">
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
        >
          <Mandala className="h-full w-full" />
        </motion.div>
        <motion.p
          className="absolute inset-0 flex items-center justify-center font-script text-4xl text-maroon"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          P &amp; D
        </motion.p>
      </div>
      <motion.p
        className="eyebrow mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1] }}
        transition={{ duration: 1.8, delay: 0.4 }}
      >
        Preparing your invitation
      </motion.p>
    </motion.div>
  )
}
