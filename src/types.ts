
export interface Venue {
  name: string
  address: string
  /** Google Maps directions URL with the venue as destination. */
  directionsUrl: string
}

export interface WeddingEvent {
  id: string
  name: string
  /** Calendar date, ISO format (YYYY-MM-DD). */
  date: string
  description: string
  /** Display label shown on the event card. */
  timeLabel: string
  /** Event start time in 24-hour format (HH:mm), local India time. */
  startTime: string
  /** Event end time in 24-hour format (HH:mm), local India time. */
  endTime?: string
  image: string
  imageAlt: string
  /** CSS object-position, used to keep faces in frame when cropping. */
  imagePosition?: string
}

export type GalleryCategory = 'Couple' | 'Pre-Wedding' | 'Engagement' | 'Family'

export interface GalleryPhoto {
  id: string
  category: GalleryCategory
  src: string
  thumb: string
  alt: string
  /** CSS aspect ratio, e.g. "3 / 4". Keeps the grid from jumping while images load. */
  aspect: string
  isPlaceholder?: boolean
}
