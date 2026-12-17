import { motion, useReducedMotion } from 'framer-motion'
import { Landmark, Sparkles, Trees, Waves, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import weddingsDataJson from '@/data/weddingsData.json'
import { cn } from '@/lib/cn'
import type { VenueHighlightItem, WeddingsData } from '@/types/weddings'

export interface VenueHighlightsSectionProps {
  /** Optional additional class names on the root section. */
  className?: string
}

const WEDDINGS_DATA = weddingsDataJson as WeddingsData
const VENUE_HIGHLIGHTS: readonly VenueHighlightItem[] = WEDDINGS_DATA.venueHighlights

const HIGHLIGHT_ICONS: Record<string, LucideIcon> = {
  'highlight-banquet': Landmark,
  'highlight-gardens': Trees,
  'highlight-poolside': Waves,
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Refined 3-column architectural comparison strip presenting configurable placeholder
 * notes across Grand Banquet Hall, Wedding Gardens, and Poolside & Terrace Highlights.
 */
export function VenueHighlightsSection({ className }: VenueHighlightsSectionProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      data-reveal-section=""
      aria-label="Proposed venue architectural highlights"
      className={cn(
        'relative border-y border-[var(--color-bronze,#BF9270)]/15 bg-gradient-to-b from-[var(--color-ivory,#FFEDDD)]/60 via-[var(--color-ivory-soft,#FFF7F0)]/75 to-[var(--color-ivory,#FFEDDD)]/55 py-14 sm:py-16 lg:py-20',
        className,
      )}
    >
      <Container>
        <div data-reveal-item="" className="mb-8 sm:mb-10">
          <SectionHeading
            as="h2"
            align="center"
            eyebrow="Architectural Comparison · Configurable Placeholders"
            title="Spatial Moods & Setting Highlights"
            subtitle="A quiet side-by-side overview of proposed indoor, botanical, and waterside concepts—with all capacities, dimensions, and layouts left configurable for property verification."
            className="mx-auto max-w-2xl"
          />
        </div>

        <div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {VENUE_HIGHLIGHTS.map((item, index) => {
            const IconComponent = HIGHLIGHT_ICONS[item.id] ?? Sparkles

            return (
              <div
                key={item.id}
                data-reveal-item=""
                className={cn(
                  'h-full',
                  index === 2 && 'md:col-span-2 lg:col-span-1',
                )}
              >
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="h-full"
                >
                  <GlassPanel
                    as="article"
                    intensity="strong"
                    elevated
                    padding="md"
                    rounded="xl"
                    className="flex h-full flex-col justify-between gap-6 border-[var(--glass-border-warm,rgba(191,146,112,0.3))] bg-white/78 hover:border-[var(--color-bronze,#BF9270)]/55"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory,#FFEDDD)]/90 text-[var(--color-bronze-deep,#8C6447)] shadow-[var(--shadow-soft)]"
                        >
                          <IconComponent className="h-5 w-5" />
                        </span>

                        <span className="rounded-full border border-[var(--color-bronze,#BF9270)]/25 bg-[var(--color-ivory-soft,#FFF7F0)]/90 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                          Configurable Concept
                        </span>
                      </div>

                      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                        {item.label}
                      </p>

                      <h3 className="font-display text-2xl font-medium leading-snug text-[var(--color-brown,#352820)]">
                        {item.title}
                      </h3>

                      <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                        {item.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4">
                      <p className="font-sans text-xs font-medium text-[var(--color-brown,#352820)]">
                        {item.settingNote}
                      </p>
                      <p className="font-sans text-[10px] uppercase tracking-[0.15em] text-[var(--color-bronze-deep,#8C6447)]">
                        Editable placeholder — confirm seating &amp; layout with events concierge
                      </p>
                    </div>
                  </GlassPanel>
                </motion.div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default VenueHighlightsSection
