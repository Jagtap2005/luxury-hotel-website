import { Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

export interface ContactIntroSectionProps {
  /** Optional anchor id on the root section. */
  id?: string
  /** Optional additional class names on the root section. */
  className?: string
}

interface PlaceholderGuideItem {
  readonly label: string
  readonly value: string
}

const PLACEHOLDER_GUIDE_ITEMS: readonly PlaceholderGuideItem[] = [
  {
    label: 'Contact Channels · Placeholder',
    value: 'Address, phone, concierge email, and hours are editable placeholders',
  },
  {
    label: 'Enquiry Form · Client Demo',
    value: 'Interactive validation and confirmation run locally with no backend storage',
  },
  {
    label: 'Location & Map · Configurable',
    value: 'Map embed and directions links await verified property coordinates',
  },
] as const

/**
 * Editorial introduction for the Contact Us page welcoming guests and clearly
 * noting that contact details below are editable placeholders during development.
 */
export function ContactIntroSection({
  id = 'contact-introduction',
  className,
}: ContactIntroSectionProps) {
  return (
    <section
      id={id}
      data-reveal-section=""
      aria-label="Contact and concierge introduction"
      className={cn('relative scroll-mt-24 py-12 sm:py-16 lg:py-20', className)}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Editorial narrative column */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div data-reveal-item="">
              <SectionHeading
                as="h2"
                eyebrow="Guest Concierge · Editable Copy"
                title="Thoughtful Assistance for Every Stay & Occasion"
                subtitle="Whether you are arranging an unhurried sanctuary retreat, an intimate celebration, or a private gathering, we welcome your questions."
              />
            </div>

            <div
              data-reveal-item=""
              className="max-w-2xl space-y-4 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base"
            >
              <p>
                Our concierge experience is structured to guide guests effortlessly toward room
                reservations, celebration planning, and arrival support—offering one calm place to
                reach the right team.
              </p>
              <p>
                Please note that all contact details, telephone numbers, email addresses, map
                embeds, and social links presented below are editable placeholders during
                development. Replace them with verified property information before launch.
              </p>
            </div>
          </div>

          {/* Refined GlassPanel development notice card */}
          <div data-reveal-item="" className="lg:col-span-5">
            <GlassPanel
              as="aside"
              intensity="medium"
              elevated
              padding="md"
              rounded="xl"
              aria-label="Editable contact placeholder notice"
              className="border-[var(--glass-border-warm,rgba(191,146,112,0.28))]"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-bronze,#BF9270)]/20 pb-3">
                <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
                  <Sparkles
                    className="h-3.5 w-3.5 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  <span>Concierge Overview</span>
                </span>
                <span className="rounded-full bg-[var(--color-ivory,#FFEDDD)]/90 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-brown,#352820)]/75">
                  Editable Placeholders
                </span>
              </div>

              <dl className="space-y-3.5">
                {PLACEHOLDER_GUIDE_ITEMS.map((item) => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                      {item.label}
                    </dt>
                    <dd className="font-display text-lg leading-snug text-[var(--color-brown,#352820)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </GlassPanel>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ContactIntroSection
