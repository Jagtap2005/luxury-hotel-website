import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Compass,
  Landmark,
  Presentation,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import weddingsDataJson from '@/data/weddingsData.json'
import { cn } from '@/lib/cn'
import type { CorporateFormatItem, WeddingsData } from '@/types/weddings'

export interface CorporateEventsSectionProps {
  /** Optional handler invoked when clicking "Plan Your Corporate Event". Defaults to scrolling to #event-enquiry. */
  onPlanCorporateEvent?: () => void
  /** Optional additional class names for the root section element. */
  className?: string
}

const WEDDINGS_DATA = weddingsDataJson as WeddingsData
const CORPORATE_FORMATS: readonly CorporateFormatItem[] = WEDDINGS_DATA.corporateFormats

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const FORMAT_ICON_MAP: Record<string, LucideIcon> = {
  'corporate-gatherings': Building2,
  'business-meetings': Briefcase,
  conferences: Presentation,
  'private-events': Landmark,
  'professional-celebrations': Award,
}

/**
 * Editorial split showcase presenting configurable corporate event format placeholders
 * on a soft-beige canvas with dark-warm espresso accents, parallax imagery, and
 * reduced-motion-safe interactions.
 */
export function CorporateEventsSection({
  onPlanCorporateEvent,
  className,
}: CorporateEventsSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imageError, setImageError] = useState(false)

  const handlePlanCorporateEvent = () => {
    if (onPlanCorporateEvent) {
      onPlanCorporateEvent()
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
      id="corporate-events"
      data-reveal-section
      aria-label="Corporate Events and Private Gatherings"
      className={cn(
        'relative scroll-mt-24 overflow-hidden border-y border-[var(--color-bronze,#BF9270)]/20',
        'bg-[linear-gradient(155deg,var(--color-ivory-soft,#FFF7F0)_0%,var(--color-peach-warm,#F6DFCE)_48%,var(--color-beige,#EDCDBB)_100%)]',
        'py-14 sm:py-20 lg:py-20',
        className,
      )}
    >
      {/* Ambient soft warm radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[-8%] h-96 w-96 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(191, 146, 112, 0.32) 0%, rgba(227, 183, 160, 0.16) 55%, transparent 75%)',
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Left Column: Architectural Visual + Dark-Warm Editorial Note Card */}
          <div className="relative lg:col-span-5">
            <div
              data-reveal-item
              className="relative overflow-hidden rounded-[2rem] border border-white/65 bg-[var(--color-brown,#352820)]/10 shadow-[var(--shadow-glass)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[16/11] lg:max-h-[450px]">
                {!imageError ? (
                  <img
                    src="/images/intro-sanctuary.jpg"
                    alt="Sunlit architectural courtyard sanctuary configured as a visual placeholder for executive gatherings and private corporate hosting"
                    width={864}
                    height={1152}
                    loading="lazy"
                    decoding="async"
                    data-parallax-media
                    onError={() => setImageError(true)}
                    className="relative -top-[7%] h-[114%] w-full object-cover object-center will-change-transform"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[var(--color-brown-hover,#49372C)] via-[var(--color-brown,#352820)] to-[#241B15] p-8 text-center text-[var(--color-ivory,#FFEDDD)]"
                  >
                    <Compass className="h-8 w-8 text-[var(--color-bronze,#BF9270)]" />
                    <span className="font-display text-2xl">
                      Corporate Sanctuary Visual Placeholder
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/55 via-[var(--color-brown,#352820)]/10 to-white/10"
                />

                <div className="absolute left-4 top-4 sm:left-5 sm:top-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[var(--color-brown,#352820)]/80 px-3.5 py-1.5 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-[var(--color-ivory,#FFEDDD)] backdrop-blur-md">
                    <Sparkles
                      className="h-3.5 w-3.5 text-[var(--color-peach,#E3B7A0)]"
                      aria-hidden="true"
                    />
                    <span>Corporate Hosting · Placeholder</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Dark-warm-accented floating editorial card */}
            <motion.aside
              data-reveal-item
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              aria-label="Configurable corporate hospitality note"
              className="relative z-10 mx-4 -mt-12 rounded-3xl border border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-brown,#352820)]/92 p-6 text-[var(--color-ivory,#FFEDDD)] shadow-[0_20px_50px_-14px_rgba(53,40,32,0.42)] backdrop-blur-xl sm:mx-6 sm:-mt-16 lg:-mr-6 lg:ml-6"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3">
                <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-[var(--color-peach,#E3B7A0)]">
                  Executive Sanctuary Brief
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-ivory,#FFEDDD)]/85">
                  Configurable
                </span>
              </div>

              <p className="mt-3 font-display text-xl leading-snug text-[var(--color-ivory,#FFEDDD)]">
                Discreet residential poise for leadership summits, client dinners, and milestone
                galas.
              </p>

              <p className="mt-2 font-sans text-xs leading-relaxed text-[var(--color-ivory,#FFEDDD)]/75">
                All event formats shown are configurable placeholder concepts—room arrangements,
                hospitality pacing, and bespoke briefs are tailored directly with our events desk.
              </p>
            </motion.aside>
          </div>

          {/* Right Column: Editorial Narrative + 5 Configurable Corporate Formats */}
          <div className="flex flex-col items-start gap-8 lg:col-span-7">
            <div data-reveal-item>
              <SectionHeading
                as="h2"
                eyebrow="Corporate & Private Events"
                title="Executive Gatherings Crafted with Quiet Poise"
                subtitle="Beyond milestone weddings, the sanctuary adapts effortlessly for executive retreats, leadership discussions, and private professional hosting—presented here as configurable format placeholders."
              />
            </div>

            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              {CORPORATE_FORMATS.map((format, index) => {
                const FormatIcon = FORMAT_ICON_MAP[format.id] ?? Briefcase
                const isLastFullSpan =
                  CORPORATE_FORMATS.length % 2 === 1 && index === CORPORATE_FORMATS.length - 1

                return (
                  <motion.div
                    key={format.id}
                    data-reveal-item
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                    transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    className={cn(isLastFullSpan && 'sm:col-span-2')}
                  >
                    <GlassPanel
                      as="article"
                      intensity="strong"
                      padding="sm"
                      rounded="lg"
                      className="h-full border-white/75 bg-white/72 transition-colors duration-300 hover:bg-white/88"
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-brown,#352820)] text-[var(--color-ivory,#FFEDDD)] shadow-sm"
                        >
                          <FormatIcon className="h-4 w-4" />
                        </span>

                        <div className="min-w-0 flex-1">
                          <span className="block font-sans text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
                            {format.category}
                          </span>
                          <h3 className="mt-1 font-display text-2xl font-medium leading-tight text-[var(--color-brown,#352820)]">
                            {format.title}
                          </h3>
                          <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                            {format.description}
                          </p>
                        </div>
                      </div>
                    </GlassPanel>
                  </motion.div>
                )
              })}
            </div>

            <div
              data-reveal-item
              className="flex w-full flex-col items-start justify-between gap-4 border-t border-[var(--color-bronze,#BF9270)]/25 pt-6 sm:flex-row sm:items-center"
            >
              <p className="max-w-md font-sans text-xs leading-relaxed tracking-[0.04em] text-[var(--ink-secondary,#6E5647)]">
                Placeholder format overview — seating layouts, seasonal dining, and custom event
                itineraries are confirmed during your enquiry consultation.
              </p>

              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={handlePlanCorporateEvent}
                rightIcon={<ArrowRight className="h-4 w-4" />}
                className="shrink-0"
              >
                Plan Your Corporate Event
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default CorporateEventsSection
