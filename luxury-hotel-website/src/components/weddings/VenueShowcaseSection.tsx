import { useState } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowRight, Compass, Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import weddingsDataJson from '@/data/weddingsData.json'
import { cn } from '@/lib/cn'
import type { VenuePreferenceOption, VenueShowcaseItem, WeddingsData } from '@/types/weddings'

export interface VenueShowcaseSectionProps {
  /** Callback invoked with the selected venue title when clicking "Enquire About Venue". */
  onSelectVenue?: (venue: VenuePreferenceOption) => void
  /** Optional additional class names on the root section. */
  className?: string
}

const WEDDINGS_DATA = weddingsDataJson as WeddingsData
const VENUES: readonly VenueShowcaseItem[] = WEDDINGS_DATA.venues

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const CARD_VARIANTS: Variants = {
  rest: { y: 0 },
  hover: {
    y: -6,
    transition: { duration: 0.4, ease: LUXURY_EASE },
  },
}

const IMAGE_VARIANTS: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.045,
    transition: { duration: 0.65, ease: LUXURY_EASE },
  },
}

function getVenueImageDimensions(src: string): { width: number; height: number } {
  if (src.includes('hero-resort') || src.includes('events-pavilion')) {
    return { width: 1344, height: 756 }
  }
  return { width: 1152, height: 864 }
}

/**
 * Responsive 3-column showcase presenting the proposed celebration venue categories
 * with explicit placeholder badges and direct enquiry pre-fill actions.
 */
export function VenueShowcaseSection({
  onSelectVenue,
  className,
}: VenueShowcaseSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  const handleSelectVenue = (venueTitle: VenuePreferenceOption) => {
    if (onSelectVenue) {
      onSelectVenue(venueTitle)
      return
    }
    const enquirySection = document.getElementById('event-enquiry')
    enquirySection?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      id="wedding-venues"
      data-reveal-section=""
      aria-label="Proposed wedding and celebration venues"
      className={cn(
        'relative scroll-mt-24 overflow-hidden border-t border-[var(--color-bronze,#BF9270)]/15 bg-[var(--color-ivory-soft,#FFF7F0)]/65 py-14 sm:py-20 lg:py-20',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-white/45 to-transparent"
      />

      <Container className="relative z-10">
        <div
          data-reveal-item=""
          className="mb-8 flex flex-col gap-5 lg:mb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <SectionHeading
            as="h2"
            eyebrow="Proposed Celebration Settings"
            title="Venues Designed Around Atmosphere & Light"
            subtitle="Explore three configurable venue categories—Grand Banquet Hall, Wedding Gardens & Lawns, and Poolside Celebrations—presented as illustrative placeholders pending property confirmation."
            className="max-w-3xl"
          />

          <div className="shrink-0">
            <span className="inline-flex items-center gap-2 rounded-2xl border border-[var(--glass-border-warm,rgba(191,146,112,0.3))] bg-white/75 px-3.5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-bronze-deep,#8C6447)] backdrop-blur-md sm:rounded-full sm:tracking-[0.16em]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]" aria-hidden="true" />
              <span>Proposed Venue Category · Editable Placeholder</span>
            </span>
          </div>
        </div>

        <div
          className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {VENUES.map((venue, index) => {
            const hasImageError = Boolean(failedImages[venue.id])
            const dimensions = getVenueImageDimensions(venue.image)

            return (
              <div
                key={venue.id}
                data-reveal-item=""
                className={cn(
                  'h-full',
                  index === 2 && 'md:col-span-2 lg:col-span-1',
                )}
              >
                <motion.article
                  initial="rest"
                  animate="rest"
                  whileHover={prefersReducedMotion ? undefined : 'hover'}
                  variants={prefersReducedMotion ? undefined : CARD_VARIANTS}
                  aria-label={venue.title}
                  className="group h-full"
                >
                  <GlassPanel
                    intensity="medium"
                    elevated
                    padding="none"
                    rounded="xl"
                    className="flex h-full flex-col overflow-hidden border-[var(--glass-border-warm,rgba(191,146,112,0.28))] bg-white/62 transition-shadow duration-500 hover:border-[var(--color-bronze,#BF9270)]/55 hover:shadow-[var(--shadow-glass)]"
                  >
                    {/* Visual header */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/70 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/60">
                      {!hasImageError ? (
                        <motion.img
                          src={venue.image}
                          alt={venue.imageAlt}
                          width={dimensions.width}
                          height={dimensions.height}
                          loading="lazy"
                          decoding="async"
                          variants={prefersReducedMotion ? undefined : IMAGE_VARIANTS}
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [venue.id]: true }))
                          }
                          className="h-full w-full object-cover will-change-transform"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-6 text-center"
                        >
                          <Compass className="h-7 w-7 text-[var(--color-bronze,#BF9270)]" />
                          <span className="font-display text-xl text-[var(--color-brown,#352820)]">
                            {venue.title}
                          </span>
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/35 via-transparent to-white/10"
                      />

                      <div className="absolute inset-x-3.5 top-3.5 flex items-start justify-between gap-2">
                        <span className="inline-flex items-center rounded-2xl border border-white/75 bg-white/85 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--color-brown,#352820)] shadow-sm backdrop-blur-md sm:rounded-full sm:tracking-[0.15em]">
                          Proposed Venue Category · Editable Placeholder
                        </span>
                      </div>
                    </div>

                    {/* Editorial body */}
                    <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                      <div className="space-y-3.5">
                        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                          {venue.atmosphereNote}
                        </p>

                        <h3 className="font-display text-2xl font-medium leading-snug text-[var(--color-brown,#352820)] sm:text-[1.75rem]">
                          {venue.title}
                        </h3>

                        <p className="font-display text-base italic leading-relaxed text-[var(--color-brown,#352820)]/88">
                          {venue.tagline}
                        </p>

                        <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                          {venue.description}
                        </p>
                      </div>

                      <div className="space-y-4 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4">
                        <p className="font-sans text-[11px] leading-relaxed text-[var(--color-bronze-deep,#8C6447)]">
                          {venue.placeholderNote}
                        </p>

                        <Button
                          type="button"
                          variant="primary"
                          size="md"
                          fullWidth
                          onClick={() => handleSelectVenue(venue.title)}
                          rightIcon={<ArrowRight className="h-4 w-4" />}
                        >
                          Enquire About Venue
                        </Button>
                      </div>
                    </div>
                  </GlassPanel>
                </motion.article>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default VenueShowcaseSection
