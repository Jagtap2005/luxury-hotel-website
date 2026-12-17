import { useId, useMemo } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  addDays,
  differenceInCalendarDays,
  format,
  isAfter,
  isBefore,
  parseISO,
  startOfToday,
} from 'date-fns'
import { BedDouble, Calendar, Minus, Plus, Search, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

const GUEST_LIMITS = {
  adults: { min: 1, max: 8 },
  children: { min: 0, max: 6 },
  rooms: { min: 1, max: 5 },
} as const

function parseValidIsoDate(value: string): Date | null {
  if (!ISO_DATE_PATTERN.test(value)) {
    return null
  }
  const parsed = parseISO(value)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

const bookingSearchSchema = z
  .object({
    checkIn: z.string().min(1, 'Select a check-in date.'),
    checkOut: z.string().min(1, 'Select a check-out date.'),
    adults: z
      .number({ error: 'Enter a valid number of adults.' })
      .int('Adults must be a whole number.')
      .min(GUEST_LIMITS.adults.min, `At least ${GUEST_LIMITS.adults.min} adult is required.`)
      .max(GUEST_LIMITS.adults.max, `Maximum ${GUEST_LIMITS.adults.max} adults per search.`),
    children: z
      .number({ error: 'Enter a valid number of children.' })
      .int('Children must be a whole number.')
      .min(GUEST_LIMITS.children.min, 'Children cannot be negative.')
      .max(GUEST_LIMITS.children.max, `Maximum ${GUEST_LIMITS.children.max} children per search.`),
    rooms: z
      .number({ error: 'Enter a valid number of rooms.' })
      .int('Rooms must be a whole number.')
      .min(GUEST_LIMITS.rooms.min, `At least ${GUEST_LIMITS.rooms.min} room is required.`)
      .max(GUEST_LIMITS.rooms.max, `Maximum ${GUEST_LIMITS.rooms.max} rooms per search.`),
  })
  .superRefine((values, ctx) => {
    const today = startOfToday()
    const checkInDate = parseValidIsoDate(values.checkIn)
    const checkOutDate = parseValidIsoDate(values.checkOut)

    if (!checkInDate) {
      ctx.addIssue({
        code: 'custom',
        path: ['checkIn'],
        message: 'Enter a valid check-in date.',
      })
    } else if (isAfter(today, checkInDate)) {
      ctx.addIssue({
        code: 'custom',
        path: ['checkIn'],
        message: 'Check-in cannot be in the past.',
      })
    }

    if (!checkOutDate) {
      ctx.addIssue({
        code: 'custom',
        path: ['checkOut'],
        message: 'Enter a valid check-out date.',
      })
      return
    }

    if (checkInDate && !isAfter(checkOutDate, checkInDate)) {
      ctx.addIssue({
        code: 'custom',
        path: ['checkOut'],
        message: 'Check-out must be after check-in.',
      })
    }
  })

export type BookingSearchValues = z.infer<typeof bookingSearchSchema>

export interface BookingWidgetProps {
  className?: string
}

interface CounterFieldProps {
  id: string
  label: string
  icon: 'users' | 'bed'
  value: number
  min: number
  max: number
  onChange: (nextValue: number) => void
  error?: string
}

function CounterField({
  id,
  label,
  icon,
  value,
  min,
  max,
  onChange,
  error,
}: CounterFieldProps) {
  const labelId = `${id}-label`
  const errorId = `${id}-error`
  const Icon = icon === 'users' ? Users : BedDouble

  const decrement = () => {
    if (value > min) {
      onChange(value - 1)
    }
  }

  const increment = () => {
    if (value < max) {
      onChange(value + 1)
    }
  }

  return (
    <div className="min-w-0">
      <div
        id={labelId}
        className="mb-1.5 flex h-4 items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
      >
        <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]" aria-hidden="true" />
        <span className="truncate">{label}</span>
      </div>

      <div
        role="group"
        aria-labelledby={labelId}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'flex h-12 w-full items-center justify-between rounded-xl border bg-white/70 px-2.5 text-[var(--color-brown,#352820)] transition-colors duration-200 sm:h-11',
          error
            ? 'border-[var(--color-bronze-deep,#8C6447)] bg-[var(--color-beige,#EDCDBB)]/30'
            : 'border-[var(--color-bronze,#BF9270)]/35 hover:border-[var(--color-bronze,#BF9270)]/65',
        )}
      >
        <button
          type="button"
          onClick={decrement}
          disabled={value <= min}
          aria-label={`Decrease ${label.toLowerCase()}`}
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-white/75 text-[var(--color-brown,#352820)] transition-colors duration-200 hover:border-[var(--color-bronze-deep,#8C6447)] hover:bg-[var(--color-ivory,#FFEDDD)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
        >
          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <span
          className="min-w-[1.5rem] text-center text-sm font-medium tabular-nums text-[var(--color-brown,#352820)]"
          aria-live="polite"
        >
          {value}
        </span>

        <button
          type="button"
          onClick={increment}
          disabled={value >= max}
          aria-label={`Increase ${label.toLowerCase()}`}
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-white/75 text-[var(--color-brown,#352820)] transition-colors duration-200 hover:border-[var(--color-bronze-deep,#8C6447)] hover:bg-[var(--color-ivory,#FFEDDD)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}

/**
 * Floating glassmorphic availability search bar with Zod validation and `/rooms` query navigation.
 */
export function BookingWidget({ className }: BookingWidgetProps) {
  const navigate = useNavigate()
  const baseId = useId()

  const { todayStr, defaultValues } = useMemo(() => {
    const today = startOfToday()
    const defaultCheckIn = addDays(today, 1)
    const defaultCheckOut = addDays(defaultCheckIn, 2)

    return {
      todayStr: format(today, 'yyyy-MM-dd'),
      defaultValues: {
        checkIn: format(defaultCheckIn, 'yyyy-MM-dd'),
        checkOut: format(defaultCheckOut, 'yyyy-MM-dd'),
        adults: 2,
        children: 0,
        rooms: 1,
      } satisfies BookingSearchValues,
    }
  }, [])

  const {
    register,
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<BookingSearchValues>({
    resolver: zodResolver(bookingSearchSchema),
    defaultValues,
    mode: 'onChange',
  })

  const [checkInValue, checkOutValue, adultsValue, childrenValue, roomsValue] = useWatch({
    control,
    name: ['checkIn', 'checkOut', 'adults', 'children', 'rooms'],
  })

  const minCheckOutStr = useMemo(() => {
    const today = startOfToday()
    const parsedCheckIn = parseValidIsoDate(checkInValue)
    const isValidCheckIn = parsedCheckIn !== null && !isBefore(parsedCheckIn, today)
    return format(addDays(isValidCheckIn ? parsedCheckIn : today, 1), 'yyyy-MM-dd')
  }, [checkInValue])

  const nightCount = useMemo(() => {
    const start = parseValidIsoDate(checkInValue)
    const end = parseValidIsoDate(checkOutValue)
    if (!start || !end || !isAfter(end, start)) {
      return null
    }
    return differenceInCalendarDays(end, start)
  }, [checkInValue, checkOutValue])

  const onSubmit = (values: BookingSearchValues) => {
    const params = new URLSearchParams({
      checkIn: values.checkIn,
      checkOut: values.checkOut,
      adults: String(values.adults),
      children: String(values.children),
      rooms: String(values.rooms),
    })
    navigate(`/rooms?${params.toString()}`)
  }

  const checkInId = `${baseId}-check-in`
  const checkOutId = `${baseId}-check-out`
  const checkInErrorId = `${baseId}-check-in-error`
  const checkOutErrorId = `${baseId}-check-out-error`

  const checkInRegistration = register('checkIn', {
    onChange: () => {
      void trigger('checkOut')
    },
  })

  const totalGuests = adultsValue + childrenValue

  return (
    <section
      aria-label="Check room availability"
      className={cn('relative z-20 w-full', className)}
    >
      <Container>
        <GlassPanel
          intensity="strong"
          elevated
          padding="none"
          rounded="xl"
          className="border-[var(--color-bronze,#BF9270)]/30 p-4 sm:p-6 lg:px-6 lg:py-5"
        >
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[minmax(0,1.18fr)_minmax(0,1.18fr)_minmax(0,0.88fr)_minmax(0,0.88fr)_minmax(0,0.88fr)_auto] xl:items-start xl:gap-4">
              {/* Check-in Date */}
              <div className="min-w-0">
                <label
                  htmlFor={checkInId}
                  className="mb-1.5 flex h-4 items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                >
                  <Calendar
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                    aria-hidden="true"
                  />
                  <span className="truncate">Check-in</span>
                </label>
                <input
                  id={checkInId}
                  type="date"
                  min={todayStr}
                  aria-invalid={errors.checkIn ? 'true' : 'false'}
                  aria-describedby={errors.checkIn ? checkInErrorId : undefined}
                  className={cn(
                    'h-11 w-full min-w-0 max-w-full appearance-none rounded-xl border bg-white/70 px-3 text-sm text-[var(--color-brown,#352820)] [color-scheme:light] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-bronze-deep,#8C6447)]/50',
                    errors.checkIn
                      ? 'border-[var(--color-bronze-deep,#8C6447)] bg-[var(--color-beige,#EDCDBB)]/30'
                      : 'border-[var(--color-bronze,#BF9270)]/35 hover:border-[var(--color-bronze,#BF9270)]/65 focus:border-[var(--color-bronze-deep,#8C6447)]',
                  )}
                  {...checkInRegistration}
                />
                {errors.checkIn ? (
                  <p
                    id={checkInErrorId}
                    role="alert"
                    className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
                  >
                    {errors.checkIn.message}
                  </p>
                ) : null}
              </div>

              {/* Check-out Date */}
              <div className="min-w-0">
                <label
                  htmlFor={checkOutId}
                  className="mb-1.5 flex h-4 items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                >
                  <Calendar
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                    aria-hidden="true"
                  />
                  <span className="truncate">Check-out</span>
                </label>
                <input
                  id={checkOutId}
                  type="date"
                  min={minCheckOutStr}
                  aria-invalid={errors.checkOut ? 'true' : 'false'}
                  aria-describedby={errors.checkOut ? checkOutErrorId : undefined}
                  className={cn(
                    'h-11 w-full min-w-0 max-w-full appearance-none rounded-xl border bg-white/70 px-3 text-sm text-[var(--color-brown,#352820)] [color-scheme:light] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-bronze-deep,#8C6447)]/50',
                    errors.checkOut
                      ? 'border-[var(--color-bronze-deep,#8C6447)] bg-[var(--color-beige,#EDCDBB)]/30'
                      : 'border-[var(--color-bronze,#BF9270)]/35 hover:border-[var(--color-bronze,#BF9270)]/65 focus:border-[var(--color-bronze-deep,#8C6447)]',
                  )}
                  {...register('checkOut')}
                />
                {errors.checkOut ? (
                  <p
                    id={checkOutErrorId}
                    role="alert"
                    className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
                  >
                    {errors.checkOut.message}
                  </p>
                ) : null}
              </div>

              {/* Adults Stepper */}
              <Controller
                name="adults"
                control={control}
                render={({ field }) => (
                  <CounterField
                    id={`${baseId}-adults`}
                    label="Adults"
                    icon="users"
                    value={field.value}
                    min={GUEST_LIMITS.adults.min}
                    max={GUEST_LIMITS.adults.max}
                    onChange={field.onChange}
                    error={errors.adults?.message}
                  />
                )}
              />

              {/* Children Stepper */}
              <Controller
                name="children"
                control={control}
                render={({ field }) => (
                  <CounterField
                    id={`${baseId}-children`}
                    label="Children"
                    icon="users"
                    value={field.value}
                    min={GUEST_LIMITS.children.min}
                    max={GUEST_LIMITS.children.max}
                    onChange={field.onChange}
                    error={errors.children?.message}
                  />
                )}
              />

              {/* Rooms Stepper */}
              <Controller
                name="rooms"
                control={control}
                render={({ field }) => (
                  <CounterField
                    id={`${baseId}-rooms`}
                    label="Rooms"
                    icon="bed"
                    value={field.value}
                    min={GUEST_LIMITS.rooms.min}
                    max={GUEST_LIMITS.rooms.max}
                    onChange={field.onChange}
                    error={errors.rooms?.message}
                  />
                )}
              />

              {/* Submit Action */}
              <div className="min-w-0 sm:flex sm:items-end md:flex md:items-end xl:block xl:pt-[1.375rem]">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  leftIcon={<Search className="h-4 w-4" />}
                  className="h-11 w-full px-5 tracking-[0.1em] xl:w-auto xl:px-6"
                >
                  Search Availability
                </Button>
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-bronze,#BF9270)]/20 pt-3 text-xs text-[var(--ink-secondary,#6E5647)]">
              <p className="m-0 tracking-[0.02em]">
                Interactive availability preview — demonstration only
              </p>
              {nightCount !== null ? (
                <p className="m-0 font-medium text-[var(--color-brown,#352820)]">
                  {nightCount} {nightCount === 1 ? 'night' : 'nights'} · {totalGuests}{' '}
                  {totalGuests === 1 ? 'guest' : 'guests'} · {roomsValue}{' '}
                  {roomsValue === 1 ? 'room' : 'rooms'}
                </p>
              ) : null}
            </div>
          </form>
        </GlassPanel>
      </Container>
    </section>
  )
}
