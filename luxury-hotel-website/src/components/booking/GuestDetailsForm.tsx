import { useEffect, useId, useRef, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Mail, MessageSquareText, Phone, ShieldAlert, User } from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useBooking } from '@/context/BookingContext'
import { cn } from '@/lib/cn'
import type { GuestDetailsValues } from '@/types/booking'

const PHONE_PATTERN = /^[+]?[\d\s()-]{7,20}$/
const MAX_FULL_NAME_LENGTH = 100
const MAX_SPECIAL_REQUESTS_LENGTH = 500

// eslint-disable-next-line react-refresh/only-export-components
export const guestDetailsSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Enter your full name (at least 2 characters).')
    .max(MAX_FULL_NAME_LENGTH, `Full name must be ${MAX_FULL_NAME_LENGTH} characters or fewer.`),
  email: z
    .string()
    .trim()
    .email('Enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .regex(PHONE_PATTERN, 'Enter a valid phone number (7–20 characters).')
    .refine(
      (value) => value.replace(/\D/g, '').length >= 7,
      'Enter a valid phone number (7–20 characters).',
    ),
  specialRequests: z
    .string()
    .max(
      MAX_SPECIAL_REQUESTS_LENGTH,
      `Special requests must be ${MAX_SPECIAL_REQUESTS_LENGTH} characters or fewer.`,
    )
    .optional()
    .default(''),
})

export type GuestDetailsFormInput = z.input<typeof guestDetailsSchema>
export type GuestDetailsFormOutput = z.output<typeof guestDetailsSchema>

export interface GuestDetailsFormProps {
  onValidSubmit?: () => void
  className?: string
}

/**
 * Guest contact & preference form for the demonstration booking flow.
 * Strictly collects contact and stay preferences only — never payment or ID details.
 */
