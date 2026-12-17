import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

export interface RoomsCtaSectionProps {
  className?: string
}

/**
 * Atmospheric closing booking invitation for the Rooms page, featuring a
 * centered strong GlassPanel with demo reservation and concierge links.
 */
export function RoomsCtaSection({ className }: RoomsCtaSectionProps) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <section
      aria-labelledby="rooms-cta-heading"
      data-reveal-section=""
      className={cn(
        'relative isolate overflow-hidden bg-[linear-gradient(155deg,#FFF7F0_0%,#EDCDBB_55%,#BF9270_100%)] py-16 sm:py-22 lg:py-24',
        className,
      )}
    >
      {!imageFailed ? (
        <img
          src="/images/cta-twilight.jpg"
          alt="Warm twilight terrace overlooking calm water and soft architectural lighting"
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
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[var(--color-ivory,#FFEDDD)]/62 via-[var(--color-brown,#352820)]/45 to-[var(--color-brown,#352820)]/72"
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
          <span className="inline-flex items-center justify-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-bronze-deep,#8C6447)]">
            <span
              className="h-px w-6 bg-[var(--color-bronze,#BF9270)]/55"
              aria-hidden="true"
            />
            <span>Private Stay Arrangements · Demo</span>
            <span
              className="h-px w-6 bg-[var(--color-bronze,#BF9270)]/55"
              aria-hidden="true"
            />
          </span>

          <h2
            id="rooms-cta-heading"
            className="mt-4 font-display text-3xl font-normal leading-[1.1] tracking-[-0.015em] text-[var(--color-brown,#352820)] sm:text-4xl lg:text-[2.75rem]"
          >
            Tailor Your Upcoming Retreat
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-sans text-base leading-relaxed text-[var(--color-brown,#352820)]/80 sm:text-lg">
            Preview the demonstration reservation flow or connect with our placeholder concierge
            team for bespoke suite pairings, extended stays, and arrival preferences.
          </p>

          <div
            data-reveal-item=""
            className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
          >
            <Button
              to="/booking"
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Begin Reservation Demo
            </Button>
            <Button to="/contact" variant="outline" size="lg">
              Speak With Concierge
            </Button>
          </div>
        </GlassPanel>
      </Container>
    </section>
  )
}

export default RoomsCtaSection
