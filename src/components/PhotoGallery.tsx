
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { galleryPhotos } from '../data/weddingEvents'
import { GoldDivider } from './Ornaments'

export default function PhotoGallery() {
  const [active, setActive] = useState<number | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => {
    setActive(null)
    triggerRef.current?.focus()
  }, [])

  const step = useCallback(
    (dir: 1 | -1) =>
      setActive((i) =>
        i === null ? i : (i + dir + galleryPhotos.length) % galleryPhotos.length,
      ),
    [],
  )

  // Lightbox: keyboard support, scroll lock, simple focus trap.
  useEffect(() => {
    if (active === null) return

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
      else if (e.key === 'Tab') {
        const nodes = document.querySelectorAll<HTMLElement>(
          '[data-lightbox] button',
        )
        if (!nodes.length) return

        const first = nodes[0]
        const last = nodes[nodes.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [active, close, step])

  const current = active !== null ? galleryPhotos[active] : null

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-pad">
      <motion.div
        className="mx-auto mb-8 max-w-2xl text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">Our moments</p>
        <h2
          id="gallery-title"
          className="mt-3 text-4xl font-medium sm:text-5xl"
        >
          Photo Gallery
        </h2>
        <GoldDivider className="mx-auto mt-5 h-8 w-52" />
      </motion.div>

      <motion.ul
        layout
        className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {galleryPhotos.map((photo, i) => (
            <motion.li
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35 }}
              className="list-none"
            >
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget
                  setActive(i)
                }}
                aria-label={`Open photo: ${photo.alt}`}
                className="group relative block w-full overflow-hidden rounded-xl border border-gold/60 bg-blush shadow-sm"
                style={{ aspectRatio: '3 / 4' }}
              >
                <img
                  src={photo.thumb}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full transition-transform duration-700 group-hover:scale-110 ${
                    photo.isPlaceholder
                      ? 'object-contain p-2'
                      : 'object-cover object-[center_30%]'
                  }`}
                />

                <span
                  className="absolute inset-0 bg-gradient-to-t from-maroon-deep/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  aria-hidden="true"
                />

                <span className="absolute bottom-2 left-3 font-serif text-lg text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {photo.category}
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current && (
          <motion.div
            data-lightbox
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[90] flex items-center justify-center bg-maroon-deep/95 p-3 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <button
              ref={closeRef}
              type="button"
              aria-label="Close photo viewer"
              onClick={(e) => {
                e.stopPropagation()
                close()
              }}
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20 sm:right-6 sm:top-6"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>

            {galleryPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={(e) => {
                    e.stopPropagation()
                    step(-1)
                  }}
                  className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20 sm:left-6"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={(e) => {
                    e.stopPropagation()
                    step(1)
                  }}
                  className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20 sm:right-6"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            )}

            <motion.figure
              key={current.id}
              className="m-0 flex max-h-full max-w-full flex-col items-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) step(1)
                else if (info.offset.x > 70) step(-1)
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={current.src}
                alt={current.alt}
                draggable={false}
                className="max-h-[78dvh] max-w-full rounded-lg border border-gold/70 object-contain shadow-2xl"
              />

              <figcaption className="mt-3 text-center font-serif text-lg text-ivory">
                {current.category}
                <span className="ml-3 font-sans text-xs tracking-widest text-gold-soft">
                  {(active ?? 0) + 1} / {galleryPhotos.length}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