export function GuestDetailsForm({ onValidSubmit, className }: GuestDetailsFormProps) {
  const { draft, updateGuestDetails, dateValidation } = useBooking()
  const baseId = useId()
  const [dateAlertAttempted, setDateAlertAttempted] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GuestDetailsFormInput, unknown, GuestDetailsFormOutput>({
    resolver: zodResolver(guestDetailsSchema),
    defaultValues: {
      fullName: draft.guest.fullName,
      email: draft.guest.email,
      phone: draft.guest.phone,
      specialRequests: draft.guest.specialRequests ?? '',
    },
    mode: 'onTouched',
  })

  const lastSyncedGuestRef = useRef<GuestDetailsValues>({
    fullName: draft.guest.fullName,
    email: draft.guest.email,
    phone: draft.guest.phone,
    specialRequests: draft.guest.specialRequests ?? '',
  })

  const [watchedFullName, watchedEmail, watchedPhone, watchedSpecialRequests] = useWatch({
    control,
    name: ['fullName', 'email', 'phone', 'specialRequests'],
  })

  const specialRequestsValue = watchedSpecialRequests ?? ''

  // Persist user-typed guest draft values into BookingContext/localStorage so navigation or refresh preserves edits.
  useEffect(() => {
    const nextGuest: GuestDetailsValues = {
      fullName: watchedFullName ?? '',
      email: watchedEmail ?? '',
      phone: watchedPhone ?? '',
      specialRequests: watchedSpecialRequests ?? '',
    }

    const prev = lastSyncedGuestRef.current
    if (
      prev.fullName === nextGuest.fullName &&
      prev.email === nextGuest.email &&
      prev.phone === nextGuest.phone &&
      prev.specialRequests === nextGuest.specialRequests
    ) {
      return
    }

    lastSyncedGuestRef.current = nextGuest
    updateGuestDetails(nextGuest)
  }, [watchedFullName, watchedEmail, watchedPhone, watchedSpecialRequests, updateGuestDetails])

  // Keep local form synchronized if draft.guest is reset or updated externally (e.g. resetBookingFlow).
  useEffect(() => {
    const last = lastSyncedGuestRef.current
    if (
      draft.guest.fullName === last.fullName &&
      draft.guest.email === last.email &&
      draft.guest.phone === last.phone &&
      (draft.guest.specialRequests ?? '') === last.specialRequests
    ) {
      return
    }

    const current = getValues()
    const normalizedExternal: GuestDetailsValues = {
      fullName: draft.guest.fullName,
      email: draft.guest.email,
      phone: draft.guest.phone,
      specialRequests: draft.guest.specialRequests ?? '',
    }
    lastSyncedGuestRef.current = normalizedExternal

    if (
      normalizedExternal.fullName !== current.fullName ||
      normalizedExternal.email !== current.email ||
      normalizedExternal.phone !== current.phone ||
      normalizedExternal.specialRequests !== (current.specialRequests ?? '')
    ) {
      reset(normalizedExternal)
    }
  }, [draft.guest, getValues, reset])

  const fullNameId = `${baseId}-full-name`
  const fullNameErrorId = `${baseId}-full-name-error`
  const emailId = `${baseId}-email`
  const emailErrorId = `${baseId}-email-error`
  const phoneId = `${baseId}-phone`
  const phoneErrorId = `${baseId}-phone-error`
  const specialRequestsId = `${baseId}-special-requests`
  const specialRequestsHintId = `${baseId}-special-requests-hint`
  const specialRequestsErrorId = `${baseId}-special-requests-error`
  const dateAlertId = `${baseId}-date-validation-alert`

  const handleValidSubmit = (values: GuestDetailsFormOutput) => {
    const normalizedGuest: GuestDetailsValues = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      specialRequests: (values.specialRequests ?? '').trim(),
    }

    reset(normalizedGuest)
    updateGuestDetails(normalizedGuest)

    if (!dateValidation.isValid) {
      setDateAlertAttempted(true)
      return
    }

    setDateAlertAttempted(false)
    onValidSubmit?.()
  }

  const handleInvalidSubmit = () => {
    if (!dateValidation.isValid) {
      setDateAlertAttempted(true)
    }
  }

  const inputBaseClass =
    'w-full min-w-0 rounded-xl border bg-white/75 text-sm text-[var(--color-brown,#352820)] placeholder:text-[var(--ink-secondary,#6E5647)]/55 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-bronze-deep,#8C6447)]/50'

  const getFieldStateClass = (hasError: boolean) =>
    hasError
      ? 'border-[var(--color-bronze-deep,#8C6447)] bg-[var(--color-beige,#EDCDBB)]/30'
      : 'border-[var(--color-bronze,#BF9270)]/35 hover:border-[var(--color-bronze,#BF9270)]/65 focus:border-[var(--color-bronze-deep,#8C6447)]'

  const showDateAlert = !dateValidation.isValid && dateAlertAttempted
  const dateValidationMessage =
    dateValidation.checkInError ??
    dateValidation.checkOutError ??
    'Please select valid check-in and check-out dates before continuing to review.'

  return (
    <GlassPanel
      as="section"
      aria-labelledby={`${baseId}-heading`}
      intensity="strong"
      elevated
      padding="md"
      rounded="xl"
      className={cn('border-[var(--color-bronze,#BF9270)]/28', className)}
    >
      <div className="mb-6 border-b border-[var(--color-bronze,#BF9270)]/20 pb-4">
        <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
          Guest Information
        </p>
        <h2
          id={`${baseId}-heading`}
          className="font-display text-2xl font-medium text-[var(--color-brown,#352820)] sm:text-3xl"
        >
          Guest Details
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-secondary,#6E5647)]">
          Enter your contact details and any stay preferences to preview your booking summary.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(handleValidSubmit, handleInvalidSubmit)}
        noValidate
        aria-describedby={!dateValidation.isValid ? dateAlertId : undefined}
        className="space-y-5"
      >
        {/* Full Name */}
        <div className="min-w-0">
          <label
            htmlFor={fullNameId}
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
          >
            <User className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]" aria-hidden="true" />
            <span>Full Name</span>
            <span className="text-[var(--color-bronze-deep,#8C6447)]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={fullNameId}
            type="text"
            autoComplete="name"
            maxLength={MAX_FULL_NAME_LENGTH}
            placeholder="e.g. Clara Vance"
            aria-required="true"
            aria-invalid={errors.fullName ? 'true' : 'false'}
            aria-describedby={errors.fullName ? fullNameErrorId : undefined}
            className={cn(inputBaseClass, 'h-11 px-3.5', getFieldStateClass(Boolean(errors.fullName)))}
            {...register('fullName')}
          />
          {errors.fullName ? (
            <p
              id={fullNameErrorId}
              role="alert"
              className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
            >
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        {/* Email & Phone Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor={emailId}
              className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]" aria-hidden="true" />
              <span>Email Address</span>
              <span className="text-[var(--color-bronze-deep,#8C6447)]" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id={emailId}
              type="email"
              autoComplete="email"
              placeholder="clara@example.com"
              aria-required="true"
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? emailErrorId : undefined}
              className={cn(inputBaseClass, 'h-11 px-3.5', getFieldStateClass(Boolean(errors.email)))}
              {...register('email')}
            />
            {errors.email ? (
              <p
                id={emailErrorId}
                role="alert"
                className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
              >
                {errors.email.message}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label
              htmlFor={phoneId}
              className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]" aria-hidden="true" />
              <span>Phone Number</span>
              <span className="text-[var(--color-bronze-deep,#8C6447)]" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id={phoneId}
              type="tel"
              autoComplete="tel"
              placeholder="+1 (555) 234-5678"
              aria-required="true"
              aria-invalid={errors.phone ? 'true' : 'false'}
              aria-describedby={errors.phone ? phoneErrorId : undefined}
              className={cn(inputBaseClass, 'h-11 px-3.5', getFieldStateClass(Boolean(errors.phone)))}
              {...register('phone')}
            />
            {errors.phone ? (
              <p
                id={phoneErrorId}
                role="alert"
                className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
              >
                {errors.phone.message}
              </p>
            ) : null}
          </div>
        </div>

        {/* Special Requests */}
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={specialRequestsId}
              className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
            >
              <MessageSquareText
                className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                aria-hidden="true"
              />
              <span>Special Requests</span>
              <span className="font-normal normal-case tracking-normal text-[var(--ink-secondary,#6E5647)]/80">
                (Optional)
              </span>
            </label>
            <span
              id={specialRequestsHintId}
              className={cn(
                'text-xs tabular-nums',
                specialRequestsValue.length > MAX_SPECIAL_REQUESTS_LENGTH
                  ? 'font-medium text-[var(--color-bronze-deep,#8C6447)]'
                  : 'text-[var(--ink-secondary,#6E5647)]',
              )}
              aria-live="polite"
            >
              {specialRequestsValue.length} / {MAX_SPECIAL_REQUESTS_LENGTH}
            </span>
          </div>
          <textarea
            id={specialRequestsId}
            rows={4}
            maxLength={MAX_SPECIAL_REQUESTS_LENGTH}
            placeholder="Share arrival preferences, dietary notes, or celebration details..."
            aria-invalid={errors.specialRequests ? 'true' : 'false'}
            aria-describedby={
              errors.specialRequests
                ? `${specialRequestsHintId} ${specialRequestsErrorId}`
                : specialRequestsHintId
            }
            className={cn(
              inputBaseClass,
              'min-h-[6.5rem] resize-y px-3.5 py-2.5 leading-relaxed',
              getFieldStateClass(Boolean(errors.specialRequests)),
            )}
            {...register('specialRequests')}
          />
          {errors.specialRequests ? (
            <p
              id={specialRequestsErrorId}
              role="alert"
              className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
            >
              {errors.specialRequests.message}
            </p>
          ) : null}
        </div>

        {/* Subtle demonstration-only notice */}
        <div className="flex items-start gap-2.5 rounded-xl border border-[var(--color-bronze,#BF9270)]/25 bg-[var(--color-ivory-soft,#FFF7F0)]/75 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary,#6E5647)]">
          <ShieldAlert
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
            aria-hidden="true"
          />
          <p className="m-0">
            Demonstration only — no payment details or real reservations are collected.
          </p>
        </div>

        {/* Date validation alert when user submits while stay dates are invalid */}
        {!dateValidation.isValid ? (
          <div
            id={dateAlertId}
            role={showDateAlert ? 'alert' : 'status'}
            className={cn(
              'flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium leading-relaxed',
              showDateAlert
                ? 'border-[var(--color-bronze-deep,#8C6447)]/60 bg-[var(--color-beige,#EDCDBB)]/45 text-[var(--color-brown,#352820)]'
                : 'border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-beige,#EDCDBB)]/25 text-[var(--ink-secondary,#6E5647)]',
            )}
          >
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
              aria-hidden="true"
            />
            <p className="m-0">{dateValidationMessage}</p>
          </div>
        ) : null}

        {/* Submit Action */}
        <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/20 pt-5 sm:flex-row sm:items-center">
          <p className="m-0 text-xs text-[var(--ink-secondary,#6E5647)]">
            Next step: review stay, room, and demo pricing before confirming.
          </p>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            rightIcon={<ArrowRight className="h-4 w-4" />}
            className="w-full sm:w-auto"
          >
            Continue to Review
          </Button>
        </div>
      </form>
    </GlassPanel>
  )
}
