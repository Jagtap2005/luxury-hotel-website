import { useCallback, useEffect } from 'react'
import { AlertCircle } from 'lucide-react'
import { useNavigate, useNavigationType, useSearchParams } from 'react-router-dom'
import { BookingLayoutShell } from '@/components/booking/BookingLayoutShell'
import { BookingSummaryCard } from '@/components/booking/BookingSummaryCard'
import { DateGuestSelector } from '@/components/booking/DateGuestSelector'
import { GuestDetailsForm } from '@/components/booking/GuestDetailsForm'
import { RoomSelectorPanel } from '@/components/booking/RoomSelectorPanel'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useBooking } from '@/context/BookingContext'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

/**
 * Step 1 of the interactive demonstration booking flow (`/booking`).
 * Syncs query parameters into BookingContext and coordinates room, stay,
 * and guest selection with a live sticky summary card.
 */
export function BookingPage() {
  const [searchParams] = useSearchParams()
  const navigationType = useNavigationType()
  const navigate = useNavigate()
  const { dateValidation, invalidRoomParam, syncFromSearchParams } = useBooking()

  useSmoothScroll()

  useEffect(() => {
    syncFromSearchParams(searchParams, {
      isPopNavigation: navigationType === 'POP',
    })
  }, [searchParams, navigationType, syncFromSearchParams])

  const handleProceedToReview = useCallback(() => {
    if (!dateValidation.isValid) {
      return
    }
    navigate('/booking/review')
  }, [dateValidation.isValid, navigate])

  return (
    <BookingLayoutShell
      currentStep={1}
      eyebrow="Demo Reservation Flow"
      title="Reserve Your Sanctuary"
      subtitle="Select your preferred accommodation, customize your stay dates and party, and preview an instant demonstration summary before reviewing."
      aside={<BookingSummaryCard />}
    >
      <div className="space-y-6">
        {invalidRoomParam ? (
          <GlassPanel
            intensity="medium"
            padding="sm"
            rounded="xl"
            role="status"
            aria-live="polite"
            className="border-[var(--color-bronze,#BF9270)]/45 bg-[var(--color-ivory,#FFEDDD)]/75"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                aria-hidden="true"
              />
              <div className="min-w-0 space-y-1">
                <p className="m-0 font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                  Requested room identifier &ldquo;{invalidRoomParam}&rdquo; was not found.
                </p>
                <p className="m-0 font-sans text-xs leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-sm">
                  Please choose from our available demonstration suites and residences below to
                  continue your booking preview.
                </p>
              </div>
            </div>
          </GlassPanel>
        ) : null}

        <RoomSelectorPanel />
        <DateGuestSelector />
        <GuestDetailsForm onValidSubmit={handleProceedToReview} />
      </div>
    </BookingLayoutShell>
  )
}

export default BookingPage
