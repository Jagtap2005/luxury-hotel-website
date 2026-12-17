import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ImageIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import weddingsDataJson from '@/data/weddingsData.json'
import { cn } from '@/lib/cn'
import type { EventsGalleryItem, WeddingsData } from '@/types/weddings'

export interface EventsGalleryPreviewSectionProps {
  /** Optional additional class names on the root section. */
  className?: string
}

const WEDDINGS_DATA = weddingsDataJson as WeddingsData
const GALLERY_ITEMS: readonly EventsGalleryItem[] = WEDDINGS_DATA.gallery

const GALLERY_SLOT_CLASSES: readonly string[] = [
  'aspect-[4/3] sm:aspect-[16/10] lg:col-span-4 lg:aspect-auto lg:h-full',
  'aspect-[4/3] sm:aspect-[16/10] lg:col-span-2 lg:aspect-auto lg:h-full',
  'aspect-[4/3] sm:aspect-[16/10] lg:col-span-2 lg:aspect-auto lg:h-full',
  'aspect-[4/3] sm:aspect-[16/10] lg:col-span-4 lg:aspect-auto lg:h-full',
  'aspect-[4/3] sm:aspect-[16/10] lg:col-span-3 lg:aspect-auto lg:h-full',
  'aspect-[4/3] sm:aspect-[16/10] lg:col-span-3 lg:aspect-auto lg:h-full',
]

function getGalleryImageDimensions(src: string): { width: number; height: number } {
  if (src.includes('hero-resort') || src.includes('events-pavilion')) {
    return { width: 1344, height: 756 }
  }
  return { width: 1152, height: 864 }
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface EventsGalleryCardProps {
  readonly item: EventsGalleryItem
  readonly slotClassName: string
  readonly prefersReducedMotion: boolean
}

function EventsGalleryCard({
  item,
  slotClassName,
  prefersReducedMotion,
}: EventsGalleryCardProps) {
  const [isActive, setIsActive] = useState(false)
  const [imageError, setImageError] = useState(false)
  const dimensions = getGalleryImageDimensions(item.image)

  return (
    <div data-reveal-item className={cn('relative', slotClassName)}>
      <Link
        to="/gallery"
        onMouseEnter={() => setIsActive(true)}
        onMouseLeave={() => setIsActive(false)}
        onFocus={() => setIsActive(true)}
        onBlur={() => setIsActive(false)}
        aria-label={`${item.title} — ${item.category}. Explore full gallery.`}
        className="group relative block h-full w-full overflow-hidden rounded-3xl border border-white/65 bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/60 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/45 shadow-[0_14px_34px_-14px_rgba(53,40,32,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-ivory,#FFEDDD)]"
      >
        {!imageError ? (
          <motion.img
            src={item.image}
            alt={item.imageAlt}
            width={dimensions.width}
            height={dimensions.height}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center will-change-transform"
            initial={false}
            animate={{
              scale: isActive && !prefersReducedMotion ? 1.045 : 1,
            }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.65,
              ease: LUXURY_EASE,
            }}
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full min-h-[260px] w-full flex-col items-center justify-center gap-2 p-6 text-center"
          >
            <ImageIcon className="h-7 w-7 text-[var(--color-bronze,#BF9270)]" />
            <span className="font-display text-xl text-[var(--color-brown,#352820)]">
              {item.title}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/45 via-[var(--color-brown,#352820)]/10 to-transparent transition-opacity duration-300 group-hover:opacity-90 group-focus-visible:opacity-90"
        />

        <motion.div
          initial={false}
          animate={{
            opacity: prefersReducedMotion ? (isActive ? 1 : 0.94) : isActive ? 1 : 0,
            y: prefersReducedMotion ? 0 : isActive ? 0 : 12,
          }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.34,
            ease: LUXURY_EASE,
          }}
          className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 rounded-2xl border border-white/75 bg-white/78 px-4 py-3 text-[var(--color-brown,#352820)] shadow-[0_12px_28px_-10px_rgba(53,40,32,0.2)] backdrop-blur-md max-md:!opacity-100 max-md:!transform-none"
        >
          <div className="min-w-0">
            <span className="block font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
              {item.category}
            </span>
            <h3 className="mt-0.5 truncate font-display text-lg font-medium leading-snug text-[var(--color-brown,#352820)] sm:text-xl">
              {item.title}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-ivory-soft,#FFF7F0)]/90 text-[var(--color-brown,#352820)]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </motion.div>
      </Link>
    </div>
  )
}

/**
 * Responsive celebration and tablescape gallery preview reading curated wedding
 * frames from `weddingsData.json` with reduced-motion-safe Framer Motion hover overlays.
 */
export function EventsGalleryPreviewSection({
  className,
}: EventsGalleryPreviewSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())

  return (
    <section
      id="events-gallery-preview"
      data-reveal-section
      aria-labelledby="events-gallery-preview-heading"
      className={cn('relative py-14 sm:py-20 lg:py-20', className)}
    >
      <Container>
        <div
          data-reveal-item
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <SectionHeading
              as="h2"
              headingId="events-gallery-preview-heading"
              eyebrow="Visual Inspiration · Placeholder"
              title="Tablescapes, Lanterns & Sunlit Aisles"
              subtitle="Curated celebration inspiration frames offering a preview across twilight pavilions, botanical courtyards, and candlelit dining settings."
            />
          </div>

          <div className="shrink-0">
            <Button
              to="/gallery"
              variant="outline"
              size="md"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              Explore Full Gallery
            </Button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:mt-10 lg:auto-rows-[210px] lg:grid-cols-6 xl:auto-rows-[230px]">
          {GALLERY_ITEMS.map((item, index) => (
            <EventsGalleryCard
              key={item.id}
              item={item}
              slotClassName={
                GALLERY_SLOT_CLASSES[index] ?? 'lg:col-span-2 min-h-[260px]'
              }
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default EventsGalleryPreviewSection
