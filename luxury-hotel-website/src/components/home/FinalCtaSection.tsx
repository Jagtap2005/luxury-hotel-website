import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'

/**
 * Atmospheric twilight closing invitation section with centered elevated glass CTA card.
 */
export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      data-reveal-section
      className="relative isolate overflow-hidden py-20 sm:py-28 lg:py-36"
    >
      <img
        src="/images/cta-twilight.jpg"
        alt="Twilight view across the quiet resort terrace and reflecting water"
        loading="lazy"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[var(--color-ivory,#FFEDDD)]/60 via-[var(--color-brown,#352820)]/45 to-[var(--color-brown,#352820)]/72"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,237,221,0.32)_0%,transparent_65%)]"
      />

      <Container size="narrow">
        <GlassPanel
          intensity="strong"
          padding="lg"
          rounded="xl"
          elevated
          data-reveal-item
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center justify-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-bronze,#BF9270)]">
            <span
              className="h-px w-6 bg-[var(--color-bronze,#BF9270)]/55"
              aria-hidden="true"
            />
            <span>Twilight Invitation</span>
            <span
              className="h-px w-6 bg-[var(--color-bronze,#BF9270)]/55"
              aria-hidden="true"
            />
          </span>

          <h2
            id="final-cta-heading"
            className="mt-4 font-display text-3xl font-normal leading-[1.1] tracking-[-0.015em] text-[var(--color-brown,#352820)] sm:text-4xl lg:text-[2.85rem]"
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
      </Container>
    </section>
  )
}
