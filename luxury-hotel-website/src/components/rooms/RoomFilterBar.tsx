import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpDown, ChevronDown, RotateCcw, Users } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'
import type { RoomCategory, RoomSortOption } from '@/types/room'

export interface RoomFilterBarProps {
  selectedCategory: RoomCategory | 'All'
  onCategoryChange: (category: RoomCategory | 'All') => void
  minGuests: number
  onMinGuestsChange: (guests: number) => void
  sortBy: RoomSortOption
  onSortChange: (sort: RoomSortOption) => void
  totalCount: number
  filteredCount: number
  hasActiveFilters: boolean
  onClearFilters: () => void
  id?: string
  className?: string
}

interface CategoryOption {
  readonly label: string
  readonly value: RoomCategory | 'All'
}

const CATEGORY_OPTIONS: readonly CategoryOption[] = [
  { label: 'All Rooms', value: 'All' },
  { label: 'Deluxe Room', value: 'Deluxe Room' },
  { label: 'Premium Room', value: 'Premium Room' },
  { label: 'Executive Suite', value: 'Executive Suite' },
  { label: 'Luxury Suite', value: 'Luxury Suite' },
]

const GUEST_CAPACITY_OPTIONS: readonly { readonly label: string; readonly value: number }[] = [
  { label: 'Any Guests', value: 0 },
  { label: '2+ Guests', value: 2 },
  { label: '3+ Guests', value: 3 },
  { label: '4+ Guests', value: 4 },
]

const SORT_OPTIONS: readonly { readonly label: string; readonly value: RoomSortOption }[] = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
]

/**
 * Interactive glassmorphic filter and sort control bar for the Rooms & Suites catalog.
 */
export function RoomFilterBar({
  selectedCategory,
  onCategoryChange,
  minGuests,
  onMinGuestsChange,
  sortBy,
  onSortChange,
  totalCount,
  filteredCount,
  hasActiveFilters,
  onClearFilters,
  id = 'rooms-catalog',
  className,
}: RoomFilterBarProps) {
  const shouldReduceMotion = useReducedMotion()
  const baseId = useId()
  const categoryGroupLabelId = `${baseId}-category-label`
  const guestsSelectId = `${baseId}-guests`
  const sortSelectId = `${baseId}-sort`
  const pillLayoutId = `${baseId}-active-category-pill`

  return (
    <section
      id={id}
      aria-label="Filter and sort accommodations"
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
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between xl:gap-6">
            {/* Category filter pills */}
            <div className="min-w-0 flex-1">
              <span
                id={categoryGroupLabelId}
                className="mb-2.5 block font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ink-secondary,#6E5647)]"
              >
                Accommodation Category
              </span>

              <div
                role="group"
                aria-labelledby={categoryGroupLabelId}
                className="flex flex-wrap items-center gap-2"
              >
                {CATEGORY_OPTIONS.map((option) => {
                  const isActive = selectedCategory === option.value

                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onCategoryChange(option.value)}
                      className={cn(
                        'relative inline-flex min-h-11 sm:min-h-10 cursor-pointer items-center justify-center rounded-full border px-4 py-2 font-sans text-xs font-medium tracking-[0.06em] transition-colors duration-200 select-none sm:text-[13px]',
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
                      <span className="relative z-10 whitespace-nowrap">{option.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Guest capacity & price sorting controls */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:shrink-0 xl:grid-cols-[minmax(10.5rem,auto)_minmax(12.5rem,auto)]">
              {/* Guest capacity selector */}
              <div className="min-w-0">
                <label
                  htmlFor={guestsSelectId}
                  className="mb-1.5 flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                >
                  <Users
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                    aria-hidden="true"
                  />
                  <span>Guests</span>
                </label>

                <div className="relative">
                  <Users
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-bronze-deep,#8C6447)]"
                    aria-hidden="true"
                  />
                  <select
                    id={guestsSelectId}
                    value={minGuests}
                    onChange={(event) => onMinGuestsChange(Number(event.target.value))}
                    className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-[var(--color-bronze,#BF9270)]/35 bg-white/75 py-2 pr-9 pl-10 font-sans text-sm font-medium text-[var(--color-brown,#352820)] transition-colors duration-200 hover:border-[var(--color-bronze,#BF9270)]/65 focus-visible:border-[var(--color-bronze-deep,#8C6447)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-ivory-soft,#FFF7F0)]"
                  >
                    {GUEST_CAPACITY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[var(--ink-secondary,#6E5647)]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Price sorting selector */}
              <div className="min-w-0">
                <label
                  htmlFor={sortSelectId}
                  className="mb-1.5 flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                >
                  <ArrowUpDown
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                    aria-hidden="true"
                  />
                  <span>Sort By</span>
                </label>

                <div className="relative">
                  <ArrowUpDown
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-bronze-deep,#8C6447)]"
                    aria-hidden="true"
                  />
                  <select
                    id={sortSelectId}
                    value={sortBy}
                    onChange={(event) => onSortChange(event.target.value as RoomSortOption)}
                    className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-[var(--color-bronze,#BF9270)]/35 bg-white/75 py-2 pr-9 pl-10 font-sans text-sm font-medium text-[var(--color-brown,#352820)] transition-colors duration-200 hover:border-[var(--color-bronze,#BF9270)]/65 focus-visible:border-[var(--color-bronze-deep,#8C6447)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-ivory-soft,#FFF7F0)]"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[var(--ink-secondary,#6E5647)]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Live result count & clear filters bar */}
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
              accommodations · Demo rates
            </p>

            {hasActiveFilters ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClearFilters}
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              >
                Clear Filters
              </Button>
            ) : null}
          </div>
        </GlassPanel>
      </Container>
    </section>
  )
}
