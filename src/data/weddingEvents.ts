
import type { GalleryPhoto, WeddingEvent } from '../types'

const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

/**
 * Single source of truth for the four celebrations.
 * All events are at the same venue (see weddingConfig.venue).
 */
export const weddingEvents: WeddingEvent[] = [
  {
    id: 'carnival',
    name: 'Carnival',
    date: '2026-12-29',
    startTime: '10:00',
    description:
      'Let the celebrations begin! A day filled with colours, games, fun and unforgettable memories.',
    timeLabel: '10:00 AM',
    image: img('event-carnival.webp'),
    imageAlt:
      'Romantic garden carnival with a glowing Ferris wheel, festive stalls, flowers and warm fairy lights',
    imagePosition: 'center',
  },
  {
    id: 'sangeet',
    name: 'Sagai + Sangeet',
    date: '2026-12-29',
    startTime: '18:00',
    description:
      "Music, dance and celebration. Let's dance our hearts out and celebrate together.",
    timeLabel: '6:00 PM',
    image: img('event-sangeet.webp'),
    imageAlt:
      'Elegant outdoor Sangeet stage with mauve drapes, floral arches, lanterns and musical instruments',
    imagePosition: 'center',
  },
  {
    id: 'phere',
    name: 'Phere',
    date: '2026-12-30',
    startTime: '13:00',
    description:
      'Seven sacred vows, endless promises and the beginning of a lifetime together.',
    timeLabel: '1:00 PM',
    image: img('event-phere.webp'),
    imageAlt:
      'Ivory floral wedding mandap with sacred fire, flower garlands and golden lights',
    imagePosition: 'center',
  },
  {
    id: 'reception',
    name: 'Reception',
    date: '2026-12-30',
    startTime: '19:00',
    description:
      'An evening of elegance, happiness, delicious food and beautiful memories.',
    timeLabel: '7:00 PM onwards',
    image: img('event-reception.webp'),
    imageAlt:
      'Romantic reception venue with floral arch, chandeliers, candlelight and elegant banquet tables',
    imagePosition: 'center',
  },
]

/**
 * Gallery photos. To use real photos later, drop files into /public/images
 * and edit `src` / `thumb` below. Entries marked `isPlaceholder` show a
 * "Replace this placeholder" illustration until then.
 */
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'couple-hug',
    category: 'Couple',
    src: img('couple-hug.webp'),
    thumb: img('couple-hug-thumb.webp'),
    alt: 'Priyanshi and Divyansh hugging and smiling, lit from behind',
    aspect: '9 / 16',
  },
  {
    id: 'prewedding-lehenga',
    category: 'Pre-Wedding',
    src: img('prewedding-lehenga.webp'),
    thumb: img('prewedding-lehenga-thumb.webp'),
    alt: 'Priyanshi in a blush lehenga laughing as Divyansh sings behind her',
    aspect: '2 / 3',
  },
  {
    id: 'couple-trooh',
    category: 'Couple',
    src: img('couple-trooh.webp'),
    thumb: img('couple-trooh-thumb.webp'),
    alt: 'Priyanshi and Divyansh standing together in front of a sculpted wall',
    aspect: '3 / 4',
  },
  {
    id: 'couple-bw',
    category: 'Pre-Wedding',
    src: img('couple-bw.webp'),
    thumb: img('couple-bw-thumb.webp'),
    alt: 'Black and white portrait of the couple in festive outfits',
    aspect: '2 / 3',
  },
  {
    id: 'couple-mall',
    category: 'Couple',
    src: img('couple-mall.webp'),
    thumb: img('couple-mall-thumb.webp'),
    alt: 'Priyanshi and Divyansh posing in front of a large silver sculpture',
    aspect: '3 / 4',
  },
  {
    id: 'couple-cafe',
    category: 'Couple',
    src: img('couple-cafe.webp'),
    thumb: img('couple-cafe-thumb.webp'),
    alt: 'Priyanshi and Divyansh laughing together over a phone at a cafe table',
    aspect: '3 / 4',
  },
]
