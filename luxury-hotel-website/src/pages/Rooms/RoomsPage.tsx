import { useGSAP } from '@gsap/react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, RotateCcw, SearchX, Users, X } from 'lucide-react'
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Container } from '@/components/layout/Container'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { RoomCard } from '@/components/rooms/RoomCard'
import { RoomFilterBar } from '@/components/rooms/RoomFilterBar'
import { RoomsCtaSection } from '@/components/rooms/RoomsCtaSection'
import { RoomsHeroSection } from '@/components/rooms/RoomsHeroSection'
import { RoomsIntroSection } from '@/components/rooms/RoomsIntroSection'
import { WhyChooseRoomsSection } from '@/components/rooms/WhyChooseRoomsSection'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import roomsData from '@/data/roomsData.json'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import {
  ROOM_CATEGORIES,
  type RoomCategory,
  type RoomItem,
  type RoomSortOption,
} from '@/types/room'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const RoomDetailsModal = lazy(() => import('@/components/rooms/RoomDetailsModal'))

const ROOMS = roomsData as readonly RoomItem[]

const SEARCH_CONTEXT_KEYS = ['checkIn', 'checkOut', 'adults', 'children', 'rooms', 'guests'] as const

function parseCategoryParam(value: string | null): RoomCategory | null {
  if (!value) return null
  const normalized = value.trim().toLowerCase()
  return (
    ROOM_CATEGORIES.find((category) => category.toLowerCase() === normalized) ?? null
  )
}

function findRoomBySlugOrId(value: string | null): RoomItem | null {
  if (!value) return null
  const normalized = value.trim().toLowerCase()
  return (
    ROOMS.find(
      (room) =>
        room.slug.toLowerCase() === normalized || room.id.toLowerCase() === normalized,
    ) ?? null
  )
}

function parsePositiveInt(value: string | null): number | null {
  if (!value) return null
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null
}

function deriveMinGuestsFilter(
  adultsParam: string | null,
  childrenParam: string | null,
  roomsParam: string | null,
  guestsParam: string | null,
): number {
  const explicitGuests = parsePositiveInt(guestsParam)
  const adults = parsePositiveInt(adultsParam)
  const children = Number.parseInt(childrenParam ?? '0', 10)
  const safeChildren = Number.isFinite(children) && children > 0 ? children : 0
  const roomsCount = parsePositiveInt(roomsParam) ?? 1

  const totalGuests = explicitGuests ?? (adults !== null ? adults + safeChildren : null)
  if (totalGuests === null) return 0

  const guestsPerRoom = Math.ceil(totalGuests / roomsCount)
  if (guestsPerRoom >= 4) return 4
  if (guestsPerRoom === 3) return 3
  if (guestsPerRoom >= 2) return 2
  return 0
}

/**
 * Full Rooms & Suites catalog page composing editorial hero, intro, optional
 * booking search context banner, interactive filter/sort bar, animated room grid,
 * accessible room details modal, sanctuary pillars, and closing booking CTA.
 */
