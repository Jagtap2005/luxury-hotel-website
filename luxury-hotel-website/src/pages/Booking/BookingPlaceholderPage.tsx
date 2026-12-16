import { ArrowLeft, BedDouble, Calendar, Info, Users } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import roomsData from '@/data/roomsData.json'
import type { RoomItem } from '@/types/room'

const ROOMS = roomsData as readonly RoomItem[]

/**
 * Minimal demonstration placeholder route for `/booking`, preserving query parameters
 * passed from Rooms cards, RoomDetailsModal, or HomePage availability search.
 */
export function BookingPlaceholderPage() {
  const [searchParams] = useSearchParams()

  const roomSlug = searchParams.get('room')
  const checkIn = searchParams.get('checkIn')
  const checkOut = searchParams.get('checkOut')
  const adults = searchParams.get('adults')
  const children = searchParams.get('children')
  const rooms = searchParams.get('rooms')

  const matchedRoom = useMemo(() => {
    if (!roomSlug) return null
    return ROOMS.find((item) => item.slug === roomSlug || item.id === roomSlug) ?? null
  }, [roomSlug])

  const hasStayParams = Boolean(checkIn || checkOut || adults || children || rooms)

  return (
    <PageWrapper>
      <Container size="narrow" className="py-10 sm:py-16">
        <GlassPanel intensity="strong" padding="lg" rounded="xl" elevated>
          <SectionHeading
            as="h1"
            eyebrow="Reservation Preview"
            title="Booking Experience — Demonstration Placeholder (Upcoming Phase)"
            subtitle="This route confirms navigation handoff from the Rooms catalog and availability search. Live booking, payment, and inventory confirmation will be implemented in a subsequent phase."
          />

          <div className="mt-8 space-y-5">
            {/* Selected room summary */}
            <div className="rounded-2xl border border-[var(--color-bronze,#BF9270)]/25 bg-white/55 p-5">
              <div className="flex items-start gap-3">
                <BedDouble
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
                    Selected Accommodation
                  </p>
                  {matchedRoom ? (
                    <>
                      <p className="mt-1 font-display text-2xl text-[var(--color-brown,#352820)]">
                        {matchedRoom.name}
                      </p>
                      <p className="mt-1 font-sans text-sm text-[var(--ink-secondary,#6E5647)]">
                        {matchedRoom.category} · {matchedRoom.currencySymbol}
                        {matchedRoom.pricePerNight.toLocaleString()} / night ({matchedRoom.priceNote})
                      </p>
                    </>
                  ) : roomSlug ? (
                    <p className="mt-1 font-display text-xl text-[var(--color-brown,#352820)]">
                      {roomSlug}
                    </p>
                  ) : (
                    <p className="mt-1 font-sans text-sm text-[var(--ink-secondary,#6E5647)]">
                      No specific suite or room pre-selected yet. Choose any room from the catalog to preview it here.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Stay query parameters summary */}
            {hasStayParams ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(checkIn || checkOut) && (
                  <div className="rounded-2xl border border-[var(--color-bronze,#BF9270)]/20 bg-white/45 p-4">
                    <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Stay Dates</span>
                    </div>
                    <p className="mt-1.5 font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                      {checkIn ?? 'Flexible'} → {checkOut ?? 'Flexible'}
                    </p>
                  </div>
                )}

                {(adults || children || rooms) && (
                  <div className="rounded-2xl border border-[var(--color-bronze,#BF9270)]/20 bg-white/45 p-4">
                    <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Party & Rooms</span>
                    </div>
                    <p className="mt-1.5 font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                      {[
                        adults ? `${adults} ${adults === '1' ? 'Adult' : 'Adults'}` : null,
                        children && children !== '0'
                          ? `${children} ${children === '1' ? 'Child' : 'Children'}`
                          : null,
                        rooms ? `${rooms} ${rooms === '1' ? 'Room' : 'Rooms'}` : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            ) : null}

            {/* Placeholder notice */}
            <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--color-bronze,#BF9270)]/20 bg-[var(--color-ivory,#FFEDDD)]/60 p-4 text-xs leading-relaxed text-[var(--ink-secondary,#6E5647)]">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                aria-hidden="true"
              />
              <p className="m-0">
                All room categories, rates, and reservation details shown in this showcase are
                configurable demonstration placeholders rather than live inventory.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              to="/rooms"
              variant="primary"
              size="md"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Return to Rooms
            </Button>
            <Button to="/contact" variant="outline" size="md">
              Contact Concierge
            </Button>
          </div>
        </GlassPanel>
      </Container>
    </PageWrapper>
  )
}

export default BookingPlaceholderPage
