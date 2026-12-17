import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, HeartHandshake } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

export interface WeddingHeroSectionProps {
  /** Optional handler triggered when clicking "Plan Your Wedding". Defaults to scrolling to #event-enquiry. */
  onPlanWedding?: () => void
  /** Optional handler triggered when clicking "Explore Venues". Defaults to scrolling to #wedding-venues. */
  onExploreVenues?: () => void
  /** Optional additional class names on the root section. */
  className?: string
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Full-screen romantic luxury hero for the Weddings & Events experience.
 * Coordinates GSAP entrance animations via `[data-wedding-hero-reveal]` while
 * preserving reduced-motion accessibility and warm ivory/espresso legibility.
 */
export function WeddingHeroSection({
  onPlanWedding,
  onExploreVenues,
  className,
}: WeddingHeroSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imageFailed, setImageFailed] = useState(false)

  const handlePlanWedding = () => {
    if (onPlanWedding) {
      onPlanWedding()
      return
    }
    const enquirySection = document.getElementById('event-enquiry')
    enquirySection?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const handleExploreVenues = () => {
    if (onExploreVenues) {
      onExploreVenues()
      return
    }
    const venuesSection = document.getElementById('wedding-venues')
    venuesSection?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      aria-labelledby="wedding-hero-heading"
      className={cn(
        'relative isolate flex min-h-dvh w-full items-center overflow-hidden',
        'bg-[linear-gradient(145deg,var(--color-ivory-soft,#FFF7F0)_0%,var(--color-ivory,#FFEDDD)_42%,var(--color-beige,#EDCDBB)_78%,var(--color-bronze-light,#D6AE92)_100%)]',
        'pt-24 pb-12 sm:pt-28 sm:pb-16',
        className,
      )}
    >
      {/* Background pavilion photography with warm architectural gradient fallback */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 74% 30%, rgba(227, 183, 160, 0.58) 0%, rgba(237, 205, 187, 0.38) 40%, rgba(255, 237, 221, 0.88) 76%, #FFF7F0 100%)',
          }}
        />

        {!imageFailed ? (
          <img
            src="/images/events-pavilion.jpg"
            alt=""
            width={1344}
            height={756}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : null}
      </div>

      {/* Warm ivory-to-espresso editorial veil for romantic contrast & legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: [
            'linear-gradient(108deg, rgba(255, 247, 240, 0.93) 0%, rgba(255, 237, 221, 0.82) 44%, rgba(237, 205, 187, 0.42) 74%, rgba(53, 40, 32, 0.38) 100%)',
            'linear-gradient(180deg, rgba(255, 247, 240, 0.38) 0%, rgba(255, 237, 221, 0.08) 48%, rgba(53, 40, 32, 0.18) 80%, rgba(255, 237, 221, 0.88) 100%)',
          ].join(', '),
        }}
      />

      {/* Soft sunlit radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] -z-10 h-[30rem] w-[30rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(227, 183, 160, 0.65) 0%, rgba(191, 146, 112, 0.2) 55%, transparent 75%)',
        }}
      />

      <Container className="relative z-10">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Eyebrow Pill */}
          <div data-wedding-hero-reveal="" className="mb-4 inline-flex sm:mb-5">
            <motion.span
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--glass-border-warm)] bg-[var(--glass-bg-ivory)] px-4 py-2 text-[11px] font-medium tracking-[0.22em] text-[var(--color-bronze-deep,#8C6447)] uppercase shadow-[var(--shadow-soft)] backdrop-blur-md sm:text-xs"
            >
              <HeartHandshake
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
              />
              <span>Weddings &amp; Milestone Celebrations</span>
            </motion.span>
          </div>

          {/* Primary Cormorant Garamond H1 */}
          <h1
            id="wedding-hero-heading"
            data-wedding-hero-reveal=""
            className="font-display text-[clamp(2.15rem,5.2vw,4.65rem)] leading-[1.03] font-medium tracking-[-0.025em] text-[var(--color-brown,#352820)]"
          >
            Your Forever Begins{' '}
            <span className="italic font-normal text-[var(--color-bronze-deep,#8C6447)]">
              Here
            </span>
          </h1>

          {/* Romantic Lead Tagline */}
          <p
            data-wedding-hero-reveal=""
            className="mt-4 font-display text-xl leading-snug italic text-[var(--color-brown,#352820)]/90 sm:text-2xl"
          >
            An extraordinary setting for an extraordinary love story.
          </p>

          {/* Editable Supporting Paragraph */}
          <p
            data-wedding-hero-reveal=""
            className="mt-3 max-w-xl font-sans text-base leading-relaxed font-normal text-[var(--ink-secondary,#6E5647)] sm:mt-4 sm:text-lg sm:leading-[1.68]"
          >
            From candlelit vows beneath open skies to multi-day family gatherings and bespoke
            executive retreats, shape an unhurried celebration tailored around warmth, architecture,
            and quiet hospitality.
          </p>

          {/* Balanced Dual CTAs */}
          <div
            data-wedding-hero-reveal=""
            className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
            >
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={handlePlanWedding}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Plan Your Wedding
              </Button>
            </motion.div>

            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
            >
              <Button
                type="button"
                variant="glass"
                size="lg"
                onClick={handleExploreVenues}
                rightIcon={<ArrowDown className="h-4 w-4" />}
                className="border-[var(--glass-border-warm)] bg-white/55 hover:bg-white/78"
              >
                Explore Venues
              </Button>
            </motion.div>
          </div>

          {/* Subtle Scroll Cue */}
          <div
            data-wedding-hero-reveal=""
            className="mt-10 hidden items-center gap-3 text-xs tracking-[0.2em] text-[var(--ink-secondary,#6E5647)] uppercase sm:flex"
          >
            <motion.span
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="inline-flex h-7 w-4 items-start justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/55 p-1"
            >
              <span className="h-1.5 w-1 rounded-full bg-[var(--color-bronze,#BF9270)]" />
            </motion.span>
            <span>Scroll to discover proposed venues &amp; celebrations</span>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default WeddingHeroSection
