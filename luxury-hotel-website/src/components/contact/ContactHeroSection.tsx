import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Mail } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

export interface ContactHeroSectionProps {
  /** Optional override for the eyebrow pill text. */
  eyebrow?: string
  /** Optional override for the supporting description copy. */
  description?: string
  /** Optional click handler for the primary CTA. Defaults to smooth-scrolling to `#contact-enquiry`. */
  onSendEnquiry?: () => void
  /** Optional additional class names on the root section. */
  className?: string
}

const HERO_IMAGE_SRC = '/images/intro-sanctuary.jpg'
const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const DEFAULT_EYEBROW = 'Concierge & Reservations · Enquiries'
const DEFAULT_DESCRIPTION =
  "Whether you're planning a relaxing stay, a special celebration or a memorable event, we're here to help."

/**
 * Full-width cinematic hero for the Contact Us page.
 * Coordinates parallax (`[data-contact-hero-parallax]`) and GSAP entrance
 * reveals (`[data-contact-hero-reveal]`), and smoothly scrolls to `#contact-enquiry`.
 */
export function ContactHeroSection({
  eyebrow = DEFAULT_EYEBROW,
  description = DEFAULT_DESCRIPTION,
  onSendEnquiry,
  className,
}: ContactHeroSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imageFailed, setImageFailed] = useState(false)

  const handleSendEnquiry = () => {
    if (onSendEnquiry) {
      onSendEnquiry()
      return
    }

    const enquiryEl = document.getElementById('contact-enquiry')
    if (!enquiryEl) return

    enquiryEl.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      aria-labelledby="contact-hero-heading"
      className={cn(
        'relative isolate flex min-h-dvh w-full items-center overflow-hidden',
        'bg-[linear-gradient(145deg,#FFF7F0_0%,#FFEDDD_42%,#EDCDBB_78%,#D6AE92_100%)]',
        'pt-24 pb-12 sm:pt-28 sm:pb-16',
        className,
      )}
    >
      {/* Background visual stack with GSAP parallax wrapper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <div
          data-contact-hero-parallax=""
          className="absolute -inset-y-10 inset-x-0 will-change-transform"
        >
          {/* Warm editorial gradient fallback when image is loading or unavailable */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 76% 30%, rgba(227, 183, 160, 0.56) 0%, rgba(237, 205, 187, 0.36) 40%, rgba(255, 237, 221, 0.88) 76%, #FFF7F0 100%)',
            }}
          />

          {!imageFailed ? (
            <img
              src={HERO_IMAGE_SRC}
              alt=""
              loading="eager"
              fetchPriority="high"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : null}
        </div>
      </div>

      {/* Warm ivory-to-espresso editorial veil for balanced contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: [
            'linear-gradient(108deg, rgba(255, 247, 240, 0.94) 0%, rgba(255, 237, 221, 0.82) 44%, rgba(237, 205, 187, 0.42) 74%, rgba(53, 40, 32, 0.42) 100%)',
            'linear-gradient(180deg, rgba(255, 247, 240, 0.36) 0%, rgba(255, 237, 221, 0.08) 48%, rgba(53, 40, 32, 0.18) 80%, rgba(255, 237, 221, 0.86) 100%)',
          ].join(', '),
        }}
      />

      {/* Soft sunlit radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-8%] -z-10 h-[28rem] w-[28rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(227, 183, 160, 0.62) 0%, rgba(191, 146, 112, 0.18) 55%, transparent 75%)',
        }}
      />

      <Container className="relative z-10">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Eyebrow Pill */}
          <div data-contact-hero-reveal="" className="mb-4 inline-flex sm:mb-5">
            <motion.span
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--glass-border-warm)] bg-[var(--glass-bg-ivory)] px-4 py-2 text-[11px] font-medium tracking-[0.22em] text-[var(--color-bronze-deep,#8C6447)] uppercase shadow-[var(--shadow-soft)] backdrop-blur-md sm:text-xs"
            >
              <Mail
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
              />
              <span>{eyebrow}</span>
            </motion.span>
          </div>

          {/* Primary Cormorant Garamond H1 */}
          <h1
            id="contact-hero-heading"
            data-contact-hero-reveal=""
            className="font-display text-[clamp(2.15rem,5.2vw,4.65rem)] leading-[1.04] font-medium tracking-[-0.025em] text-[var(--color-brown,#352820)]"
          >
            We&apos;d Love to Hear From You
          </h1>

          {/* Supporting Editorial Copy */}
          <p
            data-contact-hero-reveal=""
            className="mt-4 max-w-xl font-sans text-base leading-relaxed font-normal text-[var(--ink-secondary,#6E5647)] sm:mt-5 sm:text-lg sm:leading-[1.68]"
          >
            {description}
          </p>

          {/* Smooth Scroll-to-Enquiry CTA */}
          <div
            data-contact-hero-reveal=""
            className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7"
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
                onClick={handleSendEnquiry}
                rightIcon={<ArrowDown className="h-4 w-4" />}
              >
                Send an Enquiry
              </Button>
            </motion.div>
          </div>

          {/* Subtle Scroll Cue */}
          <div
            data-contact-hero-reveal=""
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
            <span>Scroll to view concierge channels &amp; enquiry form</span>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ContactHeroSection
