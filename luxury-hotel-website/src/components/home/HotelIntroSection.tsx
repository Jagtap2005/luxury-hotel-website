import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Compass, Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'

interface SanctuaryHighlight {
  readonly label: string
  readonly value: string
}

const SANCTUARY_HIGHLIGHTS: readonly SanctuaryHighlight[] = [
  {
    label: 'Architecture Placeholder',
    value: 'Limestone, Soft Ivory & Warm Bronze Palette',
  },
  {
    label: 'Atmosphere Placeholder',
    value: 'Unrushed Indoor-Outdoor Sanctuary Flow',
  },
  {
    label: 'Editorial Note',
    value: 'Configurable copy — replace with property narrative',
  },
] as const

/**
 * Editorial asymmetric introduction section highlighting the resort's architectural
 * philosophy with parallax-ready visual framing and a floating glass accent card.
 */
export function HotelIntroSection() {
  const shouldReduceMotion = useReducedMotion()
  const [imageError, setImageError] = useState(false)

  return (
    <section
      id="hotel-introduction"
      data-reveal-section
      aria-label="Hotel introduction"
      className="relative scroll-mt-24 py-14 sm:py-20 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Left editorial narrative column */}
          <div className="flex flex-col items-start gap-7 lg:col-span-5">
            <div data-reveal-item>
              <SectionHeading
                as="h2"
                eyebrow="Architectural Sanctuary · Placeholder"
                title="Crafted for Light, Stillness, and Tactile Warmth"
                subtitle="Editable sanctuary introduction placeholder. Present your property's architectural story, coastal or countryside setting, and bespoke approach to quiet hospitality without clutter."
              />
            </div>

            <p
              data-reveal-item
              className="max-w-xl font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base"
            >
              Every surface balances sun-warmed ivory plaster, brushed bronze detailing, and
              translucent glass transitions—inviting guests to slow down from arrival through
              twilight. Replace this editorial paragraph with verified property details.
            </p>

            <div
              data-reveal-item
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Button
                to="/facilities"
                variant="primary"
                size="md"
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                Explore More
              </Button>
              <Button
                to="/gallery"
                variant="outline"
                size="md"
              >
                View Gallery
              </Button>
            </div>
          </div>

          {/* Right asymmetric visual column with parallax media & floating glass card */}
          <div className="relative lg:col-span-7 lg:pl-4">
            <div
              data-reveal-item
              className="relative overflow-hidden rounded-[2rem] border border-[var(--glass-border-warm,rgba(191,146,112,0.28))] bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/70 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/60 shadow-[var(--shadow-soft)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[16/11] lg:max-h-[450px]">
                {!imageError ? (
                  <img
                    src="/images/intro-sanctuary.jpg"
                    alt="Sunlit architectural courtyard placeholder with warm ivory stonework, still water reflection, and natural linen seating"
                    width={864}
                    height={1152}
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
                      Editorial Sanctuary Visual Placeholder
                    </span>
                  </div>
                )}
              </div>

              {/* Subtle warm vignette for legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/20 via-transparent to-white/10"
              />
            </div>

            {/* Floating GlassPanel architectural highlight card */}
            <motion.div
              data-reveal-item
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-4 -mt-10 sm:mx-0 sm:ml-auto sm:-mt-14 sm:max-w-md lg:-ml-8 lg:mr-6"
            >
              <GlassPanel
                as="aside"
                intensity="strong"
                elevated
                padding="md"
                rounded="xl"
                aria-label="Configurable sanctuary highlights placeholder"
                className="border-[var(--glass-border,rgba(255,255,255,0.65))]"
              >
                <div className="mb-3 flex items-center justify-between gap-3 border-b border-[var(--color-bronze,#BF9270)]/20 pb-3">
                  <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--color-bronze,#BF9270)]" aria-hidden="true" />
                    Sanctuary Highlights
                  </span>
                  <span className="rounded-full bg-[var(--color-ivory,#FFEDDD)]/85 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-brown,#352820)]/75">
                    Demo Copy
                  </span>
                </div>

                <dl className="space-y-3">
                  {SANCTUARY_HIGHLIGHTS.map((item) => (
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
