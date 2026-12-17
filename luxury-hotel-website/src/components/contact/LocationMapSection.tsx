import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Compass, ExternalLink, MapPin, Navigation } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { CONTACT_DATA } from '@/data/contactData'
import { cn } from '@/lib/cn'
import type { ContactLocationConfig } from '@/types/contact'

export interface LocationMapSectionProps {
  /** Configurable location and map settings; defaults to CONTACT_DATA.location. */
  location?: ContactLocationConfig
  /** Optional anchor id for the section. */
  id?: string
  /** Optional additional class names on the root section. */
  className?: string
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Location & Map section pairing a responsive map embed (or glassmorphic
 * architectural placeholder over resort photography when unconfigured) with a
 * location guidance GlassPanel and configurable directions CTA.
 */
export function LocationMapSection({
  location = CONTACT_DATA.location,
  id = 'contact-location',
  className,
}: LocationMapSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imageError, setImageError] = useState(false)

  const headingTitle = location.heading.trim() || 'Find Your Way to Us'
  const mapEmbedUrl = location.mapEmbedUrl.trim()
  const directionsUrl = location.directionsUrl.trim()
  const hasMapEmbed = mapEmbedUrl.length > 0
  const hasDirectionsUrl = directionsUrl.length > 0

  return (
    <section
      id={id}
      data-reveal-section=""
      aria-labelledby={`${id}-heading`}
      className={cn('relative scroll-mt-24 py-14 sm:py-20 lg:py-20', className)}
    >
      <Container>
        <div data-reveal-item="" className="mb-8 sm:mb-10">
          <SectionHeading
            as="h2"
            headingId={`${id}-heading`}
            eyebrow="Location & Arrival"
            title={headingTitle}
            subtitle={location.subtitle}
          />
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Map embed or architectural placeholder visual container */}
          <div data-reveal-item="" className="lg:col-span-7">
            <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[2rem] border border-[var(--glass-border-warm,rgba(191,146,112,0.32))] bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/80 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/70 shadow-[var(--shadow-glass)] sm:min-h-[380px] lg:min-h-[420px]">
              {hasMapEmbed ? (
                <iframe
                  src={mapEmbedUrl}
                  title={`Interactive map for ${location.locationTitle}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full min-h-[320px] w-full flex-1 border-0 sm:min-h-[380px] lg:min-h-[420px]"
                />
              ) : (
                <>
                  {/* Background resort visual with graceful fallback */}
                  <div className="absolute inset-0 overflow-hidden">
                    {!imageError ? (
                      <img
                        src="/images/hero-resort.jpg"
                        alt="Architectural view of the sanctuary exterior framed as a location map placeholder"
                        width={1344}
                        height={756}
                        loading="lazy"
                        decoding="async"
                        data-parallax-media=""
                        onError={() => setImageError(true)}
                        className="h-full w-full scale-[1.04] object-cover object-center will-change-transform"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="h-full w-full bg-gradient-to-br from-[var(--color-beige,#EDCDBB)] via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]"
                      />
                    )}
                  </div>

                  {/* Warm ivory-to-espresso scrim for legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/70 via-[var(--color-brown,#352820)]/32 to-[var(--color-ivory,#FFEDDD)]/35"
                  />

                  {/* Subtle architectural hairline frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-white/35 sm:inset-6"
                  />

                  {/* Top status badge */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 p-5 sm:p-8">
                    <span className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-3.5 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-brown,#352820)] shadow-sm backdrop-blur-md sm:rounded-full sm:px-4 sm:tracking-[0.16em]">
                      <Compass
                        className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                        aria-hidden="true"
                      />
                      <span>Map URL Placeholder — Configure in src/data/contactData.ts</span>
                    </span>
                  </div>

                  {/* Centered glassmorphic emblem */}
                  <div className="relative z-10 flex flex-1 items-center justify-center px-5 pb-7 pt-2 sm:px-10 sm:pb-8">
                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="w-full max-w-md"
                    >
                      <GlassPanel
                        intensity="strong"
                        elevated
                        padding="md"
                        rounded="xl"
                        className="border-white/75 bg-white/78 text-center"
                      >
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-ivory-soft,#FFF7F0)] text-[var(--color-bronze-deep,#8C6447)] shadow-sm">
                          <div className="relative flex items-center justify-center">
                            <MapPin className="h-6 w-6" aria-hidden="true" />
                          </div>
                        </div>

                        <p className="font-display text-2xl leading-snug text-[var(--color-brown,#352820)]">
                          Interactive Map Frame Ready
                        </p>
                        <p className="mt-2 font-sans text-xs leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-sm">
                          No coordinates or map tiles are hardcoded. Add a verified embed URL to{' '}
                          <code className="rounded bg-[var(--color-ivory,#FFEDDD)] px-1.5 py-0.5 font-sans text-[11px] font-medium text-[var(--color-brown,#352820)]">
                            location.mapEmbedUrl
                          </code>{' '}
                          to display a live interactive map.
                        </p>
                      </GlassPanel>
                    </motion.div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Location Information GlassPanel */}
          <div data-reveal-item="" className="lg:col-span-5">
            <GlassPanel
              as="aside"
              intensity="strong"
              elevated
              padding="lg"
              rounded="xl"
              aria-label="Property location and arrival details"
              className="flex h-full flex-col justify-between gap-8 border-[var(--glass-border-warm,rgba(191,146,112,0.34))] bg-white/78"
            >
              <div className="space-y-6">
                <div className="space-y-3 border-b border-[var(--color-bronze,#BF9270)]/20 pb-5">
                  {location.isPlaceholder ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-ivory-soft,#FFF7F0)] px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                      Editable Placeholder
                    </span>
                  ) : null}

                  <h3 className="font-display text-2xl leading-snug text-[var(--color-brown,#352820)] sm:text-3xl">
                    {location.locationTitle}
                  </h3>
                </div>

                <dl className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)] text-[var(--color-bronze-deep,#8C6447)]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                        Property Address
                      </dt>
                      <dd className="font-sans text-sm leading-relaxed text-[var(--color-brown,#352820)] sm:text-base">
                        {location.addressPlaceholder}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)] text-[var(--color-bronze-deep,#8C6447)]">
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                        Arrival &amp; Transfer Guidance
                      </dt>
                      <dd className="font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                        {location.arrivalPlaceholder}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="border-t border-[var(--color-bronze,#BF9270)]/20 pt-6">
                {hasDirectionsUrl ? (
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    fullWidth
                    rightIcon={<ExternalLink className="h-4 w-4" />}
                    onClick={() => window.open(directionsUrl, '_blank', 'noopener,noreferrer')}
                  >
                    Get Directions
                  </Button>
                ) : (
                  <div className="space-y-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="md"
                      fullWidth
                      disabled
                      leftIcon={<Compass className="h-4 w-4" />}
                    >
                      Directions Link Placeholder
                    </Button>
                    <p className="text-center font-sans text-xs text-[var(--ink-secondary,#6E5647)]">
                      Add <code className="font-sans font-medium">directionsUrl</code> in{' '}
                      <code className="font-sans font-medium">src/data/contactData.ts</code> to
                      enable external directions.
                    </p>
                  </div>
                )}
              </div>
            </GlassPanel>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default LocationMapSection
