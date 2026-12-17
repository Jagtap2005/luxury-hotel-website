import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'
import { GALLERY_FILTER_OPTIONS, type GalleryFilterOption } from '@/types/gallery'

export interface GalleryFilterBarProps {
  activeCategory: GalleryFilterOption
  onCategoryChange: (category: GalleryFilterOption) => void
  totalCount: number
  filteredCount: number
  id?: string
  className?: string
}

/**
 * Interactive glassmorphic category filter bar for the Gallery collection.
 */
export function GalleryFilterBar({
  activeCategory,
  onCategoryChange,
  totalCount,
  filteredCount,
  id = 'gallery-collection',
  className,
}: GalleryFilterBarProps) {
  const shouldReduceMotion = useReducedMotion()
  const baseId = useId()
  const categoryGroupLabelId = `${baseId}-category-label`
  const pillLayoutId = `${baseId}-active-category-pill`
  const isFiltered = activeCategory !== 'All'

  return (
    <section
      id={id}
      aria-label="Filter gallery collection by category"
      className={cn('relative z-10 scroll-mt-24 sm:scroll-mt-28', className)}
    >
      <Container>
        <GlassPanel
          intensity="strong"
          elevated
          padding="none"
          rounded="xl"
          className="border-[var(--color-bronze,#BF9270)]/30 p-4 sm:p-6 lg:px-7 lg:py-6"
        >
          <div className="min-w-0">
            <span
              id={categoryGroupLabelId}
              className="mb-3 block font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ink-secondary,#6E5647)]"
            >
              Visual Collection Themes
            </span>

            <div
              role="group"
              aria-labelledby={categoryGroupLabelId}
              className="flex flex-wrap items-center gap-2 sm:gap-2.5"
            >
              {GALLERY_FILTER_OPTIONS.map((category) => {
                const isActive = activeCategory === category

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onCategoryChange(category)}
                    className={cn(
                      'relative inline-flex min-h-11 sm:min-h-10 max-w-full cursor-pointer items-center justify-center rounded-full border px-4 py-2 font-sans text-xs font-medium tracking-[0.06em] transition-colors duration-200 select-none sm:px-4.5 sm:text-[13px]',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-ivory-soft,#FFF7F0)]',
                      isActive
                        ? 'border-transparent text-[var(--color-ivory,#FFEDDD)]'
                        : 'border-[var(--color-bronze,#BF9270)]/30 bg-white/60 text-[var(--color-brown,#352820)] hover:border-[var(--color-bronze,#BF9270)]/60 hover:bg-white/85',
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : pillLayoutId}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[var(--color-brown,#352820)] shadow-[0_8px_20px_-8px_rgba(53,40,32,0.36)]"
                      />
                    ) : null}
                    <span className="relative z-10 whitespace-nowrap">{category}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-5 flex min-h-9 flex-wrap items-center justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4">
            <p
              aria-live="polite"
              aria-atomic="true"
              className="m-0 font-sans text-xs tracking-[0.02em] text-[var(--ink-secondary,#6E5647)] sm:text-sm"
            >
              Showing{' '}
              <span className="font-medium tabular-nums text-[var(--color-brown,#352820)]">
                {filteredCount}
              </span>{' '}
              of{' '}
              <span className="font-medium tabular-nums text-[var(--color-brown,#352820)]">
                {totalCount}
              </span>{' '}
              frames · Illustrative Demo Gallery
            </p>

            {isFiltered ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onCategoryChange('All')}
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              >
                Reset to All
              </Button>
            ) : null}
          </div>
        </GlassPanel>
      </Container>
    </section>
  )
}
