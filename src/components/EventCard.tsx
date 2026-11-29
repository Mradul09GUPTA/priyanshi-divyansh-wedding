
import { motion } from 'framer-motion'
import { CalendarDays, Clock, MapPin } from 'lucide-react'
import type { WeddingEvent } from '../types'
import { weddingConfig } from '../data/weddingConfig'


const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

function formatDate(iso: string) {
  return dateFormatter.format(new Date(`${iso}T00:00:00Z`))
}

export default function EventCard({
  event,
  index,
}: {
  event: WeddingEvent
  index: number
}) {
  const { venue } = weddingConfig

  return (
    <motion.article
      className="gold-frame flex flex-col rounded-2xl bg-ivory p-2 shadow-royal"
      aria-labelledby={`event-${event.id}-title`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.12 }}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-blush">
        <img
          src={event.image}
          alt={event.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          style={{ objectPosition: event.imagePosition ?? 'center' }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-maroon-deep/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        <h3
          id={`event-${event.id}-title`}
          className="absolute bottom-3 left-4 font-serif text-3xl font-medium text-ivory sm:text-4xl"
        >
          {event.name}
        </h3>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
        <ul className="space-y-2 font-sans text-sm text-brown">
          <li className="flex items-start gap-2">
            <CalendarDays
              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
              aria-hidden="true"
            />
            <span>
              <span className="sr-only">Date: </span>
              {formatDate(event.date)}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
              aria-hidden="true"
            />
            <span>
              <span className="sr-only">Time: </span>
              {event.timeLabel}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
              aria-hidden="true"
            />
            <span>
              <span className="sr-only">Venue: </span>
              {venue.name}
            </span>
          </li>
        </ul>

        <p className="flex-1 font-serif text-lg leading-snug text-brown">
          {event.description}
        </p>

        
      </div>
    </motion.article>
  )
}
