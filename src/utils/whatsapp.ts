import { weddingConfig } from '../data/weddingConfig'

/** Public address of the invitation, from config or the current page. */
export function getSiteUrl(): string {
  if (weddingConfig.siteUrl) return weddingConfig.siteUrl
  if (typeof window === 'undefined') return ''
  // Drop any hash so guests land at the opening envelope.
  return window.location.href.split('#')[0]
}

/** wa.me link with the invitation message and the website URL pre-filled. */
export function buildWhatsAppUrl(siteUrl: string = getSiteUrl()): string {
  const text = siteUrl ? `${weddingConfig.whatsappMessage}\n\n${siteUrl}` : weddingConfig.whatsappMessage
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}
