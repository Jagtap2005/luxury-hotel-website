import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Camera,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Share2,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { CONTACT_DATA } from '@/data/contactData'
import { cn } from '@/lib/cn'
import type { ContactInfoCardItem, ContactSocialItem } from '@/types/contact'

export interface ContactInfoSectionProps {
  /** Optional additional class names on the root section. */
  className?: string
}

const INFO_CARD_ICONS: Record<ContactInfoCardItem['id'], LucideIcon> = {
  address: MapPin,
  phone: Phone,
  email: Mail,
  hours: Clock,
}

const SOCIAL_ICONS: Record<ContactSocialItem['id'], LucideIcon> = {
  instagram: Camera,
  facebook: Share2,
  journal: Globe,
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Configurable concierge contact cards (address, telephone, email, hours) and
 * social media channel strip rendered with translucent ivory GlassPanel surfaces.
 */
export function ContactInfoSection({ className }: ContactInfoSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const hasPlaceholderSocials = CONTACT_DATA.socials.some((item) => item.isPlaceholder)

  return (
    <section
      id="contact-info"
      data-reveal-section=""
      aria-label="Property contact details and social channels"
      className={cn('relative py-14 sm:py-16 lg:py-20', className)}
    >
      <Container>
        <div data-reveal-item="" className="mb-8 sm:mb-10">
          <SectionHeading
            as="h2"
            align="center"
            eyebrow="Direct Channels · Configurable Details"
            title="Concierge & Property Contacts"
            subtitle="Explore direct ways to reach our guest relations team. All contact cards and social links below use clearly marked editable placeholders until verified property details are configured."
            className="mx-auto max-w-2xl"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {CONTACT_DATA.infoCards.map((item) => {
            const IconComponent = INFO_CARD_ICONS[item.id]

            return (
              <div key={item.id} data-reveal-item="" className="h-full">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="h-full"
                >
                  <GlassPanel
                    as="article"
                    intensity="strong"
                    elevated
                    padding="md"
                    rounded="xl"
                    className="flex h-full flex-col justify-between gap-5 border-[var(--glass-border-warm,rgba(191,146,112,0.3))] bg-white/75 hover:border-[var(--color-bronze,#BF9270)]/55"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory,#FFEDDD)]/90 text-[var(--color-bronze-deep,#8C6447)] shadow-[var(--shadow-soft)]"
                        >
                          <IconComponent className="h-5 w-5" />
                        </span>

                        {item.isPlaceholder ? (
                          <span className="rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)]/95 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                            Editable Placeholder
                          </span>
                        ) : null}
                      </div>

                      <div>
                        <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
                          {item.label}
                        </h3>

                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-1 inline-flex min-h-11 items-center py-1 [overflow-wrap:anywhere] font-display text-xl font-normal leading-snug text-[var(--color-brown,#352820)] underline decoration-[var(--color-bronze,#BF9270)]/45 underline-offset-4 transition-colors duration-200 hover:text-[var(--color-bronze-deep,#8C6447)] hover:decoration-[var(--color-bronze-deep,#8C6447)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-deep,#8C6447)] motion-reduce:transition-none"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-2 font-display text-xl font-normal leading-snug text-[var(--color-brown,#352820)]">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="border-t border-[var(--color-bronze,#BF9270)]/20 pt-3.5 font-sans text-xs leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                      {item.helperText}
                    </p>
                  </GlassPanel>
                </motion.div>
              </div>
            )
          })}
        </div>

        <div data-reveal-item="" className="mt-8 sm:mt-10">
          <GlassPanel
            as="div"
            intensity="medium"
            elevated
            padding="md"
            rounded="xl"
            className="flex flex-col items-start justify-between gap-5 border-[var(--glass-border-warm,rgba(191,146,112,0.3))] bg-white/65 lg:flex-row lg:items-center"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
                  Social &amp; Editorial Channels
                </span>
                {hasPlaceholderSocials ? (
                  <span className="rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)]/95 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze-deep,#8C6447)]">
                    Editable Placeholder
                  </span>
                ) : null}
              </div>
              <p className="font-sans text-sm text-[var(--ink-secondary,#6E5647)]">
                Connect with our sanctuary updates and journal — replace placeholder links in site configuration prior to launch.
              </p>
            </div>

            <nav aria-label="Property social media links" className="w-full lg:w-auto">
              <ul className="flex flex-wrap items-center gap-3">
                {CONTACT_DATA.socials.map((social) => {
                  const SocialIcon = SOCIAL_ICONS[social.id] ?? Globe
                  const isExternal = /^https?:\/\//i.test(social.href)
                  const isPlaceholderHref = social.href.startsWith('#')

                  return (
                    <li key={social.id}>
                      <motion.a
                        href={social.href}
                        aria-label={
                          isPlaceholderHref
                            ? `${social.ariaLabel} (placeholder link — not yet configured)`
                            : social.ariaLabel
                        }
                        aria-disabled={isPlaceholderHref || undefined}
                        title={
                          isPlaceholderHref
                            ? `${social.label} — Editable Placeholder (configure URL in siteConfig.ts)`
                            : social.label
                        }
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        onClick={isPlaceholderHref ? (event) => event.preventDefault() : undefined}
                        whileHover={
                          prefersReducedMotion || isPlaceholderHref ? undefined : { y: -2 }
                        }
                        transition={{ duration: 0.25, ease: LUXURY_EASE }}
                        className={cn(
                          'inline-flex min-h-11 items-center gap-2.5 rounded-full px-4 py-2.5',
                          'border border-[var(--color-bronze,#BF9270)]/35 bg-white/75',
                          'font-sans text-xs font-medium tracking-[0.06em] text-[var(--color-brown,#352820)]',
                          'shadow-[var(--shadow-soft)] transition-colors duration-200 motion-reduce:transition-none',
                          isPlaceholderHref
                            ? 'cursor-default opacity-85'
                            : 'hover:border-[var(--color-bronze-deep,#8C6447)]/60 hover:bg-white/95 hover:text-[var(--color-bronze-deep,#8C6447)]',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-deep,#8C6447)]',
                        )}
                      >
                        <SocialIcon
                          className="h-4 w-4 shrink-0 text-[var(--color-bronze,#BF9270)]"
                          aria-hidden="true"
                        />
                        <span>{social.label}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]/75"
                          aria-hidden="true"
                        />
                      </motion.a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </GlassPanel>
        </div>
      </Container>
    </section>
  )
}

export default ContactInfoSection
