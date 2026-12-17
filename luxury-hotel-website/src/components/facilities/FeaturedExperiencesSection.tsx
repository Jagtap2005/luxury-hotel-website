import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import facilitiesDataJson from '@/data/facilitiesData.json'
import { cn } from '@/lib/cn'
import type { FacilitiesData, FeaturedExperienceItem } from '@/types/facilities'

export interface FeaturedExperiencesSectionProps {
  /** Optional list of featured experience items. Defaults to data from facilitiesData.json. */
  experiences?: readonly FeaturedExperienceItem[]
  /** Optional additional class names on the root wrapper. */
  className?: string
}

const FACILITIES_DATA = facilitiesDataJson as FacilitiesData
const DEFAULT_EXPERIENCES: readonly FeaturedExperienceItem[] =
  FACILITIES_DATA.featuredExperiences

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface ExperienceMediaFrameProps {
  item: FeaturedExperienceItem
  indexLabel: string
  prefersReducedMotion: boolean
}

function ExperienceMediaFrame({
  item,
  indexLabel,
  prefersReducedMotion,
}: ExperienceMediaFrameProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/75 bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/75 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/60 shadow-[var(--shadow-glass)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[16/11] lg:max-h-[420px]">
        {/* Inner parallax wrapper kept separate from motion.img hover scale to avoid transform conflicts */}
        <div data-parallax-media className="h-full w-full">
          {!imageError ? (
            <motion.img
              src={item.image}
              alt={item.imageAlt}
              width={1152}
              height={864}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.035 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: LUXURY_EASE }}
              className="h-full w-full object-cover object-center will-change-transform motion-reduce:transition-none"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center"
            >
              <Sparkles className="h-7 w-7 text-[var(--color-bronze,#BF9270)]" />
              <span className="font-display text-2xl text-[var(--color-brown,#352820)]">
                {item.title}
              </span>
            </div>
          )}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/28 via-transparent to-white/10"
        />

        <div className="pointer-events-none absolute left-4 top-4 sm:left-5 sm:top-5">
          <span className="inline-flex items-center rounded-full border border-white/75 bg-white/82 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.18em] text-[var(--color-brown,#352820)] backdrop-blur-md">
            {indexLabel}
          </span>
        </div>
      </div>
    </div>
  )
}

interface FeaturedExperienceBandProps {
  item: FeaturedExperienceItem
  index: number
  prefersReducedMotion: boolean
}

function FeaturedExperienceBand({
  item,
  index,
  prefersReducedMotion,
}: FeaturedExperienceBandProps) {
  const isImageRight = item.align === 'image-right'
  const indexLabel = String(index + 1).padStart(2, '0')
  const headingId = `${item.id}-heading`
  const hasHighlights = Boolean(item.highlights && item.highlights.length > 0)

  return (
    <section
      id={item.id}
      data-reveal-section
      aria-labelledby={headingId}
      className={cn(
        'relative scroll-mt-24 overflow-hidden py-14 sm:py-20 lg:py-20',
        isImageRight &&
          'border-y border-[var(--color-bronze,#BF9270)]/15 bg-[var(--color-ivory-soft,#FFF7F0)]/65',
      )}
    >
      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Media column stays first in DOM for clean image-first mobile stacking */}
          <div
            data-reveal-item
            className={cn(
              'lg:col-span-6',
              isImageRight ? 'lg:order-2' : 'lg:order-1',
            )}
          >
            <ExperienceMediaFrame
              item={item}
              indexLabel={indexLabel}
              prefersReducedMotion={prefersReducedMotion}
            />
          </div>

          {/* Editorial GlassPanel column */}
          <motion.div
            data-reveal-item
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className={cn(
              'lg:col-span-6',
              isImageRight ? 'lg:order-1' : 'lg:order-2',
            )}
          >
            <GlassPanel
              intensity="strong"
              elevated
              padding="lg"
              rounded="xl"
              className="border-white/80 bg-white/76"
            >
              <SectionHeading
                as="h2"
                headingId={headingId}
                eyebrow={item.eyebrow}
                title={item.title}
              />

              <p className="mt-5 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base">
                {item.description}
              </p>

              {hasHighlights ? (
                <ul className="mt-6 space-y-3 border-t border-[var(--color-bronze,#BF9270)]/18 pt-5">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-ivory,#FFEDDD)]/85 text-[var(--color-bronze-deep,#8C6447)]"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="font-sans text-sm leading-relaxed text-[var(--color-brown,#352820)]/85">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {item.placeholderNote ? (
                <p className="mt-6 flex items-start gap-2 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4 font-sans text-xs leading-relaxed text-[var(--color-bronze-deep,#8C6447)]">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.placeholderNote}</span>
                </p>
              ) : null}
            </GlassPanel>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

/**
 * Renders the three alternating editorial Featured Experience sections from
 * facilitiesData.json with parallax-ready imagery, glassmorphic detail panels,
 * and clean image-first mobile stacking.
 */
export function FeaturedExperiencesSection({
  experiences = DEFAULT_EXPERIENCES,
  className,
}: FeaturedExperiencesSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())

  return (
    <div className={cn('relative w-full', className)}>
      {experiences.map((item, index) => (
        <FeaturedExperienceBand
          key={item.id}
          item={item}
          index={index}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  )
}

export default FeaturedExperiencesSection
