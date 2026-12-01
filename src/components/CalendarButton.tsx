import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarPlus, ChevronDown, Download, ExternalLink } from 'lucide-react'
import type { WeddingEvent } from '../types'
import { buildGoogleCalendarUrl, buildOutlookCalendarUrl, downloadIcs } from '../utils/calendar'

const optionClass =
  'flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left font-sans text-sm text-brown transition-colors hover:bg-gold/15'

export default function CalendarButton({ event }: { event: WeddingEvent }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const rootRef = useRef<HTMLDivElement>(null)

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="w-full">
      <button
        type="button"
        className="btn-primary w-full"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
        Add to Calendar
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="group"
            aria-label={`Add ${event.name} to your calendar`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-2 rounded-xl border border-gold/60 bg-ivory p-1.5">
              <a
                className={optionClass}
                href={buildGoogleCalendarUrl(event)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Google Calendar
                <ExternalLink className="h-4 w-4 text-gold" aria-hidden="true" />
              </a>
              <button
                type="button"
                className={optionClass}
                onClick={() => {
                  downloadIcs(event)
                  setOpen(false)
                }}
              >
                Apple Calendar (.ics file)
                <Download className="h-4 w-4 text-gold" aria-hidden="true" />
              </button>
              <a
                className={optionClass}
                href={buildOutlookCalendarUrl(event)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Outlook
                <ExternalLink className="h-4 w-4 text-gold" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
