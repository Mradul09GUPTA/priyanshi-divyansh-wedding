import { motion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { GoldDivider } from './Ornaments'

/**
 * Decorative map illustration. It is NOT a real map: no coordinates are used
 * and the marker does not claim to show the verified position of the venue.
 */
function MapIllustration() {
  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label="Illustration of a map with a venue marker. Not to scale."
        className="w-full rounded-2xl border border-gold/70 bg-[#f1e6d3] shadow-royal"
      >
        <rect width="400" height="300" fill="#F1E6D3" />
        {/* parks / blocks */}
        <rect x="24" y="24" width="90" height="70" rx="8" fill="#e5dcc0" />
        <rect x="300" y="190" width="80" height="80" rx="8" fill="#dfe3c8" />
        <rect x="40" y="200" width="70" height="60" rx="8" fill="#EAD7D2" opacity="0.8" />
        <rect x="250" y="30" width="110" height="60" rx="8" fill="#EAD7D2" opacity="0.6" />
        {/* roads */}
        <g stroke="#fffaf0" strokeLinecap="round" fill="none">
          <path d="M0 140 H400" strokeWidth="16" />
          <path d="M180 0 V300" strokeWidth="14" />
          <path d="M0 250 C120 230 240 270 400 220" strokeWidth="10" />
          <path d="M280 0 C270 80 300 160 340 300" strokeWidth="9" />
          <path d="M0 70 C60 60 120 90 180 70" strokeWidth="7" />
        </g>
        <g stroke="#C7A66A" strokeWidth="1" strokeDasharray="6 8" fill="none" opacity="0.7">
          <path d="M0 140 H400" />
          <path d="M180 0 V300" />
        </g>
        {/* marker */}
        <g transform="translate(180 140)">
          <circle r="26" fill="#713B35" opacity="0.14" />
          <path
            d="M0 -34 C-15 -34 -24 -23 -24 -11 C-24 8 0 26 0 26 C0 26 24 8 24 -11 C24 -23 15 -34 0 -34 Z"
            fill="#713B35"
            stroke="#C7A66A"
            strokeWidth="2"
          />
          <circle cy="-12" r="8" fill="#F8F1E6" />
        </g>
        {/* compass */}
        <g transform="translate(360 40)" fill="#713B35">
          <path d="M0 -18 L6 0 L0 -5 L-6 0 Z" />
          <text y="16" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12">
            N
          </text>
        </g>
        <text x="200" y="290" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fontStyle="italic" fill="#49362D" opacity="0.8">
          Gwalior, Madhya Pradesh
        </text>
      </svg>
      <figcaption className="mt-2 text-center font-sans text-xs text-brown/70">
        Illustration only, not to scale. Tap Get Directions for live navigation in Google Maps.
      </figcaption>
    </figure>
  )
}

export default function VenueSection() {
  const { venue } = weddingConfig

  return (
    <section id="venue" aria-labelledby="venue-title" className="section-pad bg-blush/50">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow">Where we celebrate</p>
          <h2 id="venue-title" className="mt-3 text-4xl font-medium sm:text-5xl">
            The Venue
          </h2>
          <GoldDivider className="mx-auto my-5 h-8 w-52 md:mx-0 md:-ml-2" />

          <h3 className="font-serif text-2xl font-semibold text-maroon sm:text-3xl">{venue.name}</h3>
          <address className="mt-3 flex items-start justify-center gap-2 font-sans text-base not-italic leading-relaxed text-brown md:justify-start">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <span className="text-left">{venue.address}</span>
          </address>
          <p className="mt-4 font-serif text-lg italic text-brown/90">All four celebrations take place at this venue.</p>

          <a
            className="btn-primary mt-6"
            href={venue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get directions to ${venue.name} (opens Google Maps)`}
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Get Directions
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <MapIllustration />
        </motion.div>
      </div>
    </section>
  )
}
