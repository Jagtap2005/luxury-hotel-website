import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import weddingsDataJson from '@/data/weddingsData.json'
import { cn } from '@/lib/cn'
import type { CelebrationExperienceItem, WeddingsData } from '@/types/weddings'

export interface WeddingExperiencesSectionProps {
  /** Optional additional class names on the root section. */
  className?: string
}

const WEDDINGS_DATA = weddingsDataJson as WeddingsData
const EXPERIENCES: readonly CelebrationExperienceItem[] = WEDDINGS_DATA.experiences

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

function getExperienceImageDimensions(src: string): { width: number; height: number } {
  if (src.includes('intro-sanctuary')) return { width: 864, height: 1152 }
  if (src.includes('events-pavilion') || src.includes('cta-twilight')) {
    return { width: 1344, height: 756 }
  }
  return { width: 1152, height: 864 }
}

interface ExperienceImageFrameProps {
  item: CelebrationExperienceItem
  indexLabel: string
  prefersReducedMotion: boolean
  aspectClassName: string
}

function ExperienceImageFrame({
  item,
  indexLabel,
  prefersReducedMotion,
  aspectClassName,
}: ExperienceImageFrameProps) {
  const [imageError, setImageError] = useState(false)
  const dimensions = getExperienceImageDimensions(item.image)

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl border border-white/70 bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/70 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/55 shadow-[var(--shadow-soft)]',
        aspectClassName,
      )}
    >
      {!imageError ? (
        <motion.img
          src={item.image}
          alt={item.imageAlt}
          width={dimensions.width}
          height={dimensions.height}
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.035 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: LUXURY_EASE }}
          className="h-full w-full object-cover object-center will-change-transform"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-center"
        >
          <Sparkles className="h-7 w-7 text-[var(--color-bronze,#BF9270)]" />
          <span className="font-display text-2xl text-[var(--color-brown,#352820)]">
            {item.title}
          </span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/32 via-transparent to-white/10"
      />

      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 sm:left-5 sm:top-5">
        <span className="inline-flex items-center rounded-full border border-white/70 bg-white/78 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.18em] text-[var(--color-brown,#352820)] backdrop-blur-md">
          {indexLabel}
        </span>
      </div>
    </div>
  )
}

interface FeaturedExperienceRowProps {
  item: CelebrationExperienceItem
  indexLabel: string
  prefersReducedMotion: boolean
}

function FeaturedExperienceRow({
  item,
  indexLabel,
  prefersReducedMotion,
}: FeaturedExperienceRowProps) {
  return (
    <article
      data-reveal-item
      className="grid grid-cols-1 items-center lg:grid-cols-12"
    >
      <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
        <ExperienceImageFrame
          item={item}
          indexLabel={indexLabel}
          prefersReducedMotion={prefersReducedMotion}
          aspectClassName="aspect-[4/3] sm:aspect-[16/10]"
        />
      </div>

      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.4, ease: LUXURY_EASE }}
        className="relative z-10 mx-3 -mt-12 sm:mx-8 sm:-mt-16 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0"
      >
        <GlassPanel
          intensity="strong"
          elevated
          padding="lg"
          rounded="xl"
          className="border-white/80 bg-white/78"
        >
          <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
            <span className="h-px w-5 bg-[var(--color-bronze,#BF9270)]/60" aria-hidden="true" />
            <span>{item.category}</span>
          </span>

          <h3 className="mt-3 font-display text-3xl font-medium leading-snug text-[var(--color-brown,#352820)] sm:text-[2.125rem]">
            {item.title}
          </h3>

          <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base">
            {item.description}
          </p>

          <p className="mt-5 flex items-start gap-2 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4 font-sans text-xs leading-relaxed text-[var(--color-bronze-deep,#8C6447)]">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{item.placeholderNote}</span>
          </p>
        </GlassPanel>
      </motion.div>
    </article>
  )
}

interface StaggeredExperienceCardProps {
  item: CelebrationExperienceItem
  indexLabel: string
  staggered: boolean
  prefersReducedMotion: boolean
}

function StaggeredExperienceCard({
  item,
  indexLabel,
  staggered,
  prefersReducedMotion,
}: StaggeredExperienceCardProps) {
  return (
    <div
      data-reveal-item
      className={cn('flex flex-col', staggered && 'md:mt-10 lg:mt-12')}
    >
      <motion.article
        whileHover={prefersReducedMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.4, ease: LUXURY_EASE }}
        className="group flex h-full flex-col"
      >
        <ExperienceImageFrame
          item={item}
          indexLabel={indexLabel}
          prefersReducedMotion={prefersReducedMotion}
          aspectClassName="aspect-[16/11]"
        />

        <div className="relative z-10 mx-3 -mt-12 flex flex-1 flex-col sm:mx-5 sm:-mt-14">
          <GlassPanel
            intensity="strong"
            elevated
            padding="md"
            rounded="xl"
            className="flex flex-1 flex-col justify-between border-white/80 bg-white/82"
          >
            <div>
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
                {item.category}
              </span>

              <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-[var(--color-brown,#352820)] sm:text-[1.75rem]">
                {item.title}
              </h3>

              <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                {item.description}
              </p>
            </div>

            <p className="mt-5 flex items-start gap-2 border-t border-[var(--color-bronze,#BF9270)]/20 pt-3.5 font-sans text-xs leading-relaxed text-[var(--color-bronze-deep,#8C6447)]">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{item.placeholderNote}</span>
            </p>
          </GlassPanel>
        </div>
      </motion.article>
    </div>
  )
}

/**
 * Image-led editorial showcase presenting five configurable wedding and milestone
 * celebration categories with staggered soft glass caption panels.
 */
export function WeddingExperiencesSection({
  className,
}: WeddingExperiencesSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [featuredExperience, ...remainingExperiences] = EXPERIENCES

  return (
    <section
      id="wedding-experiences"
      data-reveal-section
      aria-labelledby="wedding-experiences-heading"
      className={cn(
        'relative overflow-hidden py-14 sm:py-20 lg:py-20',
        className,
      )}
    >
      <Container>
        <div
          data-reveal-item
          className="mb-8 max-w-2xl md:mb-12"
        >
          <SectionHeading
            as="h2"
            headingId="wedding-experiences-heading"
            eyebrow="Celebration Formats · Placeholder"
            title="Every Chapter, Thoughtfully Paced"
            subtitle="Editable celebration format placeholders showcasing how multi-day weddings, engagement rituals, and family gatherings can unfold across the property."
          />
        </div>

        <div className="flex flex-col gap-12 lg:gap-16">
          {featuredExperience ? (
            <FeaturedExperienceRow
              item={featuredExperience}
              indexLabel="01"
              prefersReducedMotion={prefersReducedMotion}
            />
          ) : null}

          {remainingExperiences.length > 0 ? (
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start md:gap-8 lg:gap-10">
              {remainingExperiences.map((item, idx) => (
                <StaggeredExperienceCard
                  key={item.id}
                  item={item}
                  indexLabel={String(idx + 2).padStart(2, '0')}
                  staggered={idx % 2 === 1}
                  prefersReducedMotion={prefersReducedMotion}
                />
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  )
}

export default WeddingExperiencesSection
