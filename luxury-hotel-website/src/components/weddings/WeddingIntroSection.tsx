import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Compass, HeartHandshake } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

export interface WeddingIntroSectionProps {
  /** Optional additional class names on the root section. */
  className?: string
}

interface CelebrationPillar {
  readonly label: string
  readonly value: string
}

const CELEBRATION_PILLARS: readonly CelebrationPillar[] = [
  {
    label: 'Wedding Celebrations · Placeholder',
    value: 'Unhurried ceremonies, receptions, and multi-day vows',
  },
  {
    label: 'Family Gatherings · Placeholder',
    value: 'Warm residential hospitality designed for every generation',
  },
  {
    label: 'Bespoke Hospitality · Editable',
    value: 'Configurable settings, seasonal menus, and attentive pacing',
  },
] as const

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Editorial asymmetric 12-column introduction for the Weddings & Events page,
 * pairing celebration narrative with parallax photography and a floating GlassPanel note card.
 */
export function WeddingIntroSection({ className }: WeddingIntroSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imageError, setImageError] = useState(false)

  const handleScrollToVenues = () => {
    const venuesEl = document.getElementById('wedding-venues')
    venuesEl?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      id="wedding-introduction"
      data-reveal-section=""
      aria-label="Wedding sanctuary introduction"
      className={cn('relative scroll-mt-24 py-14 sm:py-20 lg:py-20', className)}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Left editorial narrative column */}
          <div className="flex flex-col items-start gap-7 lg:col-span-5">
            <div data-reveal-item="">
              <SectionHeading
                as="h2"
                eyebrow="Celebration Philosophy · Editable Copy"
                title="Because Every Love Story Deserves a Beautiful Setting"
                subtitle="Editable sanctuary narrative crafted for wedding celebrations, joyful family gatherings, and unhurried moments wrapped in quiet architectural grace."
              />
            </div>

            <div
              data-reveal-item=""
              className="space-y-4 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base"
            >
              <p>
                From sunlit morning rituals and intimate vows to candlelit evening receptions,
                every celebration is envisioned around warm limestone textures, natural daylight,
                and attentive hospitality that allows families to feel completely at home.
              </p>
              <p>
                Whether hosting a multi-day destination wedding or an intimate milestone dinner,
                this placeholder copy can be tailored with your property&apos;s bespoke planning
                ethos, seasonal culinary direction, and verified venue details.
              </p>
            </div>

            <div data-reveal-item="" className="flex flex-wrap items-center gap-4 pt-1">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={handleScrollToVenues}
                rightIcon={<ArrowDown className="h-4 w-4" />}
              >
                Discover Proposed Venues
              </Button>
              <Button to="/gallery" variant="outline" size="md">
                Explore Gallery
              </Button>
            </div>
          </div>

          {/* Right asymmetric visual column with parallax media & floating GlassPanel note card */}
          <div className="relative lg:col-span-7 lg:pl-4">
            <div
              data-reveal-item=""
              className="relative overflow-hidden rounded-[2rem] border border-[var(--glass-border-warm,rgba(191,146,112,0.28))] bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/70 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/60 shadow-[var(--shadow-soft)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[16/11] lg:max-h-[450px]">
                {!imageError ? (
                  <img
                    src="/images/hero-resort.jpg"
                    alt="Sunlit luxury resort courtyard and limestone arches framed for wedding celebrations and family gatherings"
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    data-parallax-media=""
                    onError={() => setImageError(true)}
                    className="relative -top-[7%] h-[114%] w-full object-cover object-center will-change-transform"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center"
                  >
                    <Compass className="h-8 w-8 text-[var(--color-bronze,#BF9270)]" />
                    <span className="font-display text-2xl text-[var(--color-brown,#352820)]">
                      Sanctuary Celebration Visual Placeholder
                    </span>
                  </div>
                )}
              </div>

              {/* Subtle warm vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/22 via-transparent to-white/10"
              />
            </div>

            {/* Floating warm GlassPanel note card */}
            <motion.div
              data-reveal-item=""
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="relative z-10 mx-4 -mt-12 sm:mx-0 sm:ml-auto sm:-mt-20 sm:max-w-md lg:-ml-8 lg:mr-6"
            >
              <GlassPanel
                as="aside"
                intensity="strong"
                elevated
                padding="md"
                rounded="xl"
                aria-label="Proposed Sanctuary Vision note card"
                className="border-[var(--glass-border-warm,rgba(191,146,112,0.34))] bg-white/82"
              >
                <div className="mb-3.5 flex items-center justify-between gap-3 border-b border-[var(--color-bronze,#BF9270)]/20 pb-3">
                  <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
                    <HeartHandshake
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                      aria-hidden="true"
                    />
                    <span>Proposed Sanctuary Vision · Editable Copy</span>
                  </span>
                </div>

                <dl className="space-y-3">
                  {CELEBRATION_PILLARS.map((pillar) => (
                    <div key={pillar.label} className="flex flex-col gap-0.5">
                      <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                        {pillar.label}
                      </dt>
                      <dd className="font-display text-lg leading-snug text-[var(--color-brown,#352820)]">
                        {pillar.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </GlassPanel>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default WeddingIntroSection
