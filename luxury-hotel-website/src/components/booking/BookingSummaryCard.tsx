import { useId, useState } from 'react'
import { AlertCircle, BedDouble, Calendar, Info, Moon, Users } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useBooking } from '@/context/BookingContext'
import { cn } from '@/lib/cn'
import { formatDisplayDate } from '@/utils/bookingUtils'

export interface BookingSummaryCardProps {
  className?: string
}

/**
 * Sticky translucent summary panel displaying the selected suite, stay dates,
 * party & room counts, and a live demonstration pricing breakdown.
 */
export function BookingSummaryCard({ className }: BookingSummaryCardProps) {
  const { selectedRoom, draft, dateValidation, pricing } = useBooking()
  const headingId = useId()
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)

  const imageError = failedImageSrc === selectedRoom.image
  const { currencySymbol } = pricing
  const isPortraitImage = selectedRoom.image.includes('intro-sanctuary')
  const isWideImage = selectedRoom.image.includes('hero-resort')
  const imageWidth = isPortraitImage ? 864 : isWideImage ? 1344 : 1152
  const imageHeight = isPortraitImage ? 1152 : isWideImage ? 756 : 864

  const formattedNightlyRate = `${currencySymbol}${pricing.pricePerNight.toLocaleString('en-US')} / night`
  const formattedSubtotal = `${currencySymbol}${pricing.estimatedSubtotal.toLocaleString('en-US')}`
  const formattedTaxes = `${currencySymbol}${pricing.estimatedDemoTaxes.toLocaleString('en-US')}`
  const formattedTotal = `${currencySymbol}${pricing.estimatedDemoTotal.toLocaleString('en-US')}`

  const guestCapacityLabel = `Up to ${selectedRoom.maxGuests} ${
    selectedRoom.maxGuests === 1 ? 'Guest' : 'Guests'
  }`
  const totalGuests = draft.adults + draft.children
  const guestsSummary = `${draft.adults} ${draft.adults === 1 ? 'Adult' : 'Adults'}${
    draft.children > 0
      ? `, ${draft.children} ${draft.children === 1 ? 'Child' : 'Children'}`
      : ''
  }`

  return (
    <GlassPanel
      as="aside"
      intensity="strong"
      elevated
      padding="md"
      rounded="xl"
      aria-labelledby={headingId}
      className={cn(
        'border-[var(--color-bronze,#BF9270)]/30',
        className,
      )}
    >
      <div className="border-b border-[var(--color-bronze,#BF9270)]/20 pb-4">
        <p className="m-0 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
          Stay Summary
        </p>
        <h2
          id={headingId}
          className="mt-1 font-display text-2xl font-medium leading-tight tracking-[-0.01em] text-[var(--color-brown,#352820)] sm:text-[1.7rem]"
        >
          Booking Overview
        </h2>
      </div>

      {/* Selected Room Image & Identity */}
      <div className="mt-4">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/85 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/70">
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
              className="flex h-full w-full flex-col items-center justify-center gap-2 p-5 text-center"
            >
              <BedDouble className="h-7 w-7 text-[var(--color-bronze,#BF9270)]" />
              <span className="font-display text-xl font-medium text-[var(--color-brown,#352820)]">
                {selectedRoom.name}
              </span>
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]">
                {selectedRoom.category}
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute left-3 top-3">
            <span className="inline-flex items-center rounded-full border border-white/75 bg-white/85 px-3 py-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[var(--color-bronze-deep,#8C6447)] shadow-[0_6px_18px_-6px_rgba(53,40,32,0.18)] backdrop-blur-md">
              {selectedRoom.category}
            </span>
          </div>
        </div>

        <div className="mt-3.5 space-y-1.5">
          <h3 className="font-display text-xl font-medium leading-snug text-[var(--color-brown,#352820)] sm:text-2xl">
            {selectedRoom.name}
          </h3>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-xs text-[var(--ink-secondary,#6E5647)]">
            <span className="inline-flex items-center gap-1.5">
              <Users
                className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                aria-hidden="true"
              />
              <span>{guestCapacityLabel}</span>
            </span>
            <span aria-hidden="true" className="text-[var(--color-bronze,#BF9270)]/60">
              ·
            </span>
            <span>{selectedRoom.sizeLabel}</span>
          </p>
        </div>
      </div>

      {/* Stay Dates & Room Details */}
      <dl className="mt-5 space-y-3 rounded-2xl border border-[var(--color-bronze,#BF9270)]/22 bg-white/55 p-4 text-sm">
        <div className="flex items-start justify-between gap-3">
          <dt className="flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.12em] text-[var(--ink-secondary,#6E5647)]">
            <Calendar
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
              aria-hidden="true"
            />
            <span>Check-in</span>
          </dt>
          <dd className="text-right font-sans text-xs font-medium text-[var(--color-brown,#352820)] sm:text-sm">
            {formatDisplayDate(draft.checkIn)}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-3">
          <dt className="flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.12em] text-[var(--ink-secondary,#6E5647)]">
            <Calendar
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
              aria-hidden="true"
            />
            <span>Check-out</span>
          </dt>
          <dd className="text-right font-sans text-xs font-medium text-[var(--color-brown,#352820)] sm:text-sm">
            {formatDisplayDate(draft.checkOut)}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/15 pt-2.5">
          <dt className="flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.12em] text-[var(--ink-secondary,#6E5647)]">
            <Moon
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
              aria-hidden="true"
            />
            <span>Nights</span>
          </dt>
          <dd className="font-sans text-xs font-semibold tabular-nums text-[var(--color-brown,#352820)] sm:text-sm">
            {pricing.nights} {pricing.nights === 1 ? 'night' : 'nights'}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.12em] text-[var(--ink-secondary,#6E5647)]">
            <BedDouble
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
              aria-hidden="true"
            />
            <span>Rooms</span>
          </dt>
          <dd className="font-sans text-xs font-semibold tabular-nums text-[var(--color-brown,#352820)] sm:text-sm">
            {pricing.rooms} {pricing.rooms === 1 ? 'room' : 'rooms'}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.12em] text-[var(--ink-secondary,#6E5647)]">
            <Users
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
              aria-hidden="true"
            />
            <span>Guests</span>
          </dt>
          <dd className="text-right font-sans text-xs font-medium text-[var(--color-brown,#352820)] sm:text-sm">
            {guestsSummary} ({totalGuests} total)
          </dd>
        </div>
      </dl>

      {!dateValidation.isValid ? (
        <div
          role="status"
          className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--color-bronze-deep,#8C6447)]/35 bg-[var(--color-beige,#EDCDBB)]/40 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--color-brown,#352820)]"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
            aria-hidden="true"
          />
          <span>
            Select valid check-in and check-out dates to calculate stay nights and demo totals.
          </span>
        </div>
      ) : null}

      {/* Pricing Breakdown */}
      <div className="mt-5 space-y-3 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="font-sans text-[var(--ink-secondary,#6E5647)]">Demo nightly rate</span>
          <span className="font-sans font-medium tabular-nums text-[var(--color-brown,#352820)]">
            {formattedNightlyRate}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-3 text-sm">
          <div className="min-w-0">
            <span className="block font-sans text-[var(--ink-secondary,#6E5647)]">
              Estimated Subtotal
            </span>
            <span className="block font-sans text-[11px] tabular-nums text-[var(--ink-secondary,#6E5647)]/85">
              {currencySymbol}
              {pricing.pricePerNight.toLocaleString('en-US')} × {pricing.nights}{' '}
              {pricing.nights === 1 ? 'night' : 'nights'} × {pricing.rooms}{' '}
              {pricing.rooms === 1 ? 'room' : 'rooms'}
            </span>
          </div>
          <span className="shrink-0 font-sans font-medium tabular-nums text-[var(--color-brown,#352820)]">
            {formattedSubtotal}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-3 text-sm">
          <span className="font-sans text-[var(--ink-secondary,#6E5647)]">
            Configurable Demo Taxes ({pricing.demoTaxRatePercent}% placeholder)
          </span>
          <span className="shrink-0 font-sans font-medium tabular-nums text-[var(--color-brown,#352820)]">
            {formattedTaxes}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/25 pt-3.5">
          <span className="font-display text-lg font-medium text-[var(--color-brown,#352820)]">
            Estimated Demo Total
          </span>
          <span className="font-display text-2xl font-semibold tabular-nums text-[var(--color-brown,#352820)]">
            {formattedTotal}
          </span>
        </div>
      </div>

      {/* Required Demonstration Disclaimer */}
      <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--color-bronze,#BF9270)]/25 bg-[var(--color-ivory-soft,#FFF7F0)]/80 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary,#6E5647)]">
        <Info
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
          aria-hidden="true"
        />
        <p className="m-0">
          All prices and taxes shown are configurable demonstration values only.
        </p>
      </div>
    </GlassPanel>
  )
}
