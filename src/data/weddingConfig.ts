import type { Venue } from '../types'
import { buildDirectionsUrl } from '../utils/maps'

const venueName = 'Resham Tara Banquets & Resort'
const venueAddress =
  'Near Sun Valley, Behind New Collectorate Road, City Center, Gwalior, Madhya Pradesh 474006, India'

export const weddingConfig = {
  bride: 'Priyanshi',
  groom: 'Divyansh',
  coupleNames: 'Priyanshi & Divyansh',
  dateRangeLabel: '29 – 30 December 2026',
  dateRangeShort: '29–30 December 2026',

  /**
   * Countdown target: start of 29 December 2026 in India Standard Time (UTC+05:30).
   * A fixed offset is used so every guest sees the same countdown,
   * wherever their device is set.
   */
  countdownTarget: '2026-12-29T00:00:00+05:30',
  timeZone: 'Asia/Kolkata',

  venue: {
    name: venueName,
    address: venueAddress,
    directionsUrl: buildDirectionsUrl(`${venueName}, ${venueAddress}`),
  } satisfies Venue,

  /**
   * Public URL included in the WhatsApp message.
   * Leave empty to use the address the page is opened from.
   * Set this to the final website address once it is deployed.
   */
  siteUrl: '',

  /**
   * Optional background music file (put it in /public/audio and reference it here,
   * e.g. './audio/wedding.mp3'). Leave empty to use the built-in soft instrumental
   * that is generated in the browser. Playback always waits for the visitor to press play.
   */
  musicSrc: `${import.meta.env.BASE_URL}audio/Aaj Sajeya.mp3`,

  whatsappMessage: `You're invited!

Join us to celebrate the wedding of Priyanshi & Divyansh on 29–30 December 2026.

Four beautiful celebrations:
Carnival | Sangeet | Phere | Reception

Venue: Resham Tara Banquets & Resort, Gwalior.

We can't wait to celebrate with you!`,
} as const
