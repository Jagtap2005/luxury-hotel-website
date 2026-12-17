import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Compass, Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

export interface FacilitiesOverviewSectionProps {
  /** Optional additional class names on the root section. */
  className?: string
}

interface ExperienceNoteItem {
  readonly label: string
  readonly value: string
}

const EXPERIENCE_NOTES: readonly ExperienceNoteItem[] = [
  {
    label: 'Sanctuary Spaces · Placeholder',
    value: 'Wellness, culinary gatherings, poolside leisure, and quiet lounges',
  },
  {
    label: 'Editorial Status · Configurable',
    value: 'Amenity concepts and imagery pending final property verification',
  },
  {
    label: 'Stay Rhythm · Illustrative',
    value: 'Balanced indoor-outdoor pacing from sunlit mornings to twilight',
  },
] as const

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Asymmetric 12-column editorial overview for the Facilities page, pairing
 * configurable amenity placeholder narrative with parallax spa photography
 * and a floating GlassPanel note card.
 */
export function FacilitiesOverviewSection({ className }: FacilitiesOverviewSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imageError, setImageError] = useState(false)

  const handleScrollToShowcase = () => {
    const showcaseEl = document.getElementById('facilities-showcase')
    showcaseEl?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      id="facilities-overview"
      data-reveal-section=""
      aria-label="Facilities and guest experiences overview"
      className={cn('relative scroll-mt-24 py-14 sm:py-20 lg:py-20', className)}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Left editorial narrative column */}
          <div className="flex flex-col items-start gap-7 lg:col-span-5">
            <div data-reveal-item="">
              <SectionHeading
                as="h2"
                eyebrow="Guest Experiences · Configurable Copy"
                title="Everything You Need for an Exceptional Stay"
                subtitle="Explore the spaces and experiences designed to make your visit comfortable, relaxing and memorable."
              />
            </div>

            <div
              data-reveal-item=""
              className="max-w-xl space-y-4 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base"
            >
              <p>
                Every space featured across this page is structured as a configurable amenity
                placeholder—crafted to preview how serene wellness rooms, inviting dining settings,
                and tranquil leisure areas can come together prior to final property verification.
              </p>
              <p>
                Once on-site offerings and operational details are confirmed, this editorial
                narrative, the facility categories below, and accompanying imagery can be updated
                effortlessly to reflect verified resort experiences.
              </p>
            </div>

            <div data-reveal-item="" className="flex flex-wrap items-center gap-4 pt-1">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={handleScrollToShowcase}
                rightIcon={<ArrowDown className="h-4 w-4" />}
              >
                Browse Facility Concepts
              </Button>
              <Button to="/rooms" variant="outline" size="md">
                View Rooms &amp; Suites
              </Button>
            </div>
          </div>

          {/* Right asymmetric visual column with parallax media & floating GlassPanel card */}
          <div className="relative lg:col-span-7 lg:pl-4">
            <div
              data-reveal-item=""
              className="relative overflow-hidden rounded-[2rem] border border-[var(--glass-border-warm,rgba(191,146,112,0.28))] bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/75 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/65 shadow-[var(--shadow-soft)]"
            >
              <div
                className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[16/11] lg:max-h-[450px]"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255, 237, 221, 0.92) 0%, rgba(237, 205, 187, 0.84) 55%, rgba(227, 183, 160, 0.78) 100%)',
                }}
              >
                {!imageError ? (
                  <img
                    src="/images/facility-spa.jpg"
                    alt="Serene spa sanctuary interior with warm natural stone textures, soft daylight, and tranquil lounge seating"
                    width={1152}
                    height={864}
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
                      Guest Sanctuary Visual Placeholder
                    </span>
                  </div>
                )}
              </div>

              {/* Subtle warm vignette for visual depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/20 via-transparent to-white/10"
              />
            </div>

            {/* Floating subtle GlassPanel note card */}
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
                aria-label="Proposed Guest Experiences configurable content note"
                className="border-[var(--glass-border-warm,rgba(191,146,112,0.34))] bg-white/80"
              >
                <div className="mb-3.5 flex items-center justify-between gap-3 border-b border-[var(--color-bronze,#BF9270)]/20 pb-3">
                  <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
                    <Sparkles
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                      aria-hidden="true"
                    />
                    <span>Proposed Guest Experiences · Configurable Content</span>
                  </span>
                </div>

                <dl className="space-y-3">
                  {EXPERIENCE_NOTES.map((item) => (
                    <div key={item.label} className="flex flex-col gap-0.5">
                      <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                        {item.label}
                      </dt>
                      <dd className="font-display text-lg leading-snug text-[var(--color-brown,#352820)]">
                        {item.value}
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

export default FacilitiesOverviewSection
