import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import galleryTestimonialsData from '@/data/galleryTestimonials.json'
import { cn } from '@/lib/cn'

export type GalleryAspect = 'tall' | 'wide' | 'square'

export interface GalleryPreviewItem {
  id: string
  title: string
  category: string
  image: string
  imageAlt: string
  aspect: GalleryAspect
}

const GALLERY_ITEMS = galleryTestimonialsData.gallery as GalleryPreviewItem[]

const BENTO_SLOT_CLASSES: readonly string[] = [
  'aspect-[4/3] sm:aspect-[16/10] md:col-span-1 md:row-span-2 md:aspect-auto md:h-full lg:col-span-4 lg:row-span-2 lg:aspect-auto lg:h-full',
  'aspect-[4/3] sm:aspect-[16/10] md:col-span-1 md:min-h-[220px] lg:col-span-5 lg:aspect-auto lg:min-h-0 lg:h-full',
  'aspect-[4/3] sm:aspect-[16/10] md:col-span-1 md:min-h-[220px] lg:col-span-3 lg:aspect-auto lg:min-h-0 lg:h-full',
  'aspect-[4/3] sm:aspect-[16/10] md:col-span-1 md:min-h-[220px] lg:col-span-4 lg:aspect-auto lg:min-h-0 lg:h-full',
  'aspect-[4/3] sm:aspect-[16/10] md:col-span-1 md:min-h-[220px] lg:col-span-4 lg:aspect-auto lg:min-h-0 lg:h-full',
]

function getImageDimensions(src: string): { width: number; height: number } {
  if (src.includes('intro-sanctuary')) return { width: 864, height: 1152 }
  if (src.includes('hero-resort') || src.includes('events-pavilion')) {
    return { width: 1344, height: 756 }
  }
  return { width: 1152, height: 864 }
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface GalleryBentoCardProps {
  item: GalleryPreviewItem
  slotClassName: string
  prefersReducedMotion: boolean
}

function GalleryBentoCard({
  item,
  slotClassName,
  prefersReducedMotion,
}: GalleryBentoCardProps) {
  const [isActive, setIsActive] = useState(false)
  const dimensions = getImageDimensions(item.image)

  return (
    <div data-reveal-item className={cn('relative', slotClassName)}>
      <Link
        to="/gallery"
        onMouseEnter={() => setIsActive(true)}
        onMouseLeave={() => setIsActive(false)}
        onFocus={() => setIsActive(true)}
        onBlur={() => setIsActive(false)}
        aria-label={`${item.title} — ${item.category}. View full gallery.`}
        className="group relative block h-full w-full overflow-hidden rounded-3xl border border-white/60 bg-[var(--color-beige,#EDCDBB)]/40 shadow-[0_14px_34px_-14px_rgba(53,40,32,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-ivory,#FFEDDD)]"
      >
        <motion.img
          src={item.image}
          alt={item.imageAlt}
          width={dimensions.width}
          height={dimensions.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
          initial={false}
          animate={{
            scale: isActive && !prefersReducedMotion ? 1.045 : 1,
          }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.65,
            ease: LUXURY_EASE,
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/45 via-[var(--color-brown,#352820)]/10 to-transparent transition-opacity duration-300 group-hover:opacity-90 group-focus-visible:opacity-90"
        />

        <motion.div
          initial={false}
          animate={{
            opacity: prefersReducedMotion ? (isActive ? 1 : 0.92) : isActive ? 1 : 0,
            y: prefersReducedMotion ? 0 : isActive ? 0 : 12,
          }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.34,
            ease: LUXURY_EASE,
          }}
          className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 rounded-2xl border border-white/75 bg-white/75 px-4 py-3 text-[var(--color-brown,#352820)] backdrop-blur-md shadow-[0_12px_28px_-10px_rgba(53,40,32,0.2)] max-md:!opacity-100 max-md:!transform-none"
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
 * Editorial bento gallery preview section showcasing curated property imagery
 * with subtle motion zoom and translucent caption reveal on hover or focus.
 */
export function GalleryPreviewSection() {
  const prefersReducedMotion = Boolean(useReducedMotion())

  return (
    <section
      aria-labelledby="gallery-preview-heading"
      data-reveal-section
      className="py-14 sm:py-20 lg:py-20"
    >
      <Container>
        <div
          data-reveal-item
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <SectionHeading
              headingId="gallery-preview-heading"
              eyebrow="Visual Journal"
              title="Moments Shaped in Light & Stone"
              subtitle="Curated placeholder frames offering a quiet preview across our sunlit residences, thermal sanctuaries, and twilight pavilions."
            />
          </div>

          <div className="shrink-0">
            <Button
              to="/gallery"
              variant="outline"
              size="md"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              Explore Gallery
            </Button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:mt-10 lg:auto-rows-[210px] lg:grid-cols-12 xl:auto-rows-[235px]">
          {GALLERY_ITEMS.map((item, index) => (
            <GalleryBentoCard
              key={item.id}
              item={item}
              slotClassName={BENTO_SLOT_CLASSES[index] ?? 'lg:col-span-4 min-h-[210px]'}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
