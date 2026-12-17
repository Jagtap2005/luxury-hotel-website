import { Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

export interface GalleryIntroSectionProps {
  /** Optional additional class names on the root section. */
  className?: string
}

interface GalleryThemeNote {
  readonly theme: string
  readonly description: string
}

const VISUAL_THEMES: readonly GalleryThemeNote[] = [
  {
    theme: 'Rooms & Suites',
    description: 'Sunlit linen bedrooms, private terraces, and quiet residential textures',
  },
  {
    theme: 'Architecture',
    description: 'Soft ivory plasterwork, vaulted arches, and brushed bronze details',
  },
  {
    theme: 'Dining',
    description: 'Warm candlelit tables and unhurried seasonal culinary atmospheres',
  },
  {
    theme: 'Nature',
    description: 'Botanical courtyards, reflective waterlines, and golden-hour horizons',
  },
  {
    theme: 'Weddings & Events',
    description: 'Open-air pavilions and intimate twilight celebration settings',
  },
] as const

/**
 * Editorial introduction for the Gallery visual journal, framing the
 * replaceable illustrative placeholder photography alongside the five gallery themes.
 */
export function GalleryIntroSection({ className }: GalleryIntroSectionProps) {
  return (
    <section
      id="gallery-introduction"
      data-reveal-section=""
      aria-label="Visual journal introduction"
      className={cn('relative scroll-mt-24 py-12 sm:py-16 lg:py-20', className)}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Editorial narrative column */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div data-reveal-item="">
              <SectionHeading
                as="h2"
                eyebrow="Visual Journal · Illustrative Preview"
                title="Light, Texture & Quiet Atmosphere"
                subtitle="An editorial study of warm ivory stone, tactile linen, and unhurried sanctuary living curated to preview the visual rhythm of a stay."
              />
            </div>

            <div
              data-reveal-item=""
              className="max-w-2xl space-y-4 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base"
            >
              <p>
                Every frame in this visual journal is presented as replaceable illustrative
                placeholder photography—selected to convey the desired warmth, lighting, and spatial
                character rather than depicting verified photographs of an operating hotel.
              </p>
              <p>
                When tailoring this showcase for launch, swap each illustrative frame and editorial
                caption with commissioned property photography while keeping the curated category
                pacing intact.
              </p>
            </div>
          </div>

          {/* Refined GlassPanel note card highlighting the 5 visual themes */}
          <div data-reveal-item="" className="lg:col-span-5">
            <GlassPanel
              as="aside"
              intensity="medium"
              elevated
              padding="md"
              rounded="xl"
              aria-label="Five visual themes in this illustrative gallery"
              className="border-[var(--glass-border-warm,rgba(191,146,112,0.28))]"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-bronze,#BF9270)]/20 pb-3">
                <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
                  <Sparkles
                    className="h-3.5 w-3.5 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  <span>Five Visual Themes</span>
                </span>
                <span className="rounded-full bg-[var(--color-ivory,#FFEDDD)]/90 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-brown,#352820)]/75">
                  Placeholder Imagery
                </span>
              </div>

              <dl className="space-y-3">
                {VISUAL_THEMES.map((item) => (
                  <div key={item.theme} className="flex flex-col gap-0.5">
                    <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                      {item.theme}
                    </dt>
                    <dd className="font-display text-lg leading-snug text-[var(--color-brown,#352820)]">
                      {item.description}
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

export default GalleryIntroSection
