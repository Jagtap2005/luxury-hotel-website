import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

export interface ContactCtaSectionProps {
  /** Optional anchor id on the root section. */
  id?: string
  /** Optional additional class names on the root section. */
  className?: string
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Atmospheric twilight closing invitation section for the Contact Us page,
 * pairing `/images/cta-twilight.jpg` (with warm ivory-to-espresso scrim and
 * gradient fallback) with an elevated translucent `GlassPanel` and navigation
 * links to `/rooms` and `/weddings-events`.
 */
export function ContactCtaSection({
  id = 'contact-cta',
  className,
}: ContactCtaSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <section
      id={id}
      aria-labelledby="contact-cta-heading"
      data-reveal-section=""
      className={cn(
        'relative isolate overflow-hidden py-16 sm:py-22 lg:py-24',
        'bg-[linear-gradient(155deg,#FFF7F0_0%,#EDCDBB_46%,#8C6447_82%,#352820_100%)]',
        className,
      )}
    >
      {!imageFailed ? (
        <img
          src="/images/cta-twilight.jpg"
          alt="Warm twilight terrace overlooking calm reflecting water and lantern-lit sanctuary architecture"
          width={1344}
          height={756}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
      ) : null}

      {/* Warm ivory-to-espresso editorial gradient scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[var(--color-ivory,#FFEDDD)]/62 via-[var(--color-brown,#352820)]/45 to-[var(--color-brown,#352820)]/75"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,237,221,0.34)_0%,transparent_66%)]"
      />

      <Container size="narrow">
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
          transition={{ duration: 0.35, ease: LUXURY_EASE }}
          className="mx-auto max-w-3xl"
        >
          <GlassPanel
            intensity="strong"
            padding="lg"
            rounded="xl"
            elevated
            data-reveal-item=""
            className="text-center"
          >
            <span className="inline-flex items-center justify-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-bronze-deep,#8C6447)]">
              <span
                className="h-px w-6 bg-[var(--color-bronze,#BF9270)]/55"
                aria-hidden="true"
              />
              <span>Continue Exploring</span>
              <span
                className="h-px w-6 bg-[var(--color-bronze,#BF9270)]/55"
                aria-hidden="true"
              />
            </span>

            <h2
              id="contact-cta-heading"
              className="mt-4 font-display text-3xl font-normal leading-[1.1] tracking-[-0.015em] text-[var(--color-brown,#352820)] sm:text-4xl lg:text-[2.85rem]"
            >
              Begin Planning Your Stay or Celebration
            </h2>

            <p className="mx-auto mt-4 max-w-xl font-sans text-base leading-relaxed text-[var(--color-brown,#352820)]/82 sm:text-lg">
              Browse serene guest suites or explore bespoke spaces curated for weddings, private
              gatherings, and unforgettable retreats.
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
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
              >
                <Button to="/weddings-events" variant="outline" size="lg">
                  Weddings &amp; Events
                </Button>
              </motion.div>
            </div>
          </GlassPanel>
        </motion.div>
      </Container>
    </section>
  )
}

export default ContactCtaSection
