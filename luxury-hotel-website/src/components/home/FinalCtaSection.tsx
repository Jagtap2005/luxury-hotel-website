import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Atmospheric twilight closing invitation section with centered elevated glass CTA card.
 */
export function FinalCtaSection() {
  const prefersReducedMotion = useReducedMotion()
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <section
      aria-labelledby="final-cta-heading"
      data-reveal-section
      className="relative isolate overflow-hidden bg-[linear-gradient(155deg,#FFF7F0_0%,#EDCDBB_46%,#8C6447_82%,#352820_100%)] py-16 sm:py-22 lg:py-24"
    >
      {!imageFailed ? (
        <img
          src="/images/cta-twilight.jpg"
          alt="Twilight view across the quiet resort terrace and reflecting water"
          width={1344}
          height={756}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
      ) : null}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[var(--color-ivory,#FFEDDD)]/60 via-[var(--color-brown,#352820)]/45 to-[var(--color-brown,#352820)]/72"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,237,221,0.32)_0%,transparent_65%)]"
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
            data-reveal-item
            className="text-center"
          >
            <span className="inline-flex items-center justify-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-bronze-deep,#8C6447)]">
              <span
                className="h-px w-4 shrink-0 bg-[var(--color-bronze,#BF9270)]/55 sm:w-6"
                aria-hidden="true"
              />
              <span>Twilight Invitation</span>
              <span
                className="h-px w-4 shrink-0 bg-[var(--color-bronze,#BF9270)]/55 sm:w-6"
                aria-hidden="true"
              />
            </span>

            <h2
              id="final-cta-heading"
              className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-[-0.015em] text-[var(--color-brown,#352820)] sm:text-4xl lg:text-[2.85rem]"
            >
              Reserve Your Season of Stillness
            </h2>

            <p className="mx-auto mt-4 max-w-xl font-sans text-base leading-relaxed text-[var(--color-brown,#352820)]/80 sm:text-lg">
              Whether you seek a sunlit coastal suite or a bespoke private celebration, our
              concierge awaits to shape every quiet detail of your stay.
            </p>

            <div
              data-reveal-item
              className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
            >
              <Button
                to="/rooms"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Discover Your Stay
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Contact Us
              </Button>
            </div>
          </GlassPanel>
        </motion.div>
      </Container>
    </section>
  )
}
