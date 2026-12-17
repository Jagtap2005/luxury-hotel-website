import { useId, useMemo } from 'react'
import { addDays, format, isBefore, startOfToday } from 'date-fns'
import { AlertCircle, BedDouble, Calendar, Info, Minus, Plus, Users } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useBooking } from '@/context/BookingContext'
import { cn } from '@/lib/cn'
import type { BookingParty, BookingStayDates, StayDateValidationResult } from '@/types/booking'
import type { RoomItem } from '@/types/room'
import {
  BOOKING_PARTY_LIMITS,
  formatDisplayDate,
  parseStrictIsoDate,
  validateStayDates,
} from '@/utils/bookingUtils'

export interface DateGuestSelectorProps {
  className?: string
  checkIn?: string
  checkOut?: string
  adults?: number
  childrenCount?: number
  rooms?: number
  selectedRoom?: RoomItem
  dateValidation?: StayDateValidationResult
  onDatesChange?: (dates: Partial<BookingStayDates>) => void
  onPartyChange?: (party: Partial<BookingParty>) => void
}

interface StepperControlProps {
  id: string
  label: string
  hint: string
  icon: 'users' | 'bed'
  value: number
  min: number
  max: number
  onChange: (nextValue: number) => void
}

function StepperControl({
  id,
  label,
  hint,
  icon,
  value,
  min,
  max,
  onChange,
}: StepperControlProps) {
  const labelId = `${id}-label`
  const hintId = `${id}-hint`
  const Icon = icon === 'users' ? Users : BedDouble

  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1)
    }
  }

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1)
    }
  }

  return (
    <div className="min-w-0">
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <span
          id={labelId}
          className="flex min-w-0 items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
        >
          <Icon
            className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
            aria-hidden="true"
          />
          <span className="truncate">{label}</span>
        </span>
        <span id={hintId} className="shrink-0 text-[11px] text-[var(--ink-secondary,#6E5647)]">
          {hint}
        </span>
      </div>

      <div
        role="group"
        aria-labelledby={labelId}
        aria-describedby={hintId}
        className="flex h-12 w-full items-center justify-between rounded-xl border border-[var(--color-bronze,#BF9270)]/35 bg-white/75 px-2.5 text-[var(--color-brown,#352820)] transition-colors duration-200 hover:border-[var(--color-bronze,#BF9270)]/65 sm:h-11"
      >
        <button
          type="button"
          onClick={handleDecrement}
          disabled={value <= min}
          aria-label={`Decrease ${label.toLowerCase()}`}
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-white/80 text-[var(--color-brown,#352820)] transition-colors duration-200 hover:border-[var(--color-bronze-deep,#8C6447)] hover:bg-[var(--color-ivory,#FFEDDD)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
        >
          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <span
          className="min-w-[2rem] text-center text-sm font-medium tabular-nums text-[var(--color-brown,#352820)]"
          aria-live="polite"
        >
          {value}
        </span>

        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          aria-label={`Increase ${label.toLowerCase()}`}
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-white/80 text-[var(--color-brown,#352820)] transition-colors duration-200 hover:border-[var(--color-bronze-deep,#8C6447)] hover:bg-[var(--color-ivory,#FFEDDD)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

/**
 * Stay date picker and guest/room quantity selector synchronized with BookingContext.
 */
export function DateGuestSelector({
  className,
  checkIn: checkInProp,
  checkOut: checkOutProp,
  adults: adultsProp,
  childrenCount: childrenProp,
  rooms: roomsProp,
  selectedRoom: selectedRoomProp,
  dateValidation: dateValidationProp,
  onDatesChange,
  onPartyChange,
}: DateGuestSelectorProps) {
  const booking = useBooking()
  const baseId = useId()

  const checkIn = checkInProp ?? booking.draft.checkIn
  const checkOut = checkOutProp ?? booking.draft.checkOut
  const adults = adultsProp ?? booking.draft.adults
  const childrenCount = childrenProp ?? booking.draft.children
  const rooms = roomsProp ?? booking.draft.rooms
  const selectedRoom = selectedRoomProp ?? booking.selectedRoom

  const hasDateOverrides = checkInProp !== undefined || checkOutProp !== undefined
  const dateValidation = useMemo(() => {
    if (dateValidationProp) {
      return dateValidationProp
    }
    if (hasDateOverrides) {
      return validateStayDates(checkIn, checkOut)
    }
    return booking.dateValidation
  }, [dateValidationProp, hasDateOverrides, checkIn, checkOut, booking.dateValidation])

  const handleDatesChange = onDatesChange ?? booking.updateDates
  const handlePartyChange = onPartyChange ?? booking.updateParty

  const { todayStr, minCheckOutStr } = useMemo(() => {
    const today = startOfToday()
    const tomorrow = addDays(today, 1)
    const parsedCheckIn = parseStrictIsoDate(checkIn)
    const isCheckInAtOrAfterToday = parsedCheckIn !== null && !isBefore(parsedCheckIn, today)

    return {
      todayStr: format(today, 'yyyy-MM-dd'),
      minCheckOutStr: format(
        isCheckInAtOrAfterToday ? addDays(parsedCheckIn, 1) : tomorrow,
        'yyyy-MM-dd',
      ),
    }
  }, [checkIn])

  const checkInId = `${baseId}-check-in`
  const checkOutId = `${baseId}-check-out`
  const checkInErrorId = `${baseId}-check-in-error`
  const checkOutErrorId = `${baseId}-check-out-error`

  const totalGuests = adults + childrenCount
  const maxCapacityForSelection = selectedRoom.maxGuests * rooms
  const exceedsRoomCapacity = totalGuests > maxCapacityForSelection

  return (
    <GlassPanel
      as="section"
      aria-labelledby={`${baseId}-heading`}
      intensity="strong"
      elevated
      padding="md"
      rounded="xl"
      className={cn('border-[var(--color-bronze,#BF9270)]/30', className)}
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="m-0 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
            Stay Dates &amp; Guests
          </p>
          <h2
            id={`${baseId}-heading`}
            className="mt-1 font-display text-2xl font-medium leading-tight text-[var(--color-brown,#352820)] sm:text-[1.75rem]"
          >
            Select Your Dates &amp; Party
          </h2>
        </div>

        {dateValidation.isValid && dateValidation.nights > 0 ? (
          <div
            aria-live="polite"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-ivory,#FFEDDD)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--color-brown,#352820)]"
          >
            <Calendar
              className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
              aria-hidden="true"
            />
            <span>
              {dateValidation.nights} {dateValidation.nights === 1 ? 'night' : 'nights'}
            </span>
          </div>
        ) : null}
      </div>

      {/* 2-Column Dates Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor={checkInId}
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
          >
            <Calendar
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
              aria-hidden="true"
            />
            <span>Check-in</span>
          </label>
          <input
            id={checkInId}
            type="date"
            value={checkIn}
            min={todayStr}
            onChange={(event) => handleDatesChange({ checkIn: event.target.value })}
            aria-invalid={dateValidation.checkInError ? 'true' : 'false'}
            aria-describedby={dateValidation.checkInError ? checkInErrorId : undefined}
            className={cn(
              'h-11 w-full min-w-0 max-w-full appearance-none rounded-xl border bg-white/75 px-3 text-sm text-[var(--color-brown,#352820)] [color-scheme:light] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)]/50',
              dateValidation.checkInError
                ? 'border-[var(--color-bronze-deep,#8C6447)] bg-[var(--color-beige,#EDCDBB)]/30'
                : 'border-[var(--color-bronze,#BF9270)]/35 hover:border-[var(--color-bronze,#BF9270)]/65 focus-visible:border-[var(--color-bronze-deep,#8C6447)]',
            )}
          />
          {dateValidation.checkInError ? (
            <p
              id={checkInErrorId}
              role="alert"
              className="mt-1.5 flex items-start gap-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{dateValidation.checkInError}</span>
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label
            htmlFor={checkOutId}
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
          >
            <Calendar
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
              aria-hidden="true"
            />
            <span>Check-out</span>
          </label>
          <input
            id={checkOutId}
            type="date"
            value={checkOut}
            min={minCheckOutStr}
            onChange={(event) => handleDatesChange({ checkOut: event.target.value })}
            aria-invalid={dateValidation.checkOutError ? 'true' : 'false'}
            aria-describedby={dateValidation.checkOutError ? checkOutErrorId : undefined}
            className={cn(
              'h-11 w-full min-w-0 max-w-full appearance-none rounded-xl border bg-white/75 px-3 text-sm text-[var(--color-brown,#352820)] [color-scheme:light] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)]/50',
              dateValidation.checkOutError
                ? 'border-[var(--color-bronze-deep,#8C6447)] bg-[var(--color-beige,#EDCDBB)]/30'
                : 'border-[var(--color-bronze,#BF9270)]/35 hover:border-[var(--color-bronze,#BF9270)]/65 focus-visible:border-[var(--color-bronze-deep,#8C6447)]',
            )}
          />
          {dateValidation.checkOutError ? (
            <p
              id={checkOutErrorId}
              role="alert"
              className="mt-1.5 flex items-start gap-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{dateValidation.checkOutError}</span>
            </p>
          ) : null}
        </div>
      </div>

      {/* 3-Column Steppers Row */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StepperControl
          id={`${baseId}-adults`}
          label="Adults"
          hint={`${BOOKING_PARTY_LIMITS.adults.min}–${BOOKING_PARTY_LIMITS.adults.max}`}
          icon="users"
          value={adults}
          min={BOOKING_PARTY_LIMITS.adults.min}
          max={BOOKING_PARTY_LIMITS.adults.max}
          onChange={(nextAdults) => handlePartyChange({ adults: nextAdults })}
        />

        <StepperControl
          id={`${baseId}-children`}
          label="Children"
          hint={`${BOOKING_PARTY_LIMITS.children.min}–${BOOKING_PARTY_LIMITS.children.max}`}
          icon="users"
          value={childrenCount}
          min={BOOKING_PARTY_LIMITS.children.min}
          max={BOOKING_PARTY_LIMITS.children.max}
          onChange={(nextChildren) => handlePartyChange({ children: nextChildren })}
        />

        <StepperControl
          id={`${baseId}-rooms`}
          label="Rooms"
          hint={`${BOOKING_PARTY_LIMITS.rooms.min}–${BOOKING_PARTY_LIMITS.rooms.max}`}
          icon="bed"
          value={rooms}
          min={BOOKING_PARTY_LIMITS.rooms.min}
          max={BOOKING_PARTY_LIMITS.rooms.max}
          onChange={(nextRooms) => handlePartyChange({ rooms: nextRooms })}
        />
      </div>

      {/* Live Stay Calculation Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-bronze,#BF9270)]/20 pt-3.5 text-xs text-[var(--ink-secondary,#6E5647)]">
        {dateValidation.isValid ? (
          <>
            <p className="m-0 font-medium text-[var(--color-brown,#352820)]">
              {formatDisplayDate(checkIn)} &mdash; {formatDisplayDate(checkOut)}
            </p>
            <p className="m-0 tabular-nums">
              {dateValidation.nights} {dateValidation.nights === 1 ? 'night' : 'nights'} &middot;{' '}
              {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'} &middot; {rooms}{' '}
              {rooms === 1 ? 'room' : 'rooms'}
            </p>
          </>
        ) : (
          <p className="m-0 text-[var(--color-bronze-deep,#8C6447)]">
            Select valid check-in and check-out dates to calculate your stay length.
          </p>
        )}
      </div>

      {/* Gentle Non-Destructive Capacity Advisory Banner */}
      {exceedsRoomCapacity ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 flex items-start gap-3 rounded-2xl border border-[var(--color-bronze,#BF9270)]/45 bg-[var(--color-ivory,#FFEDDD)]/85 px-4 py-3 text-sm text-[var(--color-brown,#352820)]"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
            aria-hidden="true"
          />
          <div className="min-w-0 space-y-0.5 leading-relaxed">
            <p className="m-0 font-medium text-[var(--color-brown,#352820)]">
              Party size exceeds current room capacity ({totalGuests}{' '}
              {totalGuests === 1 ? 'guest' : 'guests'} for {maxCapacityForSelection}{' '}
              {maxCapacityForSelection === 1 ? 'guest' : 'guests'} max)
            </p>
            <p className="m-0 text-xs text-[var(--ink-secondary,#6E5647)]">
              {rooms === 1 ? selectedRoom.name : `${rooms} × ${selectedRoom.name}`} accommodates up
              to {selectedRoom.maxGuests} {selectedRoom.maxGuests === 1 ? 'guest' : 'guests'} per
              room. Consider increasing your room quantity above or choosing a higher-capacity
              suite.
            </p>
          </div>
        </div>
      ) : null}
    </GlassPanel>
  )
}
