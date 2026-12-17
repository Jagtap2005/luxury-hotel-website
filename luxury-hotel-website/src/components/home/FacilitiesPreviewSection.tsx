import { Link } from 'react-router-dom'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import facilitiesPreviewData from '@/data/facilitiesPreview.json'

export interface FacilityPreviewItem {
  id: string
  category: string
  title: string
  description: string
  placeholderNote: string
  image: string
  imageAlt: string
}

const FACILITIES = facilitiesPreviewData as FacilityPreviewItem[]

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const CARD_VARIANTS: Variants = {
  rest: { y: 0 },
  hover: {
    y: -6,
    transition: { duration: 0.45, ease: LUXURY_EASE },
  },
}

const IMAGE_VARIANTS: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.7, ease: LUXURY_EASE },
  },
}

/**
 * Editorial showcase of three configurable luxury amenity placeholders
 * with soft translucent glass caption panels and reduced-motion-safe hover motion.
 */
export function FacilitiesPreviewSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      data-reveal-section
      aria-label="Facilities and Sanctuary Amenities"
      className="relative overflow-hidden border-y border-[var(--color-bronze,#BF9270)]/15 bg-[var(--color-ivory-soft,#FFF7F0)]/60 py-14 sm:py-20 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-white/45 to-transparent"
      />

      <Container className="relative z-10">
        <div
          data-reveal-item
          className="mb-8 flex flex-col gap-6 md:mb-10 md:flex-row md:items-end md:justify-between"
        >
          <SectionHeading
            eyebrow="Sanctuary Amenities"
            title="Rituals of Calm & Craft"
            subtitle="Configurable luxury facility placeholders highlighting thermal wellness, sunlit leisure terraces, and intimate botanical dining."
            className="max-w-2xl"
          />

          <div className="shrink-0">
            <Button
              to="/facilities"
              variant="outline"
              size="md"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              Explore Facilities
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {FACILITIES.map((facility, index) => (
            <div
              key={facility.id}
              data-reveal-item
              className={
                index === 2 ? 'md:col-span-2 lg:col-span-1' : undefined
              }
            >
              <motion.article
                initial="rest"
                animate="rest"
                whileHover={prefersReducedMotion ? undefined : 'hover'}
                whileFocus={prefersReducedMotion ? undefined : 'hover'}
                variants={prefersReducedMotion ? undefined : CARD_VARIANTS}
                className="h-full"
              >
                <Link
                  to="/facilities"
                  aria-label={`${facility.title} — ${facility.placeholderNote}`}
                  className="group relative block h-full overflow-hidden rounded-3xl border border-white/65 bg-[var(--color-beige,#EDCDBB)]/35 shadow-[var(--shadow-soft)] transition-shadow duration-500 hover:shadow-[var(--shadow-glass)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-ivory-soft,#FFF7F0)]"
                >
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[var(--color-beige,#EDCDBB)]/50 sm:aspect-[4/4.3] lg:aspect-[5/5.2]">
                    <motion.img
                      src={facility.image}
                      alt={facility.imageAlt}
                      width={1152}
                      height={864}
                      loading="lazy"
                      decoding="async"
                      variants={prefersReducedMotion ? undefined : IMAGE_VARIANTS}
                      className="h-full w-full object-cover will-change-transform"
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/45 via-[var(--color-brown,#352820)]/10 to-transparent"
                    />

                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                      <span className="inline-flex items-center rounded-full border border-white/60 bg-white/75 px-3 py-1 font-sans text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[var(--color-brown,#352820)] backdrop-blur-md">
                        {facility.category}
                      </span>
                    </div>

                    <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                      <GlassPanel
                        intensity="strong"
                        padding="sm"
                        rounded="lg"
                        className="border-white/75 bg-white/78 backdrop-blur-xl transition-colors duration-300 group-hover:bg-white/88"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-2xl font-normal leading-tight text-[var(--color-brown,#352820)]">
                            {facility.title}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-white/60 text-[var(--color-brown,#352820)] transition-transform duration-300 motion-reduce:transition-none motion-reduce:transform-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>

                        <p className="mt-1.5 line-clamp-2 font-sans text-sm leading-relaxed text-[var(--color-brown,#352820)]/78">
                          {facility.description}
                        </p>

                        <p className="mt-2.5 border-t border-[var(--color-bronze,#BF9270)]/20 pt-2 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                          {facility.placeholderNote}
                        </p>
                      </GlassPanel>
                    </div>
                  </div>
                </Link>
              </motion.article>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
