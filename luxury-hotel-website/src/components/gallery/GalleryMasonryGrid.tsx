import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ImageIcon, Maximize2 } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'
import type { GalleryImageItem, GalleryLayoutSpan } from '@/types/gallery'

export interface GalleryMasonryGridProps {
  /** Filtered gallery image items to display in the editorial masonry grid. */
  items: readonly GalleryImageItem[]
  /** Callback invoked with the clicked item's index in `items`. */
  onSelectImage: (index: number) => void
  /** Optional additional class names on the root section. */
  className?: string
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const SPAN_CLASSES: Record<GalleryLayoutSpan, string> = {
  featured:
    'aspect-[16/10] min-h-[240px] md:col-span-2 md:aspect-[16/9] md:min-h-[320px] lg:col-span-4 lg:row-span-2 lg:aspect-auto lg:min-h-0 lg:h-full',
  wide:
    'aspect-[16/10] min-h-[220px] md:col-span-2 md:aspect-[16/9] md:min-h-[260px] lg:col-span-4 lg:aspect-auto lg:min-h-0 lg:h-full',
  tall:
    'aspect-[4/5] min-h-[320px] md:col-span-1 md:aspect-[4/3] md:min-h-[260px] lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-0 lg:h-full',
  standard:
    'aspect-[4/3] min-h-[240px] md:col-span-1 md:aspect-[4/3] md:min-h-[260px] lg:col-span-2 lg:aspect-auto lg:min-h-0 lg:h-full',
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/cta-twilight.jpg': { width: 1344, height: 756 },
  '/images/events-pavilion.jpg': { width: 1344, height: 756 },
  '/images/hero-resort.jpg': { width: 1344, height: 756 },
  '/images/rooms-hero.jpg': { width: 1344, height: 756 },
  '/images/intro-sanctuary.jpg': { width: 864, height: 1152 },
}

function getGalleryImageDimensions(src: string): { width: number; height: number } {
  return IMAGE_DIMENSIONS[src] ?? { width: 1152, height: 864 }
}

function getUniformTileClass(count: number, index: number): string {
  if (count === 1) {
    return 'aspect-[16/10] min-h-[260px]'
  }
  if (count === 3 && index === 2) {
    return 'aspect-[4/3] min-h-[260px] md:col-span-2 md:aspect-[16/9] lg:col-span-1 lg:aspect-[4/3]'
  }
  if (count === 4) {
    return 'aspect-[16/10] min-h-[240px]'
  }
  return 'aspect-[4/3] sm:aspect-[16/11] min-h-[260px]'
}

function getUniformGridClass(count: number): string {
  if (count === 1) {
    return 'mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:gap-5'
  }
  if (count === 3) {
    return 'grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3'
  }
  return 'grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2'
}

interface GalleryMasonryTileProps {
  readonly item: GalleryImageItem
  readonly index: number
  readonly prefersReducedMotion: boolean
  readonly onSelect: (index: number) => void
}

function GalleryMasonryTile({
  item,
  index,
  prefersReducedMotion,
  onSelect,
}: GalleryMasonryTileProps) {
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)
  const imageError = failedImageSrc === item.image
  const imageDimensions = getGalleryImageDimensions(item.image)

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`Open ${item.title} (${item.category}) in full-screen viewer`}
      className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-3xl border border-white/65 bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/75 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/65 text-left shadow-[0_14px_34px_-14px_rgba(53,40,32,0.16)] transition-shadow duration-300 hover:shadow-[0_22px_44px_-14px_rgba(53,40,32,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-ivory,#FFEDDD)] motion-reduce:transition-none"
    >
      {!imageError ? (
        <img
          src={item.image}
          alt={item.alt}
          width={imageDimensions.width}
          height={imageDimensions.height}
          loading="lazy"
          decoding="async"
          onError={() => setFailedImageSrc(item.image)}
          className={cn(
            'h-full w-full object-cover object-center motion-reduce:transition-none motion-reduce:transform-none',
            !prefersReducedMotion &&
              'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.04] group-focus-visible:scale-[1.04]',
          )}
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--color-beige,#EDCDBB)] via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)] p-6 text-center"
        >
          <ImageIcon className="h-7 w-7 text-[var(--color-bronze,#BF9270)]" />
          <span className="font-display text-xl font-medium text-[var(--color-brown,#352820)]">
            {item.title}
          </span>
          <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
            {item.category}
          </span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/55 via-[var(--color-brown,#352820)]/12 to-transparent transition-opacity duration-300 group-hover:opacity-95 group-focus-visible:opacity-95"
      />

      <div
        className={cn(
          'pointer-events-none absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-3 rounded-2xl border border-white/75 bg-white/78 px-4 py-3 text-[var(--color-brown,#352820)] shadow-[0_12px_28px_-10px_rgba(53,40,32,0.22)] backdrop-blur-md transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-x-4 sm:bottom-4',
          prefersReducedMotion
            ? 'translate-y-0 opacity-95 group-hover:opacity-100 group-focus-visible:opacity-100'
            : 'translate-y-0 opacity-100 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100',
        )}
      >
        <div className="min-w-0">
          <span className="block truncate font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
            {item.category}
          </span>
          <h3 className="mt-0.5 truncate font-display text-lg font-medium leading-snug text-[var(--color-brown,#352820)] sm:text-xl">
            {item.title}
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-ivory-soft,#FFF7F0)]/90 text-[var(--color-brown,#352820)] transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  )
}

/**
 * Responsive editorial bento/masonry photography grid with aspect-locked
 * zero-CLS tiles, lazy loading, warm gradient image fallbacks, and
 * reduced-motion-safe Framer Motion layout transitions.
 */
export function GalleryMasonryGrid({
  items,
  onSelectImage,
  className,
}: GalleryMasonryGridProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const isFilteredUniform = items.length > 0 && items.length <= 4

  return (
    <section
      aria-labelledby="gallery-collection-heading"
      className={cn('relative py-8 sm:py-10 lg:py-12', className)}
    >
      <Container>
        <h2 id="gallery-collection-heading" className="sr-only">
          Curated Visual Gallery
        </h2>
        {items.length === 0 ? (
          <GlassPanel
            intensity="medium"
            elevated
            padding="lg"
            rounded="xl"
            className="mx-auto max-w-2xl border-[var(--glass-border-warm,rgba(191,146,112,0.28))] text-center"
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)] text-[var(--color-bronze-deep,#8C6447)]">
              <ImageIcon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-medium text-[var(--color-brown,#352820)] sm:text-3xl">
              No Frames in This Collection View
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base">
              Select another visual theme or reset the category filter to view all illustrative
              gallery frames.
            </p>
          </GlassPanel>
        ) : (
          <div
            className={cn(
              'relative',
              isFilteredUniform
                ? getUniformGridClass(items.length)
                : 'grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-flow-dense lg:grid-cols-6 lg:auto-rows-[210px] xl:auto-rows-[225px]',
            )}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.36,
                    ease: LUXURY_EASE,
                  }}
                  className={cn(
                    'relative min-w-0',
                    isFilteredUniform
                      ? getUniformTileClass(items.length, index)
                      : SPAN_CLASSES[item.span],
                  )}
                >
                  <GalleryMasonryTile
                    item={item}
                    index={index}
                    prefersReducedMotion={prefersReducedMotion}
                    onSelect={onSelectImage}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </Container>
    </section>
  )
}

export default GalleryMasonryGrid
