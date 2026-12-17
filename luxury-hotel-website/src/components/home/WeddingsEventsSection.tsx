import { ArrowUpRight, CalendarHeart } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'

const VENUE_HIGHLIGHTS = [
  'Bespoke Wedding Ceremonies',
  'Private Corporate Retreats',
  'Configurable Dining & Floral Curation',
] as const

/**
 * Cinematic showcase pairing a parallax architectural pavilion image with
 * an elevated translucent GlassPanel for bespoke weddings and private gatherings.
 */
export function WeddingsEventsSection() {
  return (
    <section
      data-reveal-section
      aria-label="Weddings and Private Gatherings"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center lg:grid-cols-12">
          {/* Cinematic Visual Showcase */}
          <div
            data-reveal-item
            className="relative overflow-hidden rounded-3xl border border-white/60 bg-[var(--color-beige,#EDCDBB)]/45 shadow-[var(--shadow-glass)] lg:col-span-8 lg:col-start-1 lg:row-start-1"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/11] lg:aspect-[16/10] lg:min-h-[26rem] xl:min-h-[30rem]">
              <img
                src="/images/events-pavilion.jpg"
                alt="Sunlit architectural glass pavilion prepared for an intimate wedding or private gathering placeholder"
                width={1344}
                height={756}
                loading="lazy"
                decoding="async"
                data-parallax-media
                className="relative -top-[7%] h-[114%] w-full object-cover will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[var(--color-brown,#352820)]/35 via-transparent to-white/15"
              />

              <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/65 bg-white/75 px-3.5 py-1.5 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-[var(--color-brown,#352820)] backdrop-blur-md">
                  <CalendarHeart
                    className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                    aria-hidden="true"
                  />
                  <span>Configurable Venue Showcase</span>
                </span>
              </div>
            </div>
          </div>

          {/* Overlapping Editorial GlassPanel */}
          <div
            data-reveal-item
            className="relative z-10 mx-3 -mt-12 sm:mx-8 sm:-mt-16 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0"
          >
            <GlassPanel
              intensity="strong"
              elevated
              padding="lg"
              rounded="xl"
              className="border-white/80 bg-white/78"
            >
              <SectionHeading
                eyebrow="Weddings & Gatherings"
                title="Celebrations Shaped by Light & Quiet Grace"
                subtitle="An editable venue introduction placeholder for intimate destination weddings, milestone dinners, and executive retreats crafted around tailored hospitality."
              />

              <ul
                aria-label="Configurable event format placeholders"
                className="mt-6 flex flex-wrap gap-2"
              >
                {VENUE_HIGHLIGHTS.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)]/85 px-3.5 py-1.5 font-sans text-xs font-medium tracking-[0.04em] text-[var(--color-brown,#352820)]/85"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-sans text-xs uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                Placeholder copy — configure guest capacities, seasonal menus, and venue briefs
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  to="/weddings-events?intent=plan"
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Plan Your Event
                </Button>
                <Button
                  to="/weddings-events"
                  variant="outline"
                  size="md"
                >
                  Explore Venues
                </Button>
              </div>
            </GlassPanel>
          </div>
        </div>
      </Container>
    </section>
  )
}
