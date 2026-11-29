/**
 * Builds a Google Maps directions URL using the venue as the destination.
 * Only the venue's text address is used. No coordinates are assumed.
 */
export function buildDirectionsUrl(destination: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`
}
