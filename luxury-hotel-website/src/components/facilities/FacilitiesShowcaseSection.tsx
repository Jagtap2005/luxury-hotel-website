import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Info, Sparkles, X } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import facilitiesDataJson from '@/data/facilitiesData.json'
import { cn } from '@/lib/cn'
import type {
  FacilitiesData,
  FacilityCategoryItem,
  FacilityLayoutVariant,
} from '@/types/facilities'

export interface FacilitiesShowcaseSectionProps {
  /** Optional override for the facility category cards (defaults to `facilitiesData.json`). */
  categories?: readonly FacilityCategoryItem[]
  /** Section anchor ID (defaults to `'facilities-showcase'`). */
  id?: string
  /** Optional additional class names on the root section. */
  className?: string
}

const DEFAULT_FACILITIES_DATA = facilitiesDataJson as FacilitiesData
const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

const CARD_HOVER_VARIANTS: Variants = {
  rest: { y: 0 },
  hover: {
    y: -5,
    transition: { duration: 0.4, ease: LUXURY_EASE },
  },
}

const IMAGE_HOVER_VARIANTS: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.045,
    transition: { duration: 0.65, ease: LUXURY_EASE },
  },
}

const BASE_SPAN_CLASSES: Record<FacilityLayoutVariant, string> = {
  featured: 'md:col-span-2 lg:col-span-4 lg:row-span-2',
  wide: 'md:col-span-2 lg:col-span-4',
  standard: 'md:col-span-1 lg:col-span-2',
}

/**
 * Computes responsive grid placement classes for each category card.
 * Keeps `featured` (4-col, 2-row), `wide` (4-col), and `standard` (2-col)
 * proportions while preventing jagged trailing gaps on 2-col tablet and 6-col desktop grids.
 */
function buildResponsiveSpanClasses(
  items: readonly FacilityCategoryItem[],
): readonly string[] {
  const desktopCols: number[] = items.map((item) => {
    if (item.layout === 'featured' || item.layout === 'wide') return 4
    return 2
  })

  // Track occupied slots on the 6-col desktop grid (row-span-2 featured reserves 4 cols on the next row too)
  let rowUsed = 0
  let nextRowReserved = 0
  const rowIndices: number[][] = [[]]

  items.forEach((item, index) => {
    const span = desktopCols[index]
    const capacity = 6

    if (rowUsed + span > capacity) {
      rowIndices.push([])
      rowUsed = nextRowReserved
      nextRowReserved = 0
    }

    rowIndices[rowIndices.length - 1].push(index)
    rowUsed += span

    if (item.layout === 'featured') {
      nextRowReserved += span
    }
  })

  const lgOverrides = new Map<number, string>()
  for (const row of rowIndices) {
    const rowSum = row.reduce((sum, idx) => sum + desktopCols[idx], 0)
    if (rowSum === 4 && row.length === 2 && row.every((idx) => items[idx].layout === 'standard')) {
      lgOverrides.set(row[0], 'lg:col-span-3')
      lgOverrides.set(row[1], 'lg:col-span-3')
    } else if (rowSum === 4 && row.length === 1 && items[row[0]].layout === 'wide') {
      lgOverrides.set(row[0], 'lg:col-span-6')
    }
  }

  // Balance trailing single `standard` cards before a full-width card on 2-col tablet layout
  const mdOverrides = new Map<number, string>()
  let mdColCount = 0
  items.forEach((item, index) => {
    const mdSpan = item.layout === 'standard' ? 1 : 2
    if (mdSpan === 1 && mdColCount % 2 === 0) {
      const next = items[index + 1]
      if (!next || next.layout !== 'standard') {
        mdOverrides.set(index, 'md:col-span-2')
        mdColCount += 2
        return
      }
    }
    mdColCount += mdSpan
  })

  return items.map((item, index) => {
    const base = BASE_SPAN_CLASSES[item.layout]
    const mdClass = mdOverrides.get(index)
    const lgClass = lgOverrides.get(index)
    return cn(base, mdClass, lgClass)
  })
}

interface FacilityCategoryCardProps {
  readonly item: FacilityCategoryItem
  readonly spanClass: string
  readonly prefersReducedMotion: boolean
  readonly onExplore: (item: FacilityCategoryItem) => void
}

