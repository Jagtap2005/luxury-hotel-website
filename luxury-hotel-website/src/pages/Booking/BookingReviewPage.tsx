import { useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  BedDouble,
  Calendar,
  CheckCircle2,
  Info,
  Mail,
  Maximize2,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { BookingLayoutShell } from '@/components/booking/BookingLayoutShell'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useBooking } from '@/context/BookingContext'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { cn } from '@/lib/cn'
import { formatDisplayDate } from '@/utils/bookingUtils'

function formatCurrency(amount: number, currencySymbol: string): string {
  return `${currencySymbol}${amount.toLocaleString('en-US')}`
}

/**
 * Step 2 booking review page displaying the full demo stay summary, guest details,
 * and configurable demo pricing breakdown prior to demo confirmation.
 */
export function BookingReviewPage() {
  useSmoothScroll()
  const navigate = useNavigate()

  const {
    draft,
    selectedRoom,
    dateValidation,
    pricing,
    hasValidGuestDetails,
    confirmDemoBooking,
  } = useBooking()

  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const imageError = failedImageSrc === selectedRoom.image
  const isPortraitImage = selectedRoom.image.includes('intro-sanctuary')
  const isWideImage = selectedRoom.image.includes('hero-resort')
  const imageWidth = isPortraitImage ? 864 : isWideImage ? 1344 : 1152
  const imageHeight = isPortraitImage ? 1152 : isWideImage ? 756 : 864
  const isReadyForReview = dateValidation.isValid && hasValidGuestDetails
  const totalGuests = draft.adults + draft.children
  const totalRoomCapacity = selectedRoom.maxGuests * draft.rooms
  const exceedsCapacity = totalGuests > totalRoomCapacity
  const trimmedSpecialRequests = draft.guest.specialRequests.trim()

  const handleEditBooking = () => {
    navigate('/booking')
  }

  const handleConfirmDemoBooking = () => {
    setSubmitError(null)
    const record = confirmDemoBooking()
    if (!record) {
      setSubmitError(
        'Please ensure your stay dates and guest contact details are complete before confirming.',
      )
      return
    }
    navigate('/booking/confirmation')
  }

  if (!isReadyForReview) {
    return (
      <BookingLayoutShell
        currentStep={2}
        eyebrow="Step 2 · Review Reservation"
        title="Review Your Demo Stay"
        subtitle="Verify your suite selection, dates, and guest details before generating a demonstration confirmation."
      >
        <div className="mx-auto max-w-2xl">
          <GlassPanel
            intensity="strong"
            elevated
            padding="lg"
            rounded="xl"
            role="status"
            aria-live="polite"
            className="border-[var(--color-bronze,#BF9270)]/35 text-center"
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-ivory-soft,#FFF7F0)] text-[var(--color-bronze-deep,#8C6447)]">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
              Action Required
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium text-[var(--color-brown,#352820)] sm:text-3xl">
              Your stay or guest details are incomplete
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base">
              Valid check-in and check-out dates along with your guest contact information are
              needed before reviewing and confirming this demonstration booking.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                to="/booking"
                variant="primary"
                size="md"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
              >
                Edit Booking Details
              </Button>
              <Button to="/rooms" variant="outline" size="md">
                Browse Rooms
              </Button>
            </div>
          </GlassPanel>
        </div>
      </BookingLayoutShell>
    )
  }

  const pricingAside = (
    <GlassPanel
      intensity="strong"
      elevated
      padding="md"
      rounded="xl"
      aria-label="Estimated demo pricing summary"
      className="border-[var(--color-bronze,#BF9270)]/35"
    >
      <div className="flex flex-col gap-5">
        <div className="border-b border-[var(--color-bronze,#BF9270)]/20 pb-4">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
            Price Breakdown
          </p>
          <h2 className="mt-1 font-display text-2xl font-medium text-[var(--color-brown,#352820)]">
            Estimated Demo Total
          </h2>
        </div>

        <dl className="flex flex-col gap-3 font-sans text-sm">
          <div className="flex items-baseline justify-between gap-3 text-[var(--ink-secondary,#6E5647)]">
            <dt>
              Nightly Demo Rate ({pricing.nights} {pricing.nights === 1 ? 'night' : 'nights'} ×{' '}
              {pricing.rooms} {pricing.rooms === 1 ? 'room' : 'rooms'})
            </dt>
            <dd className="shrink-0 font-medium tabular-nums text-[var(--color-brown,#352820)]">
              {formatCurrency(pricing.pricePerNight, pricing.currencySymbol)} / night
            </dd>
          </div>

          <div className="flex items-baseline justify-between gap-3 text-[var(--ink-secondary,#6E5647)]">
            <dt>Estimated Subtotal</dt>
            <dd className="shrink-0 font-medium tabular-nums text-[var(--color-brown,#352820)]">
              {formatCurrency(pricing.estimatedSubtotal, pricing.currencySymbol)}
            </dd>
          </div>

          <div className="flex items-baseline justify-between gap-3 text-[var(--ink-secondary,#6E5647)]">
            <dt>Configurable Demo Taxes ({pricing.demoTaxRatePercent}%)</dt>
            <dd className="shrink-0 font-medium tabular-nums text-[var(--color-brown,#352820)]">
              {formatCurrency(pricing.estimatedDemoTaxes, pricing.currencySymbol)}
            </dd>
          </div>

          <div className="mt-1 flex items-baseline justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/25 pt-3.5">
            <dt className="font-display text-xl font-medium text-[var(--color-brown,#352820)]">
              Estimated Demo Total
            </dt>
            <dd className="shrink-0 font-display text-2xl font-semibold tabular-nums text-[var(--color-brown,#352820)]">
              {formatCurrency(pricing.estimatedDemoTotal, pricing.currencySymbol)}
            </dd>
          </div>
        </dl>

        <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--color-bronze,#BF9270)]/25 bg-[var(--color-ivory-soft,#FFF7F0)]/85 p-3.5 text-xs leading-relaxed text-[var(--ink-secondary,#6E5647)]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
            aria-hidden="true"
          />
          <p className="m-0">
            Demonstration preview only. Prices and taxes are configurable placeholders; no payment
            is collected and no real reservation is transmitted.
          </p>
        </div>

        {submitError ? (
          <p
            role="alert"
            className="rounded-xl border border-[var(--color-bronze-deep,#8C6447)]/40 bg-[var(--color-beige,#EDCDBB)]/45 px-3.5 py-2.5 text-xs font-medium text-[var(--color-brown,#352820)]"
          >
            {submitError}
          </p>
        ) : null}

        <div className="flex flex-col gap-2.5 pt-1">
          <Button
            type="button"
            variant="primary"
            size="md"
            fullWidth
            leftIcon={<CheckCircle2 className="h-4 w-4" />}
            onClick={handleConfirmDemoBooking}
          >
            Confirm Demo Booking
          </Button>
          <Button
            type="button"
            variant="outline"
            size="md"
            fullWidth
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={handleEditBooking}
          >
            Edit Booking
          </Button>
        </div>
      </div>
    </GlassPanel>
  )

  return (
    <BookingLayoutShell
      currentStep={2}
      eyebrow="Step 2 · Review Reservation"
      title="Review Your Demo Stay"
      subtitle="Verify your suite, travel dates, and guest contact details before generating a demonstration confirmation."
      aside={pricingAside}
    >
      <div className="flex flex-col gap-6">
        {/* Selected Suite Recap */}
        <GlassPanel
          intensity="medium"
          elevated
          padding="md"
          rounded="xl"
          className="border-[var(--glass-border-warm,rgba(191,146,112,0.28))]"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
                Selected Suite
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[var(--color-brown,#352820)]">
                Accommodation Overview
              </h2>
            </div>
            <span className="inline-flex items-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)]/90 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--color-bronze-deep,#8C6447)]">
              {selectedRoom.category}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,220px)_1fr] sm:items-center">
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/80 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/65">
              {!imageError ? (
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.imageAlt}
                  width={imageWidth}
                  height={imageHeight}
                  decoding="async"
                  onError={() => setFailedImageSrc(selectedRoom.image)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-4 text-center"
                >
                  <BedDouble className="h-6 w-6 text-[var(--color-bronze,#BF9270)]" />
                  <span className="font-display text-lg font-medium text-[var(--color-brown,#352820)]">
                    {selectedRoom.name}
                  </span>
                </div>
              )}
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-2xl font-medium text-[var(--color-brown,#352820)]">
                {selectedRoom.name}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                {selectedRoom.shortDescription}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--color-bronze,#BF9270)]/20 pt-3.5 font-sans text-xs text-[var(--color-brown,#352820)]/90">
                <span className="inline-flex items-center gap-1.5">
                  <Users
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  <span>
                    Up to {selectedRoom.maxGuests}{' '}
                    {selectedRoom.maxGuests === 1 ? 'Guest' : 'Guests'}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  <span>{selectedRoom.sizeLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  <span>{selectedRoom.bedType}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                    aria-hidden="true"
                  />
                  <span>{selectedRoom.viewLabel}</span>
                </span>
              </div>
            </div>
          </div>
        </GlassPanel>

        {/* Stay & Party Details */}
        <GlassPanel
          intensity="medium"
          elevated
          padding="md"
          rounded="xl"
          className="border-[var(--glass-border-warm,rgba(191,146,112,0.28))]"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-bronze,#BF9270)]/20 pb-3.5">
            <div>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
                Itinerary & Occupancy
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[var(--color-brown,#352820)]">
                Stay & Party Summary
              </h2>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-white/75 px-3.5 py-1 font-sans text-xs font-medium text-[var(--color-brown,#352820)]">
              <Calendar
                className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                aria-hidden="true"
              />
              <span>
                {dateValidation.nights} {dateValidation.nights === 1 ? 'Night' : 'Nights'}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/65 bg-white/55 p-4">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                Check-in
              </p>
              <p className="mt-1 font-display text-xl font-medium text-[var(--color-brown,#352820)]">
                {formatDisplayDate(draft.checkIn)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/65 bg-white/55 p-4">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                Check-out
              </p>
              <p className="mt-1 font-display text-xl font-medium text-[var(--color-brown,#352820)]">
                {formatDisplayDate(draft.checkOut)}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-2xl border border-white/60 bg-white/45 p-2.5 text-center sm:p-3.5 sm:text-left">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--ink-secondary,#6E5647)] sm:text-[11px] sm:tracking-[0.14em]">
                Adults
              </p>
              <p className="mt-1 font-display text-xl font-medium tabular-nums text-[var(--color-brown,#352820)]">
                {draft.adults}
              </p>
            </div>

            <div className="rounded-2xl border border-white/60 bg-white/45 p-2.5 text-center sm:p-3.5 sm:text-left">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--ink-secondary,#6E5647)] sm:text-[11px] sm:tracking-[0.14em]">
                Children
              </p>
              <p className="mt-1 font-display text-xl font-medium tabular-nums text-[var(--color-brown,#352820)]">
                {draft.children}
              </p>
            </div>

            <div className="rounded-2xl border border-white/60 bg-white/45 p-2.5 text-center sm:p-3.5 sm:text-left">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--ink-secondary,#6E5647)] sm:text-[11px] sm:tracking-[0.14em]">
                Rooms
              </p>
              <p className="mt-1 font-display text-xl font-medium tabular-nums text-[var(--color-brown,#352820)]">
                {draft.rooms}
              </p>
            </div>
          </div>

          {exceedsCapacity ? (
            <div
              role="note"
              className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[var(--color-bronze,#BF9270)]/40 bg-[var(--color-beige,#EDCDBB)]/35 p-3.5 text-xs leading-relaxed text-[var(--color-brown,#352820)]"
            >
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                aria-hidden="true"
              />
              <p className="m-0">
                Your party of {totalGuests} exceeds the standard {totalRoomCapacity}-guest capacity
                for {draft.rooms} {draft.rooms === 1 ? 'room' : 'rooms'} of this suite type. You may
                edit your booking to add a room or proceed with this demo preview.
              </p>
            </div>
          ) : null}
        </GlassPanel>

        {/* Guest Information */}
        <GlassPanel
          intensity="medium"
          elevated
          padding="md"
          rounded="xl"
          className="border-[var(--glass-border-warm,rgba(191,146,112,0.28))]"
        >
          <div className="mb-4 border-b border-[var(--color-bronze,#BF9270)]/20 pb-3.5">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
              Primary Guest
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-[var(--color-brown,#352820)]">
              Guest Contact Details
            </h2>
          </div>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/60 bg-white/50 p-4 sm:col-span-2">
              <dt className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                <User
                  className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                  aria-hidden="true"
                />
                <span>Full Name</span>
              </dt>
              <dd className="mt-1.5 break-words font-sans text-sm font-medium text-[var(--color-brown,#352820)] sm:text-base">
                {draft.guest.fullName.trim()}
              </dd>
            </div>

            <div className="min-w-0 rounded-2xl border border-white/60 bg-white/50 p-4">
              <dt className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                <Mail
                  className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                  aria-hidden="true"
                />
                <span>Email Address</span>
              </dt>
              <dd className="mt-1.5 break-all font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                {draft.guest.email.trim()}
              </dd>
            </div>

            <div className="min-w-0 rounded-2xl border border-white/60 bg-white/50 p-4">
              <dt className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                <Phone
                  className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                  aria-hidden="true"
                />
                <span>Phone Number</span>
              </dt>
              <dd className="mt-1.5 break-words font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                {draft.guest.phone.trim()}
              </dd>
            </div>

            {trimmedSpecialRequests ? (
              <div className="min-w-0 rounded-2xl border border-white/60 bg-white/50 p-4 sm:col-span-2">
                <dt className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                  <MessageSquareText
                    className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                    aria-hidden="true"
                  />
                  <span>Special Requests</span>
                </dt>
                <dd className={cn('mt-1.5 whitespace-pre-line break-words font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]')}>
                  {trimmedSpecialRequests}
                </dd>
              </div>
            ) : null}
          </dl>
        </GlassPanel>
      </div>
    </BookingLayoutShell>
  )
}

export default BookingReviewPage
