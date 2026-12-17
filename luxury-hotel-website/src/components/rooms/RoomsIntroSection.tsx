import { Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

export interface RoomsIntroSectionProps {
  className?: string
}

interface CollectionNote {
  readonly label: string
  readonly value: string
}

const COLLECTION_NOTES: readonly CollectionNote[] = [
  {
    label: 'Collection Tiers · Placeholder',
    value: 'Deluxe Rooms, Premium Retreats, Executive & Luxury Suites',
  },
  {
    label: 'Design Palette · Placeholder',
    value: 'Soft Ivory Plaster, Natural Linen & Brushed Bronze Accents',
  },
  {
    label: 'Pricing Notice · Demo Mode',
    value: 'Configurable placeholder rates shown for layout preview only',
  },
] as const

/**
 * Warm editorial introduction explaining the curated room & suite collection
 * using editable placeholder copy and GSAP reveal targets.
 */
export function RoomsIntroSection({ className }: RoomsIntroSectionProps) {
  return (
    <section
      data-reveal-section=""
      aria-labelledby="rooms-intro-heading"
      className={cn('relative py-14 sm:py-16 lg:py-20', className)}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Editorial narrative column */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div data-reveal-item="">
              <SectionHeading
                as="h2"
                eyebrow="Curated Accommodations · Placeholder"
                title="Private Sanctuaries Designed for Stillness"
                subtitle="Editable editorial introduction placeholder. Present how your rooms and suites balance generous daylight, quiet acoustics, and effortless indoor-outdoor flow."
              />
            </div>

            <p
              id="rooms-intro-heading"
              data-reveal-item=""
              className="max-w-2xl font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base"
            >
              Each accommodation category in this showcase is structured as a configurable
              template—from intimate courtyard rooms to expansive multi-terrace residences.
              Replace these placeholder descriptions, capacities, and indicative demo rates with
              your property&apos;s verified room inventory when preparing for launch.
            </p>
          </div>

          {/* Translucent collection notes card */}
          <div data-reveal-item="" className="lg:col-span-5">
            <GlassPanel
              as="aside"
              intensity="medium"
              elevated
              padding="md"
              rounded="xl"
              aria-label="Room collection overview placeholder"
              className="border-[var(--glass-border-warm,rgba(191,146,112,0.28))]"
            >
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-[var(--color-bronze,#BF9270)]/20 pb-3">
                <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
                  <Sparkles
                    className="h-3.5 w-3.5 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  Collection Overview
                </span>
                <span className="rounded-full bg-[var(--color-ivory,#FFEDDD)]/90 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-brown,#352820)]/75">
                  Editable Copy
                </span>
              </div>

              <dl className="space-y-3.5">
                {COLLECTION_NOTES.map((note) => (
                  <div key={note.label} className="flex flex-col gap-0.5">
                    <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                      {note.label}
                    </dt>
                    <dd className="font-display text-lg leading-snug text-[var(--color-brown,#352820)]">
                      {note.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </GlassPanel>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default RoomsIntroSection
