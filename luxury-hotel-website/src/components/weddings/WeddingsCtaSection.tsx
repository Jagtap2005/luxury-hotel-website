import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

export interface WeddingsCtaSectionProps {
  /** Optional handler triggered when clicking "Begin Your Enquiry". Defaults to scrolling to #event-enquiry. */
  onStartEnquiry?: () => void
  /** Optional additional class names on the root section. */
  className?: string
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Atmospheric twilight closing invitation section for the Weddings & Events page,
 * pairing `/images/cta-twilight.jpg` with an elevated translucent `GlassPanel`.
 */
export function WeddingsCtaSection({
  onStartEnquiry,
  className,
}: WeddingsCtaSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imageFailed, setImageFailed] = useState(false)

  const handleStartEnquiry = () => {
    if (onStartEnquiry) {
      onStartEnquiry()
      return
    }
    const enquirySection = document.getElementById('event-enquiry')
    enquirySection?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      aria-labelledby="weddings-cta-heading"
      data-reveal-section=""
      className={cn(
        'relative isolate overflow-hidden py-16 sm:py-22 lg:py-24',
        'bg-[linear-gradient(155deg,#FFEDDD_0%,#EDCDBB_45%,#6E5647_82%,#352820_100%)]',
        className,
      )}
    >
      {!imageFailed ? (
        <img
          src="/images/cta-twilight.jpg"
          alt="Twilight reflections across the quiet sanctuary terrace prepared for an evening celebration"
          width={1344}
          height={756}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
      ) : null}

      {/* Warm twilight veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[var(--color-ivory,#FFEDDD)]/62 via-[var(--color-brown,#352820)]/45 to-[var(--color-brown,#352820)]/75"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,237,221,0.34)_0%,transparent_66%)]"
      />

      <Container size="narrow">
        <GlassPanel
          intensity="strong"
          padding="lg"
          rounded="xl"
          elevated
          data-reveal-item=""
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center justify-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)] sm:tracking-[0.22em]">
            <span
              className="h-px w-4 shrink-0 bg-[var(--color-bronze,#BF9270)]/55 sm:w-6"
              aria-hidden="true"
            />
            <span>Begin the Conversation</span>
            <span
              className="h-px w-4 shrink-0 bg-[var(--color-bronze,#BF9270)]/55 sm:w-6"
              aria-hidden="true"
            />
          </span>

          <h2
            id="weddings-cta-heading"
            className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-[-0.015em] text-[var(--color-brown,#352820)] sm:text-4xl lg:text-[2.85rem]"
          >
            Gather Everyone Who Matters Most
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-sans text-base leading-relaxed text-[var(--color-brown,#352820)]/82 sm:text-lg">
            Whether envisioning an intimate vow renewal, a joyous multi-day wedding weekend, or a
            private twilight reception, share your preferred dates and vision to explore a bespoke
            celebration concept.
          </p>

          <div
            data-reveal-item=""
            className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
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
                onClick={handleStartEnquiry}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Begin Your Enquiry
              </Button>
            </motion.div>

            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
            >
              <Button to="/rooms" variant="outline" size="lg">
                Explore Guest Suites
              </Button>
            </motion.div>
          </div>
        </GlassPanel>
      </Container>
    </section>
  )
}

export default WeddingsCtaSection