export function RoomsPage() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const shouldReduceMotion = useReducedMotion()
  const [searchParams, setSearchParams] = useSearchParams()

  const categoryParam = searchParams.get('category')
  const checkInParam = searchParams.get('checkIn')
  const checkOutParam = searchParams.get('checkOut')
  const adultsParam = searchParams.get('adults')
  const childrenParam = searchParams.get('children')
  const roomsParam = searchParams.get('rooms')
  const guestsParam = searchParams.get('guests')

  const selectedCategory: RoomCategory | 'All' = parseCategoryParam(categoryParam) ?? 'All'

  const searchGuestKey = `${adultsParam ?? ''}|${childrenParam ?? ''}|${roomsParam ?? ''}|${guestsParam ?? ''}`
  const derivedMinGuests = useMemo(
    () => deriveMinGuestsFilter(adultsParam, childrenParam, roomsParam, guestsParam),
    [adultsParam, childrenParam, roomsParam, guestsParam],
  )
  const [guestOverride, setGuestOverride] = useState<{ key: string; value: number } | null>(null)
  const minGuests =
    guestOverride && guestOverride.key === searchGuestKey ? guestOverride.value : derivedMinGuests

  const [sortBy, setSortBy] = useState<RoomSortOption>('featured')
  const [manualSelectedRoom, setManualSelectedRoom] = useState<RoomItem | null>(null)
  const [hasInteractedWithModal, setHasInteractedWithModal] = useState(false)

  const deepLinkedRoom = useMemo(() => {
    if (parseCategoryParam(categoryParam)) return null
    return findRoomBySlugOrId(categoryParam)
  }, [categoryParam])

  const activeRoom = manualSelectedRoom ?? deepLinkedRoom
  const shouldMountModal = hasInteractedWithModal || activeRoom !== null

  useSmoothScroll()

  // Keep ScrollTrigger positions accurate after filtering/sorting/search-context height changes
  useEffect(() => {
    let rafId = 0
    const timeoutId = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }, 380)

    return () => {
      window.clearTimeout(timeoutId)
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [selectedCategory, minGuests, sortBy, categoryParam, checkInParam, checkOutParam, adultsParam, childrenParam, roomsParam, guestsParam])

  // Scoped GSAP hero & scroll reveal orchestration
  useGSAP(
    () => {
      const container = containerRef.current
      if (!container) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroItems = gsap.utils.toArray<HTMLElement>('[data-rooms-hero-reveal]', container)
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 22,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          })
        }

        const revealSections = gsap.utils.toArray<HTMLElement>('[data-reveal-section]', container)
        revealSections.forEach((section) => {
          const items = gsap.utils.toArray<HTMLElement>('[data-reveal-item]', section)

          if (items.length > 0) {
            gsap.from(items, {
              y: 24,
              opacity: 0,
              duration: 0.8,
              stagger: 0.09,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                once: true,
              },
            })
          } else {
            gsap.from(section, {
              y: 22,
              opacity: 0,
              duration: 0.8,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                once: true,
              },
            })
          }
        })

        ScrollTrigger.refresh()
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        const targets = gsap.utils.toArray<HTMLElement>(
          '[data-rooms-hero-reveal], [data-reveal-section], [data-reveal-item]',
          container,
        )
        if (targets.length > 0) {
          gsap.set(targets, { clearProps: 'all' })
        }
      })

      return () => {
        mm.revert()
      }
    },
    { scope: containerRef },
  )

  const hasSearchContext = Boolean(
    checkInParam || checkOutParam || adultsParam || childrenParam || roomsParam || guestsParam,
  )

  const bookingQueryString = useMemo(() => {
    const params = new URLSearchParams()
    if (checkInParam) params.set('checkIn', checkInParam)
    if (checkOutParam) params.set('checkOut', checkOutParam)
    if (adultsParam) params.set('adults', adultsParam)
    if (childrenParam) params.set('children', childrenParam)
    if (roomsParam) params.set('rooms', roomsParam)
    if (!adultsParam && guestsParam) params.set('adults', guestsParam)
    return params.toString()
  }, [checkInParam, checkOutParam, adultsParam, childrenParam, roomsParam, guestsParam])

  const filteredRooms = useMemo(() => {
    const filtered = ROOMS.filter((room) => {
      if (selectedCategory !== 'All' && room.category !== selectedCategory) {
        return false
      }
      if (minGuests > 0 && room.maxGuests < minGuests) {
        return false
      }
      return true
    })

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.pricePerNight - b.pricePerNight)
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.pricePerNight - a.pricePerNight)
    }
    return filtered
  }, [selectedCategory, minGuests, sortBy])

  const hasActiveFilters =
    selectedCategory !== 'All' || minGuests > 0 || sortBy !== 'featured'

  const handleCategoryChange = useCallback(
    (category: RoomCategory | 'All') => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (category === 'All') {
            next.delete('category')
          } else {
            next.set('category', category)
          }
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const handleMinGuestsChange = useCallback(
    (nextGuests: number) => {
      setGuestOverride({ key: searchGuestKey, value: nextGuests })
    },
    [searchGuestKey],
  )

  const handleClearFilters = useCallback(() => {
    setGuestOverride({ key: searchGuestKey, value: 0 })
    setSortBy('featured')
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('category')
        return next
      },
      { replace: true },
    )
  }, [searchGuestKey, setSearchParams])

  const handleClearSearchContext = useCallback(() => {
    setGuestOverride(null)
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        SEARCH_CONTEXT_KEYS.forEach((key) => next.delete(key))
        return next
      },
      { replace: true },
    )
  }, [setSearchParams])

  const handleOpenRoomDetails = useCallback((room: RoomItem) => {
    setHasInteractedWithModal(true)
    setManualSelectedRoom(room)
  }, [])

  const handleCloseModal = useCallback(() => {
    setHasInteractedWithModal(true)
    setManualSelectedRoom(null)
    if (deepLinkedRoom) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          next.delete('category')
          return next
        },
        { replace: true },
      )
    }
  }, [deepLinkedRoom, setSearchParams])

  const guestSummaryText = useMemo(() => {
    const parts: string[] = []
    if (adultsParam) {
      parts.push(`${adultsParam} ${adultsParam === '1' ? 'Adult' : 'Adults'}`)
    }
    if (childrenParam && childrenParam !== '0') {
      parts.push(`${childrenParam} ${childrenParam === '1' ? 'Child' : 'Children'}`)
    }
    if (!adultsParam && guestsParam) {
      parts.push(`${guestsParam} ${guestsParam === '1' ? 'Guest' : 'Guests'}`)
    }
    if (roomsParam) {
      parts.push(`${roomsParam} ${roomsParam === '1' ? 'Room' : 'Rooms'}`)
    }
    return parts.join(' · ')
  }, [adultsParam, childrenParam, guestsParam, roomsParam])

  return (
    <PageWrapper paddedTop={false}>
      <div ref={containerRef} className="w-full overflow-x-clip">
        <RoomsHeroSection />

        <RoomsIntroSection />

        {/* Optional Search Context Banner when arriving from HomePage BookingWidget */}
        {hasSearchContext ? (
          <section
            aria-label="Active availability search criteria"
            className="pb-6 sm:pb-8"
          >
            <Container>
              <GlassPanel
                intensity="medium"
                elevated
                padding="sm"
                rounded="xl"
                className="border-[var(--color-bronze,#BF9270)]/35"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--color-brown,#352820)]">
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
                      Availability Search · Demo
                    </span>

                    {(checkInParam || checkOutParam) && (
                      <span className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm">
                        <Calendar
                          className="h-4 w-4 text-[var(--color-bronze,#BF9270)]"
                          aria-hidden="true"
                        />
                        <span>
                          {checkInParam ?? 'Flexible'} → {checkOutParam ?? 'Flexible'}
                        </span>
                      </span>
                    )}

                    {guestSummaryText ? (
                      <span className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm">
                        <Users
                          className="h-4 w-4 text-[var(--color-bronze,#BF9270)]"
                          aria-hidden="true"
                        />
                        <span>{guestSummaryText}</span>
                      </span>
                    ) : null}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleClearSearchContext}
                    leftIcon={<X className="h-3.5 w-3.5" />}
                    className="self-start sm:self-auto"
                  >
                    Clear Search Context
                  </Button>
                </div>
              </GlassPanel>
            </Container>
          </section>
        ) : null}

        {/* Filter Bar + Responsive Room Grid */}
        <RoomFilterBar
          id="rooms-catalog"
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          minGuests={minGuests}
          onMinGuestsChange={handleMinGuestsChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalCount={ROOMS.length}
          filteredCount={filteredRooms.length}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
        />

        <section
          aria-labelledby="rooms-collection-heading"
          className="pt-8 pb-20 sm:pt-10 sm:pb-24 lg:pb-28"
        >
          <Container>
            <h2 id="rooms-collection-heading" className="sr-only">
              Available Rooms and Suites
            </h2>
            {filteredRooms.length > 0 ? (
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredRooms.map((room) => (
                    <motion.div
                      key={room.id}
                      layout={!shouldReduceMotion}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="min-w-0"
                    >
                      <RoomCard
                        room={room}
                        onViewDetails={handleOpenRoomDetails}
                        bookingQueryString={bookingQueryString || undefined}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <GlassPanel
                intensity="medium"
                elevated
                padding="lg"
                rounded="xl"
                className="mx-auto max-w-xl text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory,#FFEDDD)]/85 text-[var(--color-bronze-deep,#8C6447)]">
                  <SearchX className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-normal text-[var(--color-brown,#352820)] sm:text-3xl">
                  No Rooms Match Your Current Selection
                </h3>
                <p className="mx-auto mt-2.5 max-w-md font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                  Try adjusting your accommodation category or guest capacity filter to view all
                  available demonstration rooms and suites.
                </p>
                <div className="mt-6 flex justify-center">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleClearFilters}
                    leftIcon={<RotateCcw className="h-4 w-4" />}
                  >
                    Clear Filters
                  </Button>
                </div>
              </GlassPanel>
            )}
          </Container>
        </section>

        {shouldMountModal ? (
          <Suspense fallback={null}>
            <RoomDetailsModal
              room={activeRoom}
              isOpen={activeRoom !== null}
              onClose={handleCloseModal}
              bookingQueryString={bookingQueryString || undefined}
            />
          </Suspense>
        ) : null}

        <WhyChooseRoomsSection />

        <RoomsCtaSection />
      </div>
    </PageWrapper>
  )
}

export default RoomsPage
