import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  BedDouble,
  Check,
  Compass,
  Maximize2,
  Users,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import type { RoomItem } from '@/types/room'

export interface RoomDetailsModalProps {
  room: RoomItem | null
  isOpen: boolean
  onClose: () => void
  bookingQueryString?: string
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/hero-resort.jpg': { width: 1344, height: 756 },
  '/images/intro-sanctuary.jpg': { width: 864, height: 1152 },
}

function getRoomImageDimensions(src: string): { width: number; height: number } {
  return IMAGE_DIMENSIONS[src] ?? { width: 1152, height: 864 }
}

/**
 * Accessible, portaled glassmorphic modal presenting full room specifications,
 * amenities, demo placeholder pricing, and a deep-linked booking CTA.
 */
export function RoomDetailsModal({
  room,
  isOpen,
  onClose,
  bookingQueryString,
}: RoomDetailsModalProps) {
  const shouldReduceMotion = useReducedMotion()
  const titleId = useId()
  const descriptionId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const restoreFocusRafRef = useRef<number | null>(null)
  const wasOpenRef = useRef(false)
  const onCloseRef = useRef(onClose)
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)

  const active = isOpen && room !== null
  const imageError = room ? failedImageSrc === room.image : false
  const imageDimensions = room ? getRoomImageDimensions(room.image) : { width: 1152, height: 864 }

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    return () => {
      if (restoreFocusRafRef.current !== null) {
        window.cancelAnimationFrame(restoreFocusRafRef.current)
        restoreFocusRafRef.current = null
      }
    }
  }, [])

  // Body scroll lock, Escape dismissal, focus capture/restore, and Tab focus trap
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
        transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] as const },
      }

  const panelMotion = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.01 },
      }
    : {
        initial: { opacity: 0, y: 18, scale: 0.985 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 12, scale: 0.985 },
        transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
      }

  const cleanBookingQuery = bookingQueryString?.replace(/^[?&]+/, '') ?? ''
  const bookingHref = room
    ? `/booking?room=${encodeURIComponent(room.slug)}${cleanBookingQuery ? `&${cleanBookingQuery}` : ''}`
    : '/booking'

  const priceNoteText = room?.priceNote?.trim()
    ? `${room.priceNote} · Demo placeholder rate — not live inventory`
    : 'Demo placeholder rate — not live inventory'

  const modalContent = (
    <AnimatePresence>
      {active && room ? (
        <motion.div
          key="room-details-modal"
          data-lenis-prevent
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            pointerEvents: 'none',
            transition: { duration: shouldReduceMotion ? 0.01 : 0.32 },
          }}
          className="fixed inset-0 z-[60] overflow-y-auto"
        >
          {/* Frosted dark-brown backdrop */}
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-[rgba(53,40,32,0.48)] backdrop-blur-md"
            {...backdropMotion}
          />

          {/* Centering wrapper; clicks outside the modal card dismiss it */}
          <div
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                onClose()
              }
            }}
            className="relative flex min-h-full items-center justify-center p-3 sm:p-6 lg:p-8"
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
                  aria-label="Close room details"
                  className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--glass-border-warm,rgba(191,146,112,0.32))] bg-white/88 text-[var(--color-brown,#352820)] shadow-sm backdrop-blur-md transition-colors duration-200 hover:bg-[var(--color-beige,#EDCDBB)]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2 sm:right-5 sm:top-5"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Luxury room photography */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/85 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/70 lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[26rem]">
                    {!imageError ? (
                      <img
                        src={room.image}
                        alt={room.imageAlt}
                        width={imageDimensions.width}
                        height={imageDimensions.height}
                        decoding="async"
                        onError={() => setFailedImageSrc(room.image)}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center"
                      >
                        <BedDouble className="h-9 w-9 text-[var(--color-bronze,#BF9270)]" />
                        <span className="font-display text-2xl text-[var(--color-brown,#352820)]">
                          {room.name}
                        </span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(53,40,32,0.32)] via-transparent to-transparent"
                    />

                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-white/60 bg-white/80 px-3.5 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-brown,#352820)] backdrop-blur-md">
                        {room.category}
                      </span>
                    </div>
                  </div>

                  {/* Right: Editorial room specs, amenities & booking actions */}
                  <div
                    data-lenis-prevent
                    className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7 lg:max-h-[86dvh] lg:overflow-y-auto lg:p-9"
                  >
                    <div className="flex flex-col gap-6">
                      {/* Header: eyebrow, title & configurable demo pricing */}
                      <header className="flex flex-col gap-3 border-b border-[var(--color-bronze,#BF9270)]/20 pb-5 pr-10">
                        <span className="editorial-eyebrow text-[var(--color-bronze-deep,#8C6447)]">
                          {room.category}
                        </span>

                        <h2
                          id={titleId}
                          className="font-display text-3xl font-normal leading-[1.12] text-[var(--color-brown,#352820)] sm:text-4xl"
                        >
                          {room.name}
                        </h2>

                        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 rounded-2xl border border-[var(--glass-border-warm,rgba(191,146,112,0.28))] bg-[var(--color-ivory-soft,#FFF7F0)]/90 px-4 py-3">
                          <p className="font-display text-2xl font-medium text-[var(--color-brown,#352820)]">
                            From {room.currencySymbol}
                            {room.pricePerNight.toLocaleString('en-US')}
                            <span className="ml-1.5 font-sans text-xs font-normal uppercase tracking-[0.12em] text-[var(--ink-secondary,#6E5647)]">
                              / night
                            </span>
                          </p>
                          <span className="font-sans text-xs text-[var(--color-bronze-deep,#8C6447)]">
                            {priceNoteText}
                          </span>
                        </div>
                      </header>

                      {/* Full editorial description */}
                      <p
                        id={descriptionId}
                        className="font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-[15px]"
                      >
                        {room.description}
                      </p>

                      {/* Room specifications grid */}
                      <section aria-label="Room specifications">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div className="flex items-start gap-3 rounded-2xl border border-[var(--glass-border-warm,rgba(191,146,112,0.24))] bg-white/65 px-4 py-3">
                            <Users
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze,#BF9270)]"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-secondary,#6E5647)]">
                                Guest Capacity
                              </p>
                              <p className="font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                                Up to {room.maxGuests}{' '}
                                {room.maxGuests === 1 ? 'Guest' : 'Guests'}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 rounded-2xl border border-[var(--glass-border-warm,rgba(191,146,112,0.24))] bg-white/65 px-4 py-3">
                            <Maximize2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze,#BF9270)]"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-secondary,#6E5647)]">
                                Interior Footprint
                              </p>
                              <p className="font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                                {room.sizeLabel}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 rounded-2xl border border-[var(--glass-border-warm,rgba(191,146,112,0.24))] bg-white/65 px-4 py-3">
                            <BedDouble
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze,#BF9270)]"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-secondary,#6E5647)]">
                                Bedding Configuration
                              </p>
                              <p className="font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                                {room.bedType}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 rounded-2xl border border-[var(--glass-border-warm,rgba(191,146,112,0.24))] bg-white/65 px-4 py-3">
                            <Compass
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze,#BF9270)]"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-secondary,#6E5647)]">
                                Outlook & View
                              </p>
                              <p className="font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                                {room.viewLabel}
                              </p>
                            </div>
                          </div>
                        </div>
                      </section>

                      {/* Curated features & amenities list */}
                      {room.features.length > 0 ? (
                        <section aria-label="Room features and amenities">
                          <h3 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
                            Features & Amenities
                          </h3>
                          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {room.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2.5 font-sans text-sm text-[var(--color-brown,#352820)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-beige,#EDCDBB)]/75 text-[var(--color-brown,#352820)]"
                                >
                                  <Check className="h-3 w-3" />
                                </span>
                                <span className="leading-snug">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </section>
                      ) : null}
                    </div>

                    {/* Modal action bar */}
                    <div className="flex flex-col-reverse gap-3 border-t border-[var(--color-bronze,#BF9270)]/20 pt-5 sm:flex-row sm:items-center sm:justify-end">
                      <Button
                        type="button"
                        variant="outline"
                        size="md"
                        onClick={onClose}
                      >
                        Close
                      </Button>

                      <Button
                        to={bookingHref}
                        variant="primary"
                        size="md"
                        rightIcon={<ArrowRight className="h-4 w-4" />}
                      >
                        Book This Room
                      </Button>
                    </div>
                  </div>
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

  return createPortal(modalContent, document.body)
}

export default RoomDetailsModal
