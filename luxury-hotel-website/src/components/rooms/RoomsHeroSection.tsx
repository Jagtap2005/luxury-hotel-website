import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

export interface RoomsHeroSectionProps {
  /** Optional override for the eyebrow pill text. */
  eyebrow?: string
  /** Optional override for the supporting description copy. */
  description?: string
  /** Optional additional class names on the root section. */
  className?: string
}

const PRIMARY_HERO_IMAGE = '/images/rooms-hero.jpg'
const FALLBACK_HERO_IMAGE = '/images/room-horizon-penthouse.jpg'

const DEFAULT_EYEBROW = 'Accommodations · Curated Sanctuary'
const DEFAULT_DESCRIPTION =
  'Editable collection overview placeholder. Discover serene rooms, private garden villas, and sunlit suites shaped by warm ivory tones, tactile linen, and unhurried comfort.'

/**
 * Full-width atmospheric hero for the Rooms & Suites collection page.
 * Uses `[data-rooms-hero-reveal]` hooks for GSAP entrance coordination
 * and smoothly scrolls to `#rooms-catalog` on CTA click.
 */
export function RoomsHeroSection({
  eyebrow = DEFAULT_EYEBROW,
  description = DEFAULT_DESCRIPTION,
  className,
}: RoomsHeroSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imageSrc, setImageSrc] = useState(PRIMARY_HERO_IMAGE)
  const [imageFailed, setImageFailed] = useState(false)

  const handleImageError = () => {
    if (imageSrc === PRIMARY_HERO_IMAGE) {
      setImageSrc(FALLBACK_HERO_IMAGE)
      return
    }
    setImageFailed(true)
  }

  const handleExploreRooms = () => {
    const catalogSection = document.getElementById('rooms-catalog')
    if (!catalogSection) return

    catalogSection.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      aria-labelledby="rooms-hero-heading"
      className={cn(
        'relative isolate flex min-h-dvh w-full items-center overflow-hidden',
        'bg-[linear-gradient(145deg,#FFF7F0_0%,#FFEDDD_42%,#EDCDBB_78%,#D6AE92_100%)]',
        'pt-24 pb-12 sm:pt-28 sm:pb-16',
        className,
      )}
    >
      {/* Atmospheric architectural backdrop with warm gradient fallback */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 78% 30%, rgba(227, 183, 160, 0.55) 0%, rgba(237, 205, 187, 0.35) 40%, rgba(255, 237, 221, 0.88) 76%, #FFF7F0 100%)',
          }}
        />

        {!imageFailed ? (
          <img
            src={imageSrc}
            alt=""
            width={imageSrc === PRIMARY_HERO_IMAGE ? 1344 : 1152}
            height={imageSrc === PRIMARY_HERO_IMAGE ? 756 : 864}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onError={handleImageError}
            className="h-full w-full object-cover object-center"
          />
        ) : null}
      </div>

      {/* Warm ivory-to-espresso editorial overlay for crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: [
            'linear-gradient(108deg, rgba(255, 247, 240, 0.93) 0%, rgba(255, 237, 221, 0.82) 44%, rgba(237, 205, 187, 0.44) 72%, rgba(53, 40, 32, 0.42) 100%)',
            'linear-gradient(180deg, rgba(255, 247, 240, 0.38) 0%, rgba(255, 237, 221, 0.08) 46%, rgba(53, 40, 32, 0.18) 80%, rgba(255, 237, 221, 0.84) 100%)',
          ].join(', '),
        }}
      />

      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-8%] -z-10 h-[28rem] w-[28rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(227, 183, 160, 0.6) 0%, rgba(191, 146, 112, 0.16) 55%, transparent 75%)',
        }}
      />

      <Container className="relative z-10">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Eyebrow Pill */}
          <div data-rooms-hero-reveal="" className="mb-4 inline-flex sm:mb-5">
            <motion.span
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--glass-border-warm)] bg-[var(--glass-bg-ivory)] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-bronze-deep,#8C6447)] shadow-[var(--shadow-soft)] backdrop-blur-md sm:text-xs"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-bronze,#BF9270)]"
              />
              {/* Editable accommodations eyebrow placeholder */}
              <span>{eyebrow}</span>
            </motion.span>
          </div>

          {/* Cormorant Garamond H1 */}
          <h1
            id="rooms-hero-heading"
            data-rooms-hero-reveal=""
            className="font-display text-[clamp(2.15rem,5.2vw,4.65rem)] font-medium leading-[1.04] tracking-[-0.025em] text-[var(--color-brown,#352820)]"
          >
            Find Your Perfect Stay
          </h1>

          {/* Supporting Description (editable placeholder copy) */}
          <p
            data-rooms-hero-reveal=""
            className="mt-4 max-w-xl font-sans text-base font-normal leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:mt-5 sm:text-lg sm:leading-[1.68]"
          >
            {description}
          </p>

          {/* Primary Smooth-Scroll CTA */}
          <div
            data-rooms-hero-reveal=""
            className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7"
          >
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={handleExploreRooms}
                rightIcon={<ArrowDown className="h-4 w-4" />}
              >
                Explore Rooms
              </Button>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default RoomsHeroSection
