import { motion } from 'framer-motion'
import { weddingEvents } from '../data/weddingEvents'
import EventCard from './EventCard'
import { GoldDivider } from './Ornaments'

export default function EventSection() {
  return (
    <section id="events" aria-labelledby="events-title" className="section-pad">
      <motion.div
        className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">29 &ndash; 30 December 2026</p>
        <h2 id="events-title" className="mt-3 text-4xl font-medium sm:text-5xl">
          Four Beautiful Celebrations
        </h2>
        <GoldDivider className="mx-auto my-5 h-8 w-52" />
        <p className="font-serif text-xl italic text-brown">
          Timings will be shared soon. Add each celebration to your calendar to save the date.
        </p>
      </motion.div>

      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 xl:gap-8">
        {weddingEvents.map((event, i) => (
          <EventCard key={event.id} event={event} index={i} />
        ))}
      </div>
    </section>
  )
}