function FacilityCategoryCard({
  item,
  spanClass,
  prefersReducedMotion,
  onExplore,
}: FacilityCategoryCardProps) {
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)
  const imageError = failedImageSrc === item.image
  const isFeatured = item.layout === 'featured'
  const isWide = item.layout === 'wide'

  return (
    <div data-reveal-item className={cn('min-w-0', spanClass)}>
      <motion.article
        initial="rest"
        animate="rest"
        whileHover={prefersReducedMotion ? undefined : 'hover'}
        variants={prefersReducedMotion ? undefined : CARD_HOVER_VARIANTS}
        className="h-full"
      >
        <GlassPanel
          as="div"
          intensity="medium"
          elevated
          padding="none"
          rounded="xl"
          className={cn(
            'group flex h-full overflow-hidden border-[var(--glass-border-warm,rgba(191,146,112,0.28))] bg-white/55 transition-shadow duration-500 hover:bg-white/70 hover:shadow-[0_24px_54px_-16px_rgba(53,40,32,0.18)]',
            isWide ? 'flex-col lg:flex-row' : 'flex-col',
          )}
        >
          {/* Media Container with aspect-* lock & warm gradient fallback */}
          <div
            className={cn(
              'relative shrink-0 overflow-hidden bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/80 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/70',
              isFeatured && 'aspect-[16/10] w-full lg:aspect-auto lg:min-h-[280px] lg:flex-1',
              isWide && 'aspect-[16/10] w-full lg:aspect-[4/3] lg:w-[46%] lg:self-stretch',
              !isFeatured && !isWide && 'aspect-[16/10] w-full',
            )}
          >
            {!imageError ? (
              <motion.img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
                onError={() => setFailedImageSrc(item.image)}
                variants={prefersReducedMotion ? undefined : IMAGE_HOVER_VARIANTS}
                className="h-full w-full object-cover object-center will-change-transform"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[var(--color-beige,#EDCDBB)] via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)] p-6 text-center"
              >
                <Sparkles className="h-7 w-7 text-[var(--color-bronze,#BF9270)]" />
                <span className="font-display text-xl font-medium text-[var(--color-brown,#352820)]">
                  {item.title}
                </span>
              </div>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-brown,#352820)]/32 via-transparent to-transparent"
            />

            <div className="absolute left-3.5 top-3.5 right-3.5 flex flex-wrap items-center gap-2 sm:left-4 sm:top-4 sm:right-4">
              <span className="inline-flex items-center rounded-full border border-white/70 bg-white/82 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-brown,#352820)] shadow-sm backdrop-blur-md">
                {item.categoryBadge}
              </span>
            </div>
          </div>

          {/* Editorial Content Body */}
          <div
            className={cn(
              'flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6',
              (isFeatured || isWide) && 'lg:p-7',
            )}
          >
            <div className="flex flex-col gap-3">
              <h3
                className={cn(
                  'font-display font-normal leading-tight text-[var(--color-brown,#352820)]',
                  isFeatured
                    ? 'text-2xl sm:text-3xl lg:text-[2rem]'
                    : 'text-2xl sm:text-[1.65rem]',
                )}
              >
                {item.title}
              </h3>

              <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-[15px]">
                {item.shortDescription}
              </p>

              {item.tags.length > 0 ? (
                <ul
                  aria-label={`${item.title} highlights`}
                  className="mt-1 flex flex-wrap gap-1.5"
                >
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[var(--color-bronze,#BF9270)]/28 bg-[var(--color-ivory-soft,#FFF7F0)]/90 px-2.5 py-1 font-sans text-[11px] font-medium tracking-[0.04em] text-[var(--color-bronze-deep,#8C6447)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/18 pt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onExplore(item)}
                aria-label={`Explore more about ${item.title}`}
                rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
              >
                Explore More
              </Button>
            </div>
          </div>
        </GlassPanel>
      </motion.article>
    </div>
  )
}

interface FacilityDetailsModalProps {
  readonly facility: FacilityCategoryItem | null
  readonly prefersReducedMotion: boolean
  readonly onClose: () => void
  readonly onJumpToExperience: (experienceId: string) => void
}

function FacilityDetailsModal({
  facility,
  prefersReducedMotion,
  onClose,
  onJumpToExperience,
}: FacilityDetailsModalProps) {
  const titleId = useId()
  const descriptionId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const restoreFocusRafRef = useRef<number | null>(null)
  const skipFocusRestoreRef = useRef(false)
  const wasOpenRef = useRef(false)
  const onCloseRef = useRef(onClose)
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)

  const active = facility !== null
  const imageError = facility ? failedImageSrc === facility.image : false

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    return () => {
      if (restoreFocusRafRef.current !== null) {
        window.cancelAnimationFrame(restoreFocusRafRef.current)
        restoreFocusRafRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!active) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        const shouldSkipRestore = skipFocusRestoreRef.current
        skipFocusRestoreRef.current = false
        const previousElement = previousFocusRef.current
        previousFocusRef.current = null

        if (!shouldSkipRestore && previousElement) {
          if (restoreFocusRafRef.current !== null) {
            window.cancelAnimationFrame(restoreFocusRafRef.current)
          }
          restoreFocusRafRef.current = window.requestAnimationFrame(() => {
            restoreFocusRafRef.current = null
            if (previousElement.isConnected) {
              previousElement.focus()
            }
          })
        }
      }
      return
    }

    wasOpenRef.current = true
    skipFocusRestoreRef.current = false
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        )
        if (focusable.length === 0) {
          event.preventDefault()
          return
        }

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const activeElement = document.activeElement

        if (event.shiftKey) {
          if (
            activeElement === first ||
            !dialogRef.current.contains(activeElement)
          ) {
            event.preventDefault()
            last.focus()
          }
        } else if (
          activeElement === last ||
          !dialogRef.current.contains(activeElement)
        ) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
    }
  }, [active])

  const handleJumpClick = (experienceId: string) => {
    skipFocusRestoreRef.current = true
    onJumpToExperience(experienceId)
  }

  const backdropMotion = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, pointerEvents: 'none' as const },
        transition: { duration: 0.01 },
      }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, pointerEvents: 'none' as const },
        transition: { duration: 0.25, ease: LUXURY_EASE },
      }

  const panelMotion = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, pointerEvents: 'none' as const },
        transition: { duration: 0.01 },
      }
    : {
        initial: { opacity: 0, y: 16, scale: 0.985 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 12, scale: 0.985, pointerEvents: 'none' as const },
        transition: { duration: 0.3, ease: LUXURY_EASE },
      }

  const modalContent = (
    <AnimatePresence>
      {facility ? (
        <div
          key="facility-details-modal"
          data-lenis-prevent
          className="pointer-events-none fixed inset-0 z-[60] overflow-y-auto"
        >
          {/* Frosted dark-brown backdrop */}
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            className="pointer-events-auto fixed inset-0 bg-[rgba(53,40,32,0.48)] backdrop-blur-md"
            {...backdropMotion}
          />

          {/* Centering wrapper; clicks outside the card hit the backdrop to dismiss */}
          <div className="pointer-events-none relative flex min-h-full items-center justify-center p-3 sm:p-6 lg:p-8">
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
              className="pointer-events-auto relative z-10 w-full max-w-4xl"
              {...panelMotion}
            >
              <GlassPanel
                intensity="strong"
                elevated
                padding="none"
                rounded="xl"
                className="overflow-hidden border-[var(--glass-border-warm,rgba(191,146,112,0.34))] bg-[rgba(255,249,243,0.95)]"
              >
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close facility concept details"
                  className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--glass-border-warm,rgba(191,146,112,0.32))] bg-white/88 text-[var(--color-brown,#352820)] shadow-sm backdrop-blur-md transition-colors duration-200 hover:bg-[var(--color-beige,#EDCDBB)]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2 motion-reduce:transition-none sm:right-5 sm:top-5"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Visual preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/85 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/70 lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[22rem]">
                    {!imageError ? (
                      <img
                        src={facility.image}
                        alt={facility.imageAlt}
                        decoding="async"
                        onError={() => setFailedImageSrc(facility.image)}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center"
                      >
                        <Sparkles className="h-8 w-8 text-[var(--color-bronze,#BF9270)]" />
                        <span className="font-display text-2xl text-[var(--color-brown,#352820)]">
                          {facility.title}
                        </span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(53,40,32,0.34)] via-transparent to-transparent"
                    />

                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-white/65 bg-white/85 px-3.5 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-brown,#352820)] backdrop-blur-md">
                        {facility.categoryBadge}
                      </span>
                    </div>
                  </div>

                  {/* Right: Concept details & actions */}
                  <div
                    data-lenis-prevent
                    className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7 lg:max-h-[84dvh] lg:overflow-y-auto lg:p-9"
                  >
                    <div className="flex flex-col gap-5">
                      <header className="flex flex-col gap-2.5 border-b border-[var(--color-bronze,#BF9270)]/20 pb-5 pr-10">
                        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
                          {facility.categoryBadge}
                        </span>

                        <h2
                          id={titleId}
                          className="font-display text-3xl font-normal leading-[1.12] text-[var(--color-brown,#352820)] sm:text-4xl"
                        >
                          {facility.title}
                        </h2>
                      </header>

                      <p
                        id={descriptionId}
                        className="font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-[15px]"
                      >
                        {facility.detailedDescription}
                      </p>

                      {facility.tags.length > 0 ? (
                        <ul
                          aria-label="Concept tags"
                          className="flex flex-wrap gap-2"
                        >
                          {facility.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full border border-[var(--color-bronze,#BF9270)]/28 bg-white/75 px-3 py-1 font-sans text-xs font-medium text-[var(--color-brown,#352820)]"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <div className="flex items-start gap-3 rounded-2xl border border-[var(--glass-border-warm,rgba(191,146,112,0.3))] bg-[var(--color-ivory-soft,#FFF7F0)]/95 p-4">
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                          aria-hidden="true"
                        />
                        <p className="font-sans text-xs leading-relaxed text-[var(--color-bronze-deep,#8C6447)] sm:text-[13px]">
                          {facility.placeholderNote}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col-reverse gap-3 border-t border-[var(--color-bronze,#BF9270)]/20 pt-5 sm:flex-row sm:items-center sm:justify-end">
                      <Button
                        type="button"
                        variant="outline"
                        size="md"
                        onClick={onClose}
                      >
                        Close
                      </Button>

                      {facility.linkedExperienceId ? (
                        <Button
                          type="button"
                          variant="primary"
                          size="md"
                          onClick={() => handleJumpClick(facility.linkedExperienceId!)}
                          rightIcon={<ArrowDown className="h-4 w-4" />}
                        >
                          Jump to Featured Story
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          </div>
        </div>
      ) : null}
    </AnimatePresence>
  )

  if (typeof document === 'undefined') {
    return null
  }

  return createPortal(modalContent, document.body)
}

/**
 * Editorial bento showcase displaying all eight configurable facility categories
 * with varied card spans (`featured`, `wide`, `standard`), reduced-motion-safe
 * Framer Motion interactions, and an accessible portaled glassmorphic detail modal.
 */
export function FacilitiesShowcaseSection({
  categories = DEFAULT_FACILITIES_DATA.categories,
  id = 'facilities-showcase',
  className,
}: FacilitiesShowcaseSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [selectedFacility, setSelectedFacility] = useState<FacilityCategoryItem | null>(null)
  const jumpRafIdsRef = useRef<number[]>([])

  useEffect(() => {
    return () => {
      jumpRafIdsRef.current.forEach((rafId) => window.cancelAnimationFrame(rafId))
      jumpRafIdsRef.current = []
    }
  }, [])

  const spanClasses = useMemo(
    () => buildResponsiveSpanClasses(categories),
    [categories],
  )

  const handleCloseModal = useCallback(() => {
    setSelectedFacility(null)
  }, [])

  const handleJumpToExperience = useCallback(
    (experienceId: string) => {
      setSelectedFacility(null)

      jumpRafIdsRef.current.forEach((rafId) => window.cancelAnimationFrame(rafId))
      jumpRafIdsRef.current = []

      const outerId = window.requestAnimationFrame(() => {
        const innerId = window.requestAnimationFrame(() => {
          const target = document.getElementById(experienceId)
          if (!target) return

          target.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          })

          const headingTarget =
            document.getElementById(`${experienceId}-heading`) ?? target
          if (!headingTarget.hasAttribute('tabindex')) {
            headingTarget.setAttribute('tabindex', '-1')
          }
          headingTarget.focus({ preventScroll: true })
        })
        jumpRafIdsRef.current.push(innerId)
      })
      jumpRafIdsRef.current.push(outerId)
    },
    [prefersReducedMotion],
  )

  return (
    <section
      id={id}
      data-reveal-section
      aria-label="Spaces and Guest Experiences"
      className={cn('relative scroll-mt-24 py-14 sm:py-16 lg:py-20', className)}
    >
      <Container>
        <div data-reveal-item className="mb-8 sm:mb-10 lg:mb-12">
          <SectionHeading
            eyebrow="Suggested Categories · Configurable Placeholders"
            title="Spaces & Guest Experiences"
            subtitle="Eight illustrative amenity concepts spanning wellness, culinary gatherings, recreation, and attentive hospitality—ready to tailor to your property."
            className="max-w-3xl"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-7">
          {categories.map((category, index) => (
            <FacilityCategoryCard
              key={category.id}
              item={category}
              spanClass={spanClasses[index]}
              prefersReducedMotion={prefersReducedMotion}
              onExplore={setSelectedFacility}
            />
          ))}
        </div>
      </Container>

      <FacilityDetailsModal
        facility={selectedFacility}
        prefersReducedMotion={prefersReducedMotion}
        onClose={handleCloseModal}
        onJumpToExperience={handleJumpToExperience}
      />
    </section>
  )
}

export default FacilitiesShowcaseSection
