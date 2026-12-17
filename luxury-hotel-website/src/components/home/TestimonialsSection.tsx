import { Quote, Star } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import galleryTestimonialsData from '@/data/galleryTestimonials.json'
import { cn } from '@/lib/cn'

export interface TestimonialSample {
  id: string
  demoLabel: string
  guestLabel: string
  stayType: string
  quote: string
  rating: number
}

const TESTIMONIAL_SAMPLES =
  galleryTestimonialsData.testimonials as TestimonialSample[]

/**
 * Editorial guest reflections preview clearly labeled as demo placeholder content.
 */
export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      data-reveal-section
      className="py-14 sm:py-20 lg:py-20"
    >
      <Container>
        <div data-reveal-item className="mx-auto max-w-3xl text-center">
          <SectionHeading
            headingId="testimonials-heading"
            align="center"
            eyebrow="Guest Reflections"
            title="Quiet Impressions of Sanctuary"
            subtitle="Demo notice: The guest reflections below are placeholder sample entries provided to demonstrate editorial layout and typography—not real guest reviews."
          />

          <div className="mt-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-white/60 px-4 py-1.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)] backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-bronze,#BF9270)]"
              />
              Demo Sample Content · Placeholder Quotes
            </span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {TESTIMONIAL_SAMPLES.map((item, index) => (
            <div
              key={item.id}
              data-reveal-item
              className={cn(
                'h-full',
                index === 2 && 'md:col-span-2 lg:col-span-1',
              )}
            >
              <GlassPanel
                as="article"
                intensity="medium"
                padding="md"
                rounded="xl"
                elevated
                className="flex h-full flex-col justify-between gap-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none hover:-translate-y-1 motion-reduce:hover:translate-y-0"
              >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <Quote
                    className="h-7 w-7 shrink-0 text-[var(--color-bronze,#BF9270)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="inline-flex items-center rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-ivory-soft,#FFF7F0)]/90 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                    Demo Sample
                  </span>
                </div>

                <blockquote className="mt-6">
                  <p className="font-display text-xl italic leading-relaxed text-[var(--color-brown,#352820)] sm:text-[1.375rem]">
                    “{item.quote}”
                  </p>
                </blockquote>
              </div>

              <footer className="border-t border-[var(--color-bronze,#BF9270)]/20 pt-5">
                <div
                  className="flex items-center gap-1 text-[var(--color-bronze,#BF9270)]"
                  aria-label={`${item.rating} out of 5 placeholder rating`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-2.5 font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                  {item.guestLabel}
                </p>
                <p className="mt-0.5 font-sans text-xs text-[var(--ink-secondary,#6E5647)]">
                  {item.stayType}
                </p>
                <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                  {item.demoLabel}
                </p>
              </footer>
            </GlassPanel>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
