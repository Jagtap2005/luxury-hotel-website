import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import type { GalleryImageItem } from '@/types/gallery'

export interface GalleryLightboxProps {
  items: readonly GalleryImageItem[]
  currentIndex: number | null
  onClose: () => void
  onNavigate: (nextIndex: number) => void
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/cta-twilight.jpg': { width: 1344, height: 756 },
  '/images/events-pavilion.jpg': { width: 1344, height: 756 },
  '/images/hero-resort.jpg': { width: 1344, height: 756 },
  '/images/rooms-hero.jpg': { width: 1344, height: 756 },
  '/images/intro-sanctuary.jpg': { width: 864, height: 1152 },
}

function getLightboxImageDimensions(src: string): { width: number; height: number } {
  return IMAGE_DIMENSIONS[src] ?? { width: 1152, height: 864 }
}

/**
 * Accessible, portaled full-screen glassmorphic lightbox for viewing curated
 * gallery imagery with keyboard navigation, focus trapping, and scroll lock.
 */
export function GalleryLightbox({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const shouldReduceMotion = useReducedMotion()
  const titleId = useId()
  const descriptionId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const restoreFocusRafRef = useRef<number | null>(null)
  const wasOpenRef = useRef(false)
  const onCloseRef = useRef(onClose)
  const onNavigateRef = useRef(onNavigate)
  const currentIndexRef = useRef<number | null>(currentIndex)
  const itemsLengthRef = useRef(items.length)
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)

  const currentItem =
    currentIndex !== null && currentIndex >= 0 && currentIndex < items.length
      ? items[currentIndex]
      : undefined
  const active = currentItem !== undefined
  const canNavigate = items.length > 1
  const imageError = currentItem ? failedImageSrc === currentItem.image : false
  const imageDimensions = currentItem
    ? getLightboxImageDimensions(currentItem.image)
    : { width: 1152, height: 864 }

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    onNavigateRef.current = onNavigate
  }, [onNavigate])

  useEffect(() => {
    currentIndexRef.current = currentIndex
  }, [currentIndex])

  useEffect(() => {
    itemsLengthRef.current = items.length
  }, [items.length])

  useEffect(() => {
    return () => {
      if (restoreFocusRafRef.current !== null) {
        window.cancelAnimationFrame(restoreFocusRafRef.current)
        restoreFocusRafRef.current = null
      }
    }
  }, [])

  // Body scroll lock, Escape / Arrow key navigation, focus capture/restore, and Tab focus trap
  useEffect(() => {
    if (!active) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        const previousElement = previousFocusRef.current
        previousFocusRef.current = null

        if (restoreFocusRafRef.current !== null) {
          window.cancelAnimationFrame(restoreFocusRafRef.current)
        }
        restoreFocusRafRef.current = window.requestAnimationFrame(() => {
          restoreFocusRafRef.current = null
          if (previousElement && previousElement.isConnected) {
            previousElement.focus()
          }
        })
      }
      return
    }

    wasOpenRef.current = true
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key === 'ArrowLeft') {
        const length = itemsLengthRef.current
        const index = currentIndexRef.current
        if (length > 1 && index !== null) {
          event.preventDefault()
          onNavigateRef.current((index - 1 + length) % length)
        }
        return
      }

      if (event.key === 'ArrowRight') {
        const length = itemsLengthRef.current
        const index = currentIndexRef.current
        if (length > 1 && index !== null) {
          event.preventDefault()
          onNavigateRef.current((index + 1) % length)
        }
        return
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        )
        if (focusable.length === 0) {
          event.preventDefault()
          return
        }

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const activeElement = document.activeElement

        if (event.shiftKey) {
          if (
            activeElement === first ||
            !dialogRef.current.contains(activeElement)
          ) {
            event.preventDefault()
            last.focus()
          }
        } else if (
          activeElement === last ||
          !dialogRef.current.contains(activeElement)
        ) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
    }
  }, [active])

  const handlePrevious = () => {
    if (!canNavigate || currentIndex === null) return
    onNavigate((currentIndex - 1 + items.length) % items.length)
  }

  const handleNext = () => {
    if (!canNavigate || currentIndex === null) return
    onNavigate((currentIndex + 1) % items.length)
  }

  const backdropMotion = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.01 },
      }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const },
      }

  const panelMotion = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.01 },
      }
    : {
        initial: { opacity: 0, y: 16, scale: 0.985 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 10, scale: 0.985 },
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
      }

  const imageCrossfadeMotion = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.01 },
      }
    : {
        initial: { opacity: 0, scale: 1.015 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.99 },
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
      }

  const lightboxContent = (
    <AnimatePresence>
      {active && currentItem && currentIndex !== null ? (
        <motion.div
          key="gallery-lightbox"
          data-lenis-prevent
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            pointerEvents: 'none',
            transition: { duration: shouldReduceMotion ? 0.01 : 0.24 },
          }}
          className="fixed inset-0 z-[70] overflow-y-auto"
        >
          {/* Warm espresso glassmorphic backdrop */}
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-[rgba(53,40,32,0.72)] backdrop-blur-md"
            {...backdropMotion}
          />

          {/* Centering wrapper; clicks outside the dialog card close the viewer */}
          <div
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                onClose()
              }
            }}
            className="relative flex min-h-full items-center justify-center p-3 sm:p-6 lg:p-10"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
              className="relative z-10 w-full max-w-5xl"
              {...panelMotion}
            >
              <GlassPanel
                intensity="strong"
                elevated
                padding="none"
                rounded="xl"
                className="overflow-hidden border-[var(--glass-border-warm,rgba(191,146,112,0.34))] bg-[rgba(255,249,243,0.94)]"
              >
                {/* Floating top-right close button */}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close image viewer"
                  className="absolute right-3.5 top-3.5 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--glass-border-warm,rgba(191,146,112,0.34))] bg-[rgba(255,249,243,0.9)] text-[var(--color-brown,#352820)] shadow-sm backdrop-blur-md transition-colors duration-200 hover:bg-[var(--color-beige,#EDCDBB)]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2 sm:right-5 sm:top-5"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>

                {/* Primary image stage with flanking previous/next controls */}
                <div className="relative h-[48dvh] min-h-[260px] w-full overflow-hidden bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/85 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/70 sm:h-[60dvh] lg:h-[65dvh]">
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.div
                      key={currentItem.id}
                      className="absolute inset-0 flex h-full w-full items-center justify-center p-2 sm:p-4"
                      {...imageCrossfadeMotion}
                    >
                      {!imageError ? (
                        <img
                          src={currentItem.image}
                          alt={currentItem.alt}
                          width={imageDimensions.width}
                          height={imageDimensions.height}
                          decoding="async"
                          onError={() => setFailedImageSrc(currentItem.image)}
                          className="h-full w-full object-contain object-center"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center"
                        >
                          <ImageOff className="h-9 w-9 text-[var(--color-bronze,#BF9270)]" />
                          <span className="font-display text-2xl text-[var(--color-brown,#352820)]">
                            {currentItem.title}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Soft editorial edge vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(53,40,32,0.28)] via-transparent to-[rgba(53,40,32,0.08)]"
                  />

                  {/* Top-left counter & illustrative preview badge */}
                  <div className="pointer-events-none absolute left-3.5 top-3.5 z-20 flex flex-wrap items-center gap-2 pr-14 sm:left-5 sm:top-5">
                    <span
                      aria-live="polite"
                      aria-atomic="true"
                      className="inline-flex items-center rounded-full border border-white/60 bg-[rgba(255,249,243,0.88)] px-3.5 py-1 font-sans text-xs font-medium tracking-[0.12em] text-[var(--color-brown,#352820)] shadow-sm backdrop-blur-md"
                    >
                      <span className="sr-only">
                        {currentItem.title} ({currentItem.category}), frame{' '}
                      </span>
                      {currentIndex + 1} / {items.length}
                    </span>

                    <span className="inline-flex items-center rounded-full border border-white/60 bg-[rgba(255,249,243,0.88)] px-3.5 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-brown,#352820)] shadow-sm backdrop-blur-md">
                      {currentItem.category}
                    </span>
                  </div>

                  {/* Previous image button */}
                  <button
                    type="button"
                    onClick={handlePrevious}
                    disabled={!canNavigate}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--glass-border-warm,rgba(191,146,112,0.38))] bg-[rgba(255,249,243,0.88)] text-[var(--color-brown,#352820)] shadow-md backdrop-blur-md transition-all duration-200 hover:bg-[var(--color-beige,#EDCDBB)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze,#BF9270)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  {/* Next image button */}
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!canNavigate}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--glass-border-warm,rgba(191,146,112,0.38))] bg-[rgba(255,249,243,0.88)] text-[var(--color-brown,#352820)] shadow-md backdrop-blur-md transition-all duration-200 hover:bg-[var(--color-beige,#EDCDBB)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze,#BF9270)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Editorial metadata footer */}
                <div className="flex flex-col gap-2.5 border-t border-[var(--color-bronze,#BF9270)]/20 px-5 py-5 sm:px-8 sm:py-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="editorial-eyebrow text-[var(--color-bronze-deep,#8C6447)]">
                      {currentItem.category}
                    </span>

                    {currentItem.isPlaceholder ? (
                      <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary,#6E5647)]">
                        Illustrative Demo Frame · {currentIndex + 1} / {items.length}
                      </span>
                    ) : (
                      <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary,#6E5647)]">
                        Frame {currentIndex + 1} / {items.length}
                      </span>
                    )}
                  </div>

                  <h2
                    id={titleId}
                    className="font-display text-2xl font-normal leading-tight text-[var(--color-brown,#352820)] sm:text-3xl"
                  >
                    {currentItem.title}
                  </h2>

                  <p
                    id={descriptionId}
                    className="max-w-3xl font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-[15px]"
                  >
                    {currentItem.caption}
                  </p>
                </div>
              </GlassPanel>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )

  if (typeof document === 'undefined') {
    return null
  }

  return createPortal(lightboxContent, document.body)
}

export default GalleryLightbox
