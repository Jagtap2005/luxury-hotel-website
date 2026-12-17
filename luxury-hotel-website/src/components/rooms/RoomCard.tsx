import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BedDouble, Maximize2, Users } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'
import type { RoomItem } from '@/types/room'

export interface RoomCardProps {
  room: RoomItem
  onViewDetails: (room: RoomItem) => void
  bookingQueryString?: string
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/hero-resort.jpg': { width: 1344, height: 756 },
  '/images/intro-sanctuary.jpg': { width: 864, height: 1152 },
}

function getRoomImageDimensions(src: string): { width: number; height: number } {
  return IMAGE_DIMENSIONS[src] ?? { width: 1152, height: 864 }
}

/**
 * Glassmorphic room catalog card displaying editorial imagery, indicative demo pricing,
 * key room specifications, and modal / booking actions.
 */
export function RoomCard({ room, onViewDetails, bookingQueryString }: RoomCardProps) {
  const shouldReduceMotion = useReducedMotion()
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)

  const imageError = failedImageSrc === room.image
  const imageDimensions = getRoomImageDimensions(room.image)
  const normalizedQuery = bookingQueryString?.replace(/^[?&]+/, '') ?? ''
  const bookingHref = `/booking?room=${encodeURIComponent(room.slug)}${
    normalizedQuery ? `&${normalizedQuery}` : ''
  }`

  const formattedPrice = `${room.currencySymbol}${room.pricePerNight.toLocaleString('en-US')}`
  const priceLabel = `From ${formattedPrice} / night${room.isPlaceholder ? ' · Demo Rate' : ''}`
  const guestLabel = `Up to ${room.maxGuests} ${room.maxGuests === 1 ? 'Guest' : 'Guests'}`

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
      }
      className="h-full min-w-0"
    >
      <GlassPanel
        as="article"
        intensity="medium"
        elevated
        padding="none"
        rounded="xl"
        className="group flex h-full min-w-0 flex-col overflow-hidden border-[var(--glass-border-warm,rgba(191,146,112,0.28))] transition-[border-color,box-shadow] duration-300 hover:border-[var(--color-bronze,#BF9270)]/60"
      >
        {/* Editorial room image frame */}
        <div className="relative p-3 pb-0 sm:p-3.5 sm:pb-0">
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/80 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/65">
            {!imageError ? (
              <img
                src={room.image}
                alt={room.imageAlt}
                width={imageDimensions.width}
                height={imageDimensions.height}
                loading="lazy"
                decoding="async"
                onError={() => setFailedImageSrc(room.image)}
                className={cn(
                  'h-full w-full object-cover object-center motion-reduce:transition-none motion-reduce:transform-none',
                  !shouldReduceMotion &&
                    'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]',
                )}
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--color-beige,#EDCDBB)] via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)] p-6 text-center"
              >
                <BedDouble className="h-7 w-7 text-[var(--color-bronze,#BF9270)]" />
                <span className="font-display text-xl font-medium text-[var(--color-brown,#352820)]">
                  {room.name}
                </span>
                <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                  {room.category}
                </span>
              </div>
            )}

            {/* Subtle top glass demo price pill */}
            <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
              <span
                title={room.priceNote}
                className="pointer-events-auto inline-flex max-w-full items-center truncate rounded-full border border-white/75 bg-white/82 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.04em] text-[var(--color-brown,#352820)] shadow-[0_6px_18px_-6px_rgba(53,40,32,0.18)] backdrop-blur-md"
              >
                {priceLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Card content */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
          <div className="flex min-w-0 flex-col gap-3">
            <span className="inline-flex w-fit max-w-full items-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)]/85 px-3 py-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
              {room.category}
            </span>

            <h3 className="font-display text-2xl font-medium leading-snug tracking-[-0.01em] text-[var(--color-brown,#352820)] sm:text-[1.7rem]">
              {room.name}
            </h3>

            <p className="line-clamp-3 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
              {room.shortDescription}
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-4 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4">
            {/* Key specifications row */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-xs text-[var(--color-brown,#352820)]/85">
              <span className="inline-flex items-center gap-1.5">
                <Users
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <span>{guestLabel}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BedDouble
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <span>{room.bedType}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Maximize2
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <span>{room.sizeLabel}</span>
              </span>
            </div>

            {/* Balanced action buttons */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                fullWidth
                onClick={() => onViewDetails(room)}
                aria-label={`View details for ${room.name}`}
              >
                View Details
              </Button>
              <Button
                to={bookingHref}
                variant="primary"
                size="sm"
                fullWidth
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                aria-label={`Book ${room.name}`}
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  )
}
