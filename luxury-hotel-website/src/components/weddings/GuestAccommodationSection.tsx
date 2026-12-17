import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BedDouble, Maximize2, Users } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import roomsPreviewData from '@/data/roomsPreview.json'
import { cn } from '@/lib/cn'

export interface GuestAccommodationSectionProps {
  /** Optional additional class names on the root section. */
  className?: string
}

interface GuestSuitePreviewItem {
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

const GUEST_SUITES: readonly GuestSuitePreviewItem[] = (
  roomsPreviewData as GuestSuitePreviewItem[]
).slice(0, 3)

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface GuestSuiteCardProps {
  readonly suite: GuestSuitePreviewItem
  readonly prefersReducedMotion: boolean
}

function GuestSuiteCard({ suite, prefersReducedMotion }: GuestSuiteCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <div data-reveal-item className="h-full">
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.35, ease: LUXURY_EASE }}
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
          <div className="relative p-3 pb-0 sm:p-3.5 sm:pb-0">
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/75 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/60">
              {!imageError ? (
                <img
                  src={suite.image}
                  alt={suite.imageAlt}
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
                    {suite.title}
                  </span>
                </div>
              )}

              <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-white/70 bg-white/80 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.06em] text-[var(--color-brown,#352820)] backdrop-blur-md">
                  {suite.placeholderRateLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-5 p-6">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
                  {suite.category}
                </span>
                {suite.isPlaceholder ? (
                  <span className="inline-flex items-center rounded-full border border-[var(--color-bronze,#BF9270)]/25 bg-[var(--color-ivory-soft,#FFF7F0)]/90 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                    Demo Preview
                  </span>
                ) : null}
              </div>

              <h3 className="font-display text-2xl font-medium leading-snug tracking-[-0.01em] text-[var(--color-brown,#352820)] sm:text-[1.7rem]">
                {suite.title}
              </h3>

              <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                {suite.description}
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-xs text-[var(--color-brown,#352820)]/80">
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2
                    className="h-3.5 w-3.5 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  {suite.size}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users
                    className="h-3.5 w-3.5 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  {suite.occupancy}
                </span>
              </div>

              <Button
                to={`/rooms?category=${suite.slug}`}
                variant="outline"
                size="sm"
                fullWidth
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                Preview Suite
              </Button>
            </div>
          </div>
        </GlassPanel>
      </motion.div>
    </div>
  )
}

/**
 * Refined 3-card accommodation preview linking celebration and wedding guests
 * to the Rooms collection with indicative demo suite labels.
 */
export function GuestAccommodationSection({
  className,
}: GuestAccommodationSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())

  return (
    <section
      id="guest-accommodation"
      data-reveal-section
      aria-labelledby="guest-accommodation-heading"
      className={cn(
        'relative overflow-hidden border-y border-[var(--color-bronze,#BF9270)]/15 bg-[var(--color-ivory-soft,#FFF7F0)]/65 py-14 sm:py-20 lg:py-20',
        className,
      )}
    >
      <Container>
        <div className="mb-8 flex flex-col justify-between gap-6 md:mb-10 md:flex-row md:items-end">
          <div data-reveal-item className="max-w-2xl">
            <SectionHeading
              as="h2"
              headingId="guest-accommodation-heading"
              eyebrow="Guest Stays · Demo Collection"
              title="Sanctuaries for Family & Wedding Guests"
              subtitle="Bridging multi-day celebrations with tranquil private suites and garden villas. Indicative demo categories and rates only — configure room blocks and group allocations with property details."
            />
          </div>

          <div data-reveal-item className="shrink-0">
            <Button
              to="/rooms"
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Explore Guest Suites
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {GUEST_SUITES.map((suite) => (
            <GuestSuiteCard
              key={suite.id}
              suite={suite}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default GuestAccommodationSection
