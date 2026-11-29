import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { Flower } from './Ornaments'

export default function WhatsAppShare() {
  return (
    <section id="share" aria-labelledby="share-title" className="section-pad bg-blush/60">
      <motion.div
        className="relative mx-auto flex max-w-xl flex-col items-center text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
      >
        <Flower className="mb-4 h-14 w-14" />
        <h2 id="share-title" className="text-3xl font-medium sm:text-4xl">
          Know Someone Who Should Be There?
        </h2>
        <p className="mt-3 font-serif text-xl italic text-brown">
          Share this invitation with family and friends on WhatsApp.
        </p>
        <a
          className="btn-primary mt-6 px-7"
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share this invitation on WhatsApp (opens WhatsApp)"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Share Invitation
        </a>
      </motion.div>
    </section>
  )
}
