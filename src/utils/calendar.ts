
import { weddingConfig } from '../data/weddingConfig'
import type { WeddingEvent } from '../types'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Calendar events use India Standard Time (Asia/Kolkata).
 *
 * Default duration: 2 hours.
 * Change this when the family confirms actual event end times.
 */

function getEventTimes(event: WeddingEvent) {
  const [year, month, day] = event.date.split('-').map(Number)
  const [startHour, startMinute] = event.startTime.split(':').map(Number)

  const start = new Date(
    Date.UTC(year, month - 1, day, startHour, startMinute),
  )

  // Use supplied endTime, or a temporary 2-hour duration.
  let end: Date

  if (event.endTime) {
    const [endHour, endMinute] = event.endTime.split(':').map(Number)
    end = new Date(
      Date.UTC(year, month - 1, day, endHour, endMinute),
    )

    // Handle events ending after midnight.
    if (end <= start) {
      end.setUTCDate(end.getUTCDate() + 1)
    }
  } else {
    end = new Date(start.getTime() + 2 * 60 * 60 * 1000)
  }

  // Convert India local time to UTC for Google Calendar.
  const toUtc = (date: Date) =>
    new Date(date.getTime() - 5.5 * 60 * 60 * 1000)

  const formatUtc = (date: Date) => {
    const utc = toUtc(date)
    return (
      `${utc.getUTCFullYear()}${pad(utc.getUTCMonth() + 1)}` +
      `${pad(utc.getUTCDate())}T${pad(utc.getUTCHours())}` +
      `${pad(utc.getUTCMinutes())}00Z`
    )
  }

  const formatLocal = (date: Date) =>
    `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:00+05:30`

  const formatIcsLocal = (date: Date) =>
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}00`

  return {
    googleStart: formatUtc(start),
    googleEnd: formatUtc(end),
    outlookStart: formatLocal(start),
    outlookEnd: formatLocal(end),
    icsStart: formatIcsLocal(start),
    icsEnd: formatIcsLocal(end),
  }
}

export function eventTitle(event: WeddingEvent): string {
  return `${event.name} | ${weddingConfig.coupleNames} Wedding`
}

export function eventLocation(): string {
  return `${weddingConfig.venue.name}, ${weddingConfig.venue.address}`
}

export function eventDescription(event: WeddingEvent): string {
  return [
    `${event.name} - wedding celebration of ${weddingConfig.coupleNames}.`,
    '',
    event.description,
    '',
    `Venue: ${weddingConfig.venue.name}`,
    `Address: ${weddingConfig.venue.address}`,
    '',
    `Timing: ${event.timeLabel}.`,
    'Time zone: India Standard Time (IST).',
    '',
    `Directions: ${weddingConfig.venue.directionsUrl}`,
  ].join('\n')
}

export function buildGoogleCalendarUrl(event: WeddingEvent): string {
  const times = getEventTimes(event)

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: eventTitle(event),
    dates: `${times.googleStart}/${times.googleEnd}`,
    details: eventDescription(event),
    location: eventLocation(),
    ctz: 'Asia/Kolkata',
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function buildOutlookCalendarUrl(event: WeddingEvent): string {
  const times = getEventTimes(event)

  const params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: eventTitle(event),
    startdt: times.outlookStart,
    enddt: times.outlookEnd,
    body: eventDescription(event),
    location: eventLocation(),
  })

  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`
}

/** Escape text values per RFC 5545. */
function icsEscape(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

/** Fold lines longer than 75 octets (RFC 5545 section 3.1). */
function foldLine(line: string): string {
  const encoder = new TextEncoder()
  if (encoder.encode(line).length <= 75) return line

  const parts: string[] = []
  let current = ''
  let currentBytes = 0

  for (const ch of line) {
    const bytes = encoder.encode(ch).length
    const limit = parts.length === 0 ? 75 : 74

    if (currentBytes + bytes > limit) {
      parts.push(current)
      current = ''
      currentBytes = 0
    }

    current += ch
    currentBytes += bytes
  }

  parts.push(current)
  return parts.join('\r\n ')
}

export function buildIcs(event: WeddingEvent, now: Date = new Date()): string {
  const times = getEventTimes(event)

  const stamp =
    `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}` +
    `T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Priyanshi and Divyansh Wedding//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${event.id}-${event.date}@priyanshi-divyansh-wedding`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Asia/Kolkata:${times.icsStart}`,
    `DTEND;TZID=Asia/Kolkata:${times.icsEnd}`,
    `SUMMARY:${icsEscape(eventTitle(event))}`,
    `DESCRIPTION:${icsEscape(eventDescription(event))}`,
    `LOCATION:${icsEscape(eventLocation())}`,
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  return lines.map(foldLine).join('\r\n') + '\r\n'
}

/** Generates and downloads an individual .ics file for one event. */
export function downloadIcs(event: WeddingEvent): void {
  const blob = new Blob([buildIcs(event)], {
    type: 'text/calendar;charset=utf-8',
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `${event.id}-priyanshi-divyansh-wedding.ics`

  document.body.appendChild(link)
  link.click()
  link.remove()

  window.setTimeout(() => URL.revokeObjectURL(url), 1500)
}
