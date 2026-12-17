import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BedDouble, Maximize2, Users } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import roomsPreviewData from '@/data/roomsPreview.json'

export interface RoomPreviewItem {
  readonly id: string
  readonly slug: string
  readonly category: string
  readonly title: string
  readonly description: string
  readonly size: string
  readonly occupancy: string
  readonly placeholderRateLabel: string
  readonly isPlaceholder: boolean
  readonly image: string
  readonly imageAlt: string
}

const ROOMS_PREVIEW: readonly RoomPreviewItem[] = roomsPreviewData

interface RoomPreviewCardProps {
  readonly room: RoomPreviewItem
}

function RoomPreviewCard({ room }: RoomPreviewCardProps) {
  const shouldReduceMotion = useReducedMotion()
  const [imageError, setImageError] = useState(false)

  return (
    <div data-reveal-item className="h-full">
      <motion.div
        whileHover={shouldReduceMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="h-full"
      >
        <GlassPanel
          as="article"
          intensity="medium"
          elevated
          padding="none"
          rounded="xl"
          className="group flex h-full flex-col overflow-hidden border-[var(--glass-border-warm,rgba(191,146,112,0.28))] hover:border-[var(--color-bronze,#BF9270)]/55"
        >
          {/* Rounded editorial image frame */}
          <div className="relative p-3 pb-0 sm:p-3.5 sm:pb-0">
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/75 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/60">
              {!imageError ? (
                <img
                  src={room.image}
                  alt={room.imageAlt}
                  width={1152}
                  height={864}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center"
                >
                  <BedDouble className="h-7 w-7 text-[var(--color-bronze,#BF9270)]" />
                  <span className="font-display text-xl text-[var(--color-brown,#352820)]">
                    {room.title}
                  </span>
                </div>
              )}

              {/* Subtle top glass rate badge (clearly marked demo placeholder) */}
              <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-white/65 bg-white/78 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.06em] text-[var(--color-brown,#352820)] backdrop-blur-md">
                  {room.placeholderRateLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Card body */}
          <div className="flex flex-1 flex-col justify-between gap-4 p-5">
            <div className="flex flex-col gap-2.5">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
                {room.category}
              </span>

              <h3 className="font-display text-2xl font-medium leading-snug tracking-[-0.01em] text-[var(--color-brown,#352820)]">
                {room.title}
              </h3>

              <p className="line-clamp-3 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                {room.description}
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-xs text-[var(--color-brown,#352820)]/80">
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2
                    className="h-3.5 w-3.5 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  {room.size}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users
                    className="h-3.5 w-3.5 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  {room.occupancy}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <Button
                  to={`/rooms?category=${room.slug}`}
                  variant="outline"
                  size="sm"
                  fullWidth
                  rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                >
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </GlassPanel>
      </motion.div>
    </div>
  )
}

/**
 * Curated 3-column showcase of signature suite and villa placeholders with demo rates
 * and deep links to the filtered Rooms catalog.
 */
export function FeaturedRoomsSection() {
  return (
    <section
      id="featured-rooms"
      data-reveal-section
      aria-label="Featured Suites and Villas"
      className="relative py-14 sm:py-20 lg:py-20"
    >
      <Container>
        <div className="mb-8 flex flex-col justify-between gap-6 md:mb-10 md:flex-row md:items-end">
          <div data-reveal-item>
            <SectionHeading
              as="h2"
              eyebrow="Accommodations · Demo Showcase"
              title="Featured Suites & Villas"
              subtitle="Configurable room category placeholders illustrating editorial suite presentation. Indicative demo rates only — replace with live room inventory and pricing."
            />
          </div>

          <div data-reveal-item className="shrink-0">
            <Button
              to="/rooms"
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Explore All Rooms
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {ROOMS_PREVIEW.map((room) => (
            <RoomPreviewCard key={room.id} room={room} />
          ))}
        </div>
      </Container>
    </section>
  )
}
