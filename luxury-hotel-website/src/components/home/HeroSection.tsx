import { useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { SITE_CONFIG } from '@/data/siteConfig'
import { cn } from '@/lib/cn'

export interface HeroSectionProps {
  /** Optional ambient 3D shimmer or atmospheric layer injected by HomePage. */
  ambientLayer?: ReactNode
  /** Optional override for the eyebrow pill text. */
  eyebrow?: string
  /** Optional override for the primary display headline. */
  headline?: ReactNode
  /** Optional override for the supporting description copy. */
  description?: string
  /** Optional additional class names on the root section. */
  className?: string
}

const DEFAULT_EYEBROW = 'Private Sanctuary · Timeless Retreat'
const DEFAULT_DESCRIPTION =
  'An intimate architectural retreat shaped by warm limestone, soft coastal light, and unhurried hospitality—crafted for restorative stays and serene gatherings.'

/**
 * Full-screen cinematic hero for the flagship landing page.
 * Coordinates parallax (`[data-hero-parallax]`) and entrance reveals (`[data-hero-reveal]`)
 * with GSAP while keeping generous lower padding for the overlapping BookingWidget.
 */
export function HeroSection({
  ambientLayer,
  eyebrow,
  headline,
  description = DEFAULT_DESCRIPTION,
  className,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const navigate = useNavigate()
  const [imageFailed, setImageFailed] = useState(false)

  const resolvedEyebrow =
    eyebrow ??
    (SITE_CONFIG.tagline && !SITE_CONFIG.tagline.toLowerCase().includes('placeholder')
      ? SITE_CONFIG.tagline
      : DEFAULT_EYEBROW)

  const handleDiscoverExperiences = () => {
    const introSection = document.getElementById('hotel-introduction')
    if (introSection) {
      introSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      return
    }
    navigate('/facilities')
  }

  return (
    <section
      aria-label="Sanctuary introduction"
      className={cn(
        'relative isolate flex min-h-[78dvh] w-full items-center overflow-hidden lg:min-h-[calc(100dvh-5.5rem)]',
        'bg-[linear-gradient(145deg,var(--color-ivory-soft,#FFF7F0)_0%,var(--color-ivory,#FFEDDD)_42%,var(--color-beige,#EDCDBB)_78%,var(--color-bronze-light,#D6AE92)_100%)]',
        'pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-28 lg:pb-24',
        className,
      )}
    >
      {/* Background visual stack with GSAP parallax target */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <div
          data-hero-parallax=""
          className="absolute -inset-y-10 inset-x-0 will-change-transform"
        >
          {/* Warm architectural gradient fallback when image is loading or unavailable */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 76% 32%, rgba(227, 183, 160, 0.55) 0%, rgba(237, 205, 187, 0.35) 38%, rgba(255, 237, 221, 0.85) 75%, #FFF7F0 100%)',
            }}
          />

          {!imageFailed ? (
            <img
              src="/images/hero-resort.jpg"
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
      </div>

      {/* Dreamy warm ivory-to-espresso editorial veil for high-contrast legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: [
            'linear-gradient(108deg, rgba(255, 247, 240, 0.92) 0%, rgba(255, 237, 221, 0.80) 42%, rgba(237, 205, 187, 0.44) 72%, rgba(53, 40, 32, 0.34) 100%)',
            'linear-gradient(180deg, rgba(255, 247, 240, 0.36) 0%, rgba(255, 237, 221, 0.08) 46%, rgba(53, 40, 32, 0.16) 78%, rgba(255, 237, 221, 0.86) 100%)',
          ].join(', '),
        }}
      />

      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] -z-10 h-[32rem] w-[32rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(227, 183, 160, 0.65) 0%, rgba(191, 146, 112, 0.18) 55%, transparent 75%)',
        }}
      />

      {/* Optional decoupled 3D ambient shimmer slot */}
      {ambientLayer ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {ambientLayer}
        </div>
      ) : null}

      <Container className="relative z-10">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Eyebrow Pill */}
          <div data-hero-reveal="" className="mb-4 inline-flex sm:mb-5">
            <motion.span
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--glass-border-warm)] bg-[var(--glass-bg-ivory)] px-4 py-2 text-[11px] font-medium tracking-[0.22em] text-[var(--color-bronze-deep,#8C6447)] uppercase shadow-[var(--shadow-soft)] backdrop-blur-md sm:text-xs"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-bronze,#BF9270)]"
              />
              {/* Editable sanctuary eyebrow placeholder */}
              <span>{resolvedEyebrow}</span>
            </motion.span>
          </div>

          {/* Primary Display Headline */}
          <h1
            data-hero-reveal=""
            className="font-display text-[clamp(2.15rem,5.2vw,4.65rem)] leading-[1.03] font-medium tracking-[-0.025em] text-[var(--color-brown,#352820)]"
          >
            {headline ?? (
              <>
                Where Quiet Luxury Meets{' '}
                <span className="italic font-normal text-[var(--color-bronze-deep,#8C6447)]">
                  Timeless Serenity
                </span>
              </>
            )}
          </h1>

          {/* Supporting Description */}
          <p
            data-hero-reveal=""
            className="mt-4 max-w-xl font-sans text-base leading-relaxed font-normal text-[var(--ink-secondary,#6E5647)] sm:mt-5 sm:text-lg sm:leading-[1.68]"
          >
            {description}
          </p>

          {/* Balanced Dual CTAs */}
          <div
            data-hero-reveal=""
            className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7 sm:gap-4"
          >
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button
                to="/rooms"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Explore Rooms
              </Button>
            </motion.div>

            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button
                type="button"
                variant="glass"
                size="lg"
                onClick={handleDiscoverExperiences}
                rightIcon={<ArrowDown className="h-4 w-4" />}
                className="border-[var(--glass-border-warm)] bg-white/55 hover:bg-white/75"
              >
                Discover Experiences
              </Button>
            </motion.div>
          </div>

          {/* Subtle scroll-exploration cue kept clear of the lower BookingWidget overlap */}
          <div
            data-hero-reveal=""
            className="mt-6 hidden items-center gap-3 text-xs tracking-[0.2em] text-[var(--ink-secondary,#6E5647)] uppercase sm:mt-7 sm:flex"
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
            <span>Scroll to explore the sanctuary</span>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default HeroSection
