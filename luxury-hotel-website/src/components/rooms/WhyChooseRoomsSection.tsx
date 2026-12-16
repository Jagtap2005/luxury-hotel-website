import { motion, useReducedMotion } from 'framer-motion'
import { Compass, Layers, ShieldCheck, Sun, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

export interface WhyChooseRoomsSectionProps {
  className?: string
}

interface SanctuaryPillar {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly badge: string
  readonly icon: LucideIcon
}

const SANCTUARY_PILLARS: readonly SanctuaryPillar[] = [
  {
    id: 'architectural-calm',
    title: 'Architectural Calm',
    description:
      'Placeholder principle highlighting serene spatial proportions, soft natural daylight, and acoustic tranquility throughout every suite.',
    badge: 'Principle 01 · Placeholder',
    icon: Compass,
  },
  {
    id: 'tactile-materials',
    title: 'Tactile Natural Materials',
    description:
      'Placeholder principle showcasing warm limestone finishes, breathable woven linens, and brushed bronze accents crafted to age gracefully.',
    badge: 'Principle 02 · Placeholder',
    icon: Layers,
  },
  {
    id: 'private-outdoor-living',
    title: 'Private Outdoor Living',
    description:
      'Placeholder principle featuring sheltered balconies, garden terraces, or open-air lounges designed for quiet unhurried mornings.',
    badge: 'Principle 03 · Placeholder',
    icon: Sun,
  },
  {
    id: 'attentive-concierge',
    title: 'Attentive Concierge Care',
    description:
      'Placeholder principle outlining bespoke arrival coordination, pillow and comfort preferences, and discreet personalized stay planning.',
    badge: 'Principle 04 · Placeholder',
    icon: ShieldCheck,
  },
] as const

/**
 * Four-pillar editorial section illustrating placeholder sanctuary principles
 * in responsive translucent GlassPanel cards.
 */
export function WhyChooseRoomsSection({ className }: WhyChooseRoomsSectionProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      data-reveal-section=""
      aria-label="Sanctuary living principles"
      className={cn(
        'relative border-t border-[var(--color-bronze,#BF9270)]/15 bg-[var(--color-ivory-soft,#FFF7F0)]/55 py-20 sm:py-24 lg:py-28',
        className,
      )}
    >
      <Container>
        <div data-reveal-item="" className="mb-12 sm:mb-14">
          <SectionHeading
            as="h2"
            align="center"
            eyebrow="Sanctuary Principles · Placeholder"
            title="Why Guests Choose Our Rooms"
            subtitle="Editable sanctuary pillars demonstrating how architectural restraint, tactile craft, and personalized hospitality define every stay."
            className="mx-auto max-w-2xl"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {SANCTUARY_PILLARS.map((pillar) => {
            const IconComponent = pillar.icon

            return (
              <div key={pillar.id} data-reveal-item="" className="h-full">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <GlassPanel
                    as="article"
                    intensity="medium"
                    elevated
                    padding="md"
                    rounded="xl"
                    className="flex h-full flex-col justify-between gap-5 border-[var(--glass-border-warm,rgba(191,146,112,0.28))] hover:border-[var(--color-bronze,#BF9270)]/55"
                  >
                    <div className="flex flex-col gap-4">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory,#FFEDDD)]/85 text-[var(--color-bronze-deep,#8C6447)] shadow-[var(--shadow-soft)]"
                      >
                        <IconComponent className="h-5 w-5" />
                      </span>

                      <h3 className="font-display text-2xl font-normal leading-snug text-[var(--color-brown,#352820)]">
                        {pillar.title}
                      </h3>

                      <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                        {pillar.description}
                      </p>
                    </div>

                    <p className="border-t border-[var(--color-bronze,#BF9270)]/20 pt-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                      {pillar.badge}
                    </p>
                  </GlassPanel>
                </motion.div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default WhyChooseRoomsSection
