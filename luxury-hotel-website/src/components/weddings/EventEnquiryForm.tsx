import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { format, isBefore, isValid, parseISO, startOfToday } from 'date-fns'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Info,
  Mail,
  MessageSquareText,
  Phone,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  User,
  Users,
} from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'
import { z } from 'zod'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'
import {
  EVENT_TYPE_OPTIONS,
  VENUE_PREFERENCE_OPTIONS,
  type EventEnquiryFormValues,
  type EventTypeOption,
  type VenuePreferenceOption,
} from '@/types/weddings'

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const PHONE_PATTERN = /^[+]?[\d\s()-]{7,20}$/
const DEMO_REF_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const MAX_FULL_NAME_LENGTH = 100
const MAX_REQUIREMENTS_LENGTH = 800
const MIN_EXPECTED_GUESTS = 10
const MAX_EXPECTED_GUESTS = 2000
const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

function parseStrictIsoDate(isoDate: string): Date | null {
  if (!ISO_DATE_PATTERN.test(isoDate)) {
    return null
  }
  const parsed = parseISO(isoDate)
  if (!isValid(parsed)) {
    return null
  }
  return format(parsed, 'yyyy-MM-dd') === isoDate ? parsed : null
}

function formatDisplayEventDate(isoDate: string): string {
  const parsed = parseStrictIsoDate(isoDate)
  return parsed ? format(parsed, 'EEE, MMM d, yyyy') : isoDate
}

function generateDemoEventReference(): string {
  let suffix = ''
  for (let index = 0; index < 6; index += 1) {
    const charIndex = Math.floor(Math.random() * DEMO_REF_CHARS.length)
    suffix += DEMO_REF_CHARS[charIndex]
  }
  return `DEMO-EVT-${suffix}`
}

// eslint-disable-next-line react-refresh/only-export-components
export const eventEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Enter your full name (at least 2 characters).')
    .max(MAX_FULL_NAME_LENGTH, `Full name must be ${MAX_FULL_NAME_LENGTH} characters or fewer.`),
  email: z.string().trim().email('Enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .regex(PHONE_PATTERN, 'Enter a valid phone number (7–20 characters).')
    .refine(
      (value) => value.replace(/\D/g, '').length >= 7,
      'Enter a valid phone number (at least 7 digits).',
    ),
  eventType: z.enum(EVENT_TYPE_OPTIONS, {
    error: 'Please select an event type.',
  }),
  preferredDate: z
    .string()
    .trim()
    .min(1, 'Select a preferred event date.')
    .refine(
      (value) => parseStrictIsoDate(value) !== null,
      'Enter a valid event date (YYYY-MM-DD).',
    )
    .refine((value) => {
      const parsedDate = parseStrictIsoDate(value)
      return parsedDate !== null && !isBefore(parsedDate, startOfToday())
    }, 'Preferred event date must be today or in the future.'),
  expectedGuests: z.preprocess(
    (value) => {
      if (value === '' || value === null || value === undefined) {
        return Number.NaN
      }
      return value
    },
    z.coerce
      .number({ error: 'Enter expected guest count between 10 and 2,000.' })
      .int('Expected guests must be a whole number.')
      .min(MIN_EXPECTED_GUESTS, `Expected guest count must be at least ${MIN_EXPECTED_GUESTS}.`)
      .max(
        MAX_EXPECTED_GUESTS,
        `Expected guest count must be ${MAX_EXPECTED_GUESTS.toLocaleString('en-US')} or fewer.`,
      ),
  ),
  preferredVenue: z.enum(VENUE_PREFERENCE_OPTIONS, {
    error: 'Please select a preferred venue.',
  }),
  additionalRequirements: z
    .string()
    .max(
      MAX_REQUIREMENTS_LENGTH,
      `Additional requirements must be ${MAX_REQUIREMENTS_LENGTH} characters or fewer.`,
    )
    .optional()
    .default(''),
})

export type EventEnquiryFormInput = z.input<typeof eventEnquirySchema>
export type EventEnquiryFormOutput = z.output<typeof eventEnquirySchema>

export interface EventEnquiryFormProps {
  /** Anchor ID for smooth scrolling from page CTAs. Defaults to `'event-enquiry'`. */
  id?: string
  /** Optional preset event type applied when `presetVersion` updates. */
  presetEventType?: EventTypeOption
  /** Optional preset venue preference applied when `presetVersion` updates. */
  presetVenue?: VenuePreferenceOption
  /** Incremented by parent CTAs to re-apply presets cleanly via `setValue`. */
  presetVersion?: number
  /** Optional additional class names on the root section. */
  className?: string
}

interface SubmittedEnquiryRecord extends EventEnquiryFormValues {
  referenceCode: string
  submittedAtLabel: string
  presetVersionSnapshot: number
}

/**
 * Interactive Weddings & Events enquiry form with Zod validation, CTA preset
 * syncing, and a strictly frontend-only demonstration confirmation summary.
 */
export function EventEnquiryForm({
  id = 'event-enquiry',
  presetEventType,
  presetVenue,
  presetVersion = 0,
  className,
}: EventEnquiryFormProps) {
  const baseId = useId()
  const prefersReducedMotion = useReducedMotion()
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedEnquiryRecord | null>(null)
  const [copiedReference, setCopiedReference] = useState(false)
  const confirmationHeadingRef = useRef<HTMLHeadingElement | null>(null)

  const todayIso = useMemo(() => format(startOfToday(), 'yyyy-MM-dd'), [])

  const initialEventType: EventTypeOption = presetEventType ?? 'Wedding Celebration'
  const initialVenue: VenuePreferenceOption =
    presetVenue ?? 'Flexible / Concierge Recommendation'

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EventEnquiryFormInput, unknown, EventEnquiryFormOutput>({
    resolver: zodResolver(eventEnquirySchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      eventType: initialEventType,
      preferredDate: '',
      expectedGuests: '',
      preferredVenue: initialVenue,
      additionalRequirements: '',
    },
    mode: 'onTouched',
  })

  // Sync preset event type / venue whenever an upstream CTA triggers a new preset version.
  useEffect(() => {
    if (presetVersion <= 0) {
      return
    }

    if (presetEventType) {
      setValue('eventType', presetEventType, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      })
    }
    if (presetVenue) {
      setValue('preferredVenue', presetVenue, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      })
    }
  }, [presetVersion, presetEventType, presetVenue, setValue])

  const activeSubmission =
    submittedRecord && submittedRecord.presetVersionSnapshot === presetVersion
      ? submittedRecord
      : null

  useEffect(() => {
    if (!activeSubmission) return undefined
    const rafId = window.requestAnimationFrame(() => {
      confirmationHeadingRef.current?.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [activeSubmission])

  useEffect(() => {
    if (!copiedReference) return undefined
    const timer = window.setTimeout(() => {
      setCopiedReference(false)
    }, 2200)
    return () => window.clearTimeout(timer)
  }, [copiedReference])

  const additionalRequirementsValue =
    useWatch({
      control,
      name: 'additionalRequirements',
    }) ?? ''

  const fullNameId = `${baseId}-full-name`
  const fullNameErrorId = `${baseId}-full-name-error`
  const emailId = `${baseId}-email`
  const emailErrorId = `${baseId}-email-error`
  const phoneId = `${baseId}-phone`
  const phoneErrorId = `${baseId}-phone-error`
  const eventTypeId = `${baseId}-event-type`
  const eventTypeErrorId = `${baseId}-event-type-error`
  const preferredDateId = `${baseId}-preferred-date`
  const preferredDateErrorId = `${baseId}-preferred-date-error`
  const expectedGuestsId = `${baseId}-expected-guests`
  const expectedGuestsErrorId = `${baseId}-expected-guests-error`
  const preferredVenueId = `${baseId}-preferred-venue`
  const preferredVenueErrorId = `${baseId}-preferred-venue-error`
  const requirementsId = `${baseId}-additional-requirements`
  const requirementsHintId = `${baseId}-additional-requirements-hint`
  const requirementsErrorId = `${baseId}-additional-requirements-error`

  const inputBaseClass =
    'w-full min-w-0 rounded-xl border bg-white/75 text-sm text-[var(--color-brown,#352820)] placeholder:text-[var(--ink-secondary,#6E5647)]/55 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-bronze-deep,#8C6447)]/50'

  const getFieldStateClass = (hasError: boolean) =>
    hasError
      ? 'border-[var(--color-bronze-deep,#8C6447)] bg-[var(--color-beige,#EDCDBB)]/30'
      : 'border-[var(--color-bronze,#BF9270)]/35 hover:border-[var(--color-bronze,#BF9270)]/65 focus:border-[var(--color-bronze-deep,#8C6447)]'

  const handleValidSubmit = (values: EventEnquiryFormOutput) => {
    const normalizedRecord: SubmittedEnquiryRecord = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      eventType: values.eventType,
      preferredDate: values.preferredDate,
      expectedGuests: values.expectedGuests,
      preferredVenue: values.preferredVenue,
      additionalRequirements: (values.additionalRequirements ?? '').trim(),
      referenceCode: generateDemoEventReference(),
      submittedAtLabel: format(new Date(), 'MMM d, yyyy · h:mm a'),
      presetVersionSnapshot: presetVersion,
    }

    setCopiedReference(false)
    setSubmittedRecord(normalizedRecord)
  }

  const handleResetDemoEnquiry = () => {
    setSubmittedRecord(null)
    setCopiedReference(false)
    reset({
      fullName: '',
      email: '',
      phone: '',
      eventType: presetEventType ?? 'Wedding Celebration',
      preferredDate: '',
      expectedGuests: '',
      preferredVenue: presetVenue ?? 'Flexible / Concierge Recommendation',
      additionalRequirements: '',
    })
  }

  const handleCopyReference = async () => {
    if (!activeSubmission) return
    try {
      await navigator.clipboard.writeText(activeSubmission.referenceCode)
      setCopiedReference(true)
    } catch {
      const textArea = document.createElement('textarea')
      textArea.value = activeSubmission.referenceCode
      textArea.setAttribute('readonly', '')
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.select()
      try {
        document.execCommand('copy')
        setCopiedReference(true)
      } finally {
        document.body.removeChild(textArea)
      }
    }
  }

  const motionTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.36, ease: LUXURY_EASE }

  return (
    <section
      id={id}
      aria-labelledby={`${baseId}-heading`}
      data-reveal-section=""
      className={cn(
        'relative scroll-mt-28 py-14 sm:py-16 lg:py-20',
        className,
      )}
    >
      <Container size="default">
        <div className="mx-auto max-w-4xl">
          <div data-reveal-item="" className="mb-8 sm:mb-10">
            <SectionHeading
              as="h2"
              align="center"
              eyebrow="Private Event Concierge"
              title="Begin Your Celebration Enquiry"
              subtitle="Share your preferred dates, anticipated guest count, and setting preferences to preview a tailored demonstration enquiry summary."
            />
          </div>

          <div data-reveal-item="">
            <p className="sr-only" role="status" aria-live="polite">
              {activeSubmission
                ? `Demo event enquiry summary prepared. Reference code ${activeSubmission.referenceCode}.`
                : ''}
            </p>
            <AnimatePresence mode="wait" initial={false}>
              {activeSubmission ? (
                <motion.div
                  key="confirmation"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={motionTransition}
                >
                  <GlassPanel
                    intensity="strong"
                    elevated
                    padding="lg"
                    rounded="xl"
                    className="border-[var(--color-bronze,#BF9270)]/32"
                  >
                    <div className="flex flex-col items-center border-b border-[var(--color-bronze,#BF9270)]/20 pb-6 text-center">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-[var(--color-ivory-soft,#FFF7F0)] text-[var(--color-bronze-deep,#8C6447)] shadow-[var(--shadow-soft)]">
                        <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                      </div>

                      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-bronze-deep,#8C6447)]">
                        Demo Enquiry Prepared · {activeSubmission.submittedAtLabel}
                      </p>

                      <h3
                        ref={confirmationHeadingRef}
                        tabIndex={-1}
                        id={`${baseId}-heading`}
                        className="mt-2 font-display text-3xl font-normal text-[var(--color-brown,#352820)] focus:outline-none sm:text-4xl"
                      >
                        Thank You, {activeSubmission.fullName}
                      </h3>

                      <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-white/80 px-4 py-2 shadow-[var(--shadow-soft)]">
                        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ink-secondary,#6E5647)]">
                          Demo Reference
                        </span>
                        <span className="font-sans text-sm font-semibold tracking-[0.1em] text-[var(--color-brown,#352820)]">
                          {activeSubmission.referenceCode}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyReference}
                          aria-label={
                            copiedReference
                              ? 'Demo reference copied'
                              : 'Copy demo enquiry reference'
                          }
                          className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)] px-3.5 text-[11px] font-medium text-[var(--color-bronze-deep,#8C6447)] transition-colors hover:border-[var(--color-bronze-deep,#8C6447)] hover:bg-[var(--color-ivory,#FFEDDD)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] sm:min-h-9 sm:px-2.5"
                        >
                          {copiedReference ? (
                            <>
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Prominent Required Demonstration Notice */}
                    <div
                      role="note"
                      className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--color-bronze-deep,#8C6447)]/40 bg-[var(--color-beige,#EDCDBB)]/45 px-4 py-3.5 text-sm font-medium leading-relaxed text-[var(--color-brown,#352820)]"
                    >
                      <Info
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                        aria-hidden="true"
                      />
                      <p className="m-0">
                        This enquiry is a frontend demonstration and has not been sent to the hotel.
                      </p>
                    </div>

                    {/* Submitted Enquiry Summary */}
                    <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--color-bronze,#BF9270)]/22 bg-white/60 p-5 sm:grid-cols-2 sm:p-6">
                      <div>
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Event Type
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[var(--color-brown,#352820)]">
                          {activeSubmission.eventType}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Preferred Venue Setting
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[var(--color-brown,#352820)]">
                          {activeSubmission.preferredVenue}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Preferred Date
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[var(--color-brown,#352820)]">
                          {formatDisplayEventDate(activeSubmission.preferredDate)}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Expected Guests
                        </dt>
                        <dd className="mt-1 text-sm font-medium tabular-nums text-[var(--color-brown,#352820)]">
                          {activeSubmission.expectedGuests.toLocaleString('en-US')} guests
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Email Address
                        </dt>
                        <dd className="mt-1 break-all text-sm text-[var(--color-brown,#352820)]">
                          {activeSubmission.email}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Phone Number
                        </dt>
                        <dd className="mt-1 text-sm text-[var(--color-brown,#352820)]">
                          {activeSubmission.phone}
                        </dd>
                      </div>

                      {activeSubmission.additionalRequirements ? (
                        <div className="sm:col-span-2">
                          <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                            Additional Notes &amp; Vision
                          </dt>
                          <dd className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[var(--color-brown,#352820)]/90">
                            {activeSubmission.additionalRequirements}
                          </dd>
                        </div>
                      ) : null}
                    </dl>

                    <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/20 pt-6 sm:flex-row">
                      <p className="m-0 text-xs text-[var(--ink-secondary,#6E5647)]">
                        Want to test another venue or celebration format?
                      </p>
                      <Button
                        type="button"
                        variant="primary"
                        size="lg"
                        onClick={handleResetDemoEnquiry}
                        leftIcon={<RotateCcw className="h-4 w-4" />}
                        className="w-full sm:w-auto"
                      >
                        Submit Another Demo Enquiry
                      </Button>
                    </div>
                  </GlassPanel>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={motionTransition}
                >
                  <GlassPanel
                    intensity="strong"
                    elevated
                    padding="lg"
                    rounded="xl"
                    className="border-[var(--color-bronze,#BF9270)]/28"
                  >
                    <div className="mb-6 border-b border-[var(--color-bronze,#BF9270)]/20 pb-4">
                      <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
                        Celebration &amp; Event Details
                      </p>
                      <h3
                        id={`${baseId}-heading`}
                        className="font-display text-2xl font-medium text-[var(--color-brown,#352820)] sm:text-3xl"
                      >
                        Wedding &amp; Event Enquiry Form
                      </h3>
                      <p className="mt-1 text-sm text-[var(--ink-secondary,#6E5647)]">
                        Complete the fields below to preview a demonstration celebration enquiry
                        with our events team.
                      </p>
                    </div>

                    <form
                      onSubmit={handleSubmit(handleValidSubmit)}
                      noValidate
                      className="space-y-5"
                    >
                      {/* Full Name */}
                      <div className="min-w-0">
                        <label
                          htmlFor={fullNameId}
                          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                        >
                          <User
                            className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                            aria-hidden="true"
                          />
                          <span>Full Name</span>
                          <span
                            className="text-[var(--color-bronze-deep,#8C6447)]"
                            aria-hidden="true"
                          >
                            *
                          </span>
                        </label>
                        <input
                          id={fullNameId}
                          type="text"
                          autoComplete="name"
                          maxLength={MAX_FULL_NAME_LENGTH}
                          placeholder="e.g. Aria Malhotra"
                          aria-required="true"
                          aria-invalid={errors.fullName ? 'true' : 'false'}
                          aria-describedby={errors.fullName ? fullNameErrorId : undefined}
                          className={cn(
                            inputBaseClass,
                            'h-11 px-3.5',
                            getFieldStateClass(Boolean(errors.fullName)),
                          )}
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
                            <Mail
                              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            />
                            <span>Email Address</span>
                            <span
                              className="text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          </label>
                          <input
                            id={emailId}
                            type="email"
                            autoComplete="email"
                            placeholder="aria@example.com"
                            aria-required="true"
                            aria-invalid={errors.email ? 'true' : 'false'}
                            aria-describedby={errors.email ? emailErrorId : undefined}
                            className={cn(
                              inputBaseClass,
                              'h-11 px-3.5',
                              getFieldStateClass(Boolean(errors.email)),
                            )}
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
                            <Phone
                              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            />
                            <span>Phone Number</span>
                            <span
                              className="text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            >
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
                            className={cn(
                              inputBaseClass,
                              'h-11 px-3.5',
                              getFieldStateClass(Boolean(errors.phone)),
                            )}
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

                      {/* Event Type & Preferred Venue Row */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="min-w-0">
                          <label
                            htmlFor={eventTypeId}
                            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                          >
                            <Sparkles
                              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            />
                            <span>Event Type</span>
                            <span
                              className="text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          </label>
                          <div className="relative">
                            <select
                              id={eventTypeId}
                              aria-required="true"
                              aria-invalid={errors.eventType ? 'true' : 'false'}
                              aria-describedby={errors.eventType ? eventTypeErrorId : undefined}
                              className={cn(
                                inputBaseClass,
                                'h-11 cursor-pointer appearance-none pl-3.5 pr-10',
                                getFieldStateClass(Boolean(errors.eventType)),
                              )}
                              {...register('eventType')}
                            >
                              {EVENT_TYPE_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            />
                          </div>
                          {errors.eventType ? (
                            <p
                              id={eventTypeErrorId}
                              role="alert"
                              className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
                            >
                              {errors.eventType.message}
                            </p>
                          ) : null}
                        </div>

                        <div className="min-w-0">
                          <label
                            htmlFor={preferredVenueId}
                            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                          >
                            <Building2
                              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            />
                            <span>Preferred Venue</span>
                            <span
                              className="text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          </label>
                          <div className="relative">
                            <select
                              id={preferredVenueId}
                              aria-required="true"
                              aria-invalid={errors.preferredVenue ? 'true' : 'false'}
                              aria-describedby={
                                errors.preferredVenue ? preferredVenueErrorId : undefined
                              }
                              className={cn(
                                inputBaseClass,
                                'h-11 cursor-pointer appearance-none pl-3.5 pr-10',
                                getFieldStateClass(Boolean(errors.preferredVenue)),
                              )}
                              {...register('preferredVenue')}
                            >
                              {VENUE_PREFERENCE_OPTIONS.map((venueOption) => (
                                <option key={venueOption} value={venueOption}>
                                  {venueOption}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            />
                          </div>
                          {errors.preferredVenue ? (
                            <p
                              id={preferredVenueErrorId}
                              role="alert"
                              className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
                            >
                              {errors.preferredVenue.message}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {/* Preferred Date & Expected Guests Row */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="min-w-0">
                          <label
                            htmlFor={preferredDateId}
                            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                          >
                            <Calendar
                              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            />
                            <span>Preferred Date</span>
                            <span
                              className="text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          </label>
                          <input
                            id={preferredDateId}
                            type="date"
                            min={todayIso}
                            aria-required="true"
                            aria-invalid={errors.preferredDate ? 'true' : 'false'}
                            aria-describedby={
                              errors.preferredDate ? preferredDateErrorId : undefined
                            }
                            className={cn(
                              inputBaseClass,
                              'h-11 max-w-full appearance-none px-3.5 [color-scheme:light]',
                              getFieldStateClass(Boolean(errors.preferredDate)),
                            )}
                            {...register('preferredDate')}
                          />
                          {errors.preferredDate ? (
                            <p
                              id={preferredDateErrorId}
                              role="alert"
                              className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
                            >
                              {errors.preferredDate.message}
                            </p>
                          ) : null}
                        </div>

                        <div className="min-w-0">
                          <div className="mb-1.5 flex items-baseline justify-between gap-2">
                            <label
                              htmlFor={expectedGuestsId}
                              className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                            >
                              <Users
                                className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                                aria-hidden="true"
                              />
                              <span>Expected Guests</span>
                              <span
                                className="text-[var(--color-bronze-deep,#8C6447)]"
                                aria-hidden="true"
                              >
                                *
                              </span>
                            </label>
                            <span className="text-[11px] text-[var(--ink-secondary,#6E5647)]">
                              10 – 2,000
                            </span>
                          </div>
                          <input
                            id={expectedGuestsId}
                            type="number"
                            inputMode="numeric"
                            min={MIN_EXPECTED_GUESTS}
                            max={MAX_EXPECTED_GUESTS}
                            step={1}
                            placeholder="e.g. 150"
                            aria-required="true"
                            aria-invalid={errors.expectedGuests ? 'true' : 'false'}
                            aria-describedby={
                              errors.expectedGuests ? expectedGuestsErrorId : undefined
                            }
                            className={cn(
                              inputBaseClass,
                              'h-11 px-3.5 tabular-nums',
                              getFieldStateClass(Boolean(errors.expectedGuests)),
                            )}
                            {...register('expectedGuests')}
                          />
                          {errors.expectedGuests ? (
                            <p
                              id={expectedGuestsErrorId}
                              role="alert"
                              className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
                            >
                              {errors.expectedGuests.message}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {/* Additional Requirements */}
                      <div className="min-w-0">
                        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                          <label
                            htmlFor={requirementsId}
                            className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                          >
                            <MessageSquareText
                              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            />
                            <span>Additional Requirements</span>
                            <span className="font-normal normal-case tracking-normal text-[var(--ink-secondary,#6E5647)]/80">
                              (Optional)
                            </span>
                          </label>
                          <span
                            id={requirementsHintId}
                            className={cn(
                              'text-xs tabular-nums',
                              additionalRequirementsValue.length > MAX_REQUIREMENTS_LENGTH
                                ? 'font-medium text-[var(--color-bronze-deep,#8C6447)]'
                                : 'text-[var(--ink-secondary,#6E5647)]',
                            )}
                            aria-live="polite"
                          >
                            {additionalRequirementsValue.length} / {MAX_REQUIREMENTS_LENGTH}
                          </span>
                        </div>
                        <textarea
                          id={requirementsId}
                          rows={4}
                          maxLength={MAX_REQUIREMENTS_LENGTH}
                          placeholder="Share ceremony schedule ideas, decor atmosphere, guest suite blocks, or bespoke catering notes..."
                          aria-invalid={errors.additionalRequirements ? 'true' : 'false'}
                          aria-describedby={
                            errors.additionalRequirements
                              ? `${requirementsHintId} ${requirementsErrorId}`
                              : requirementsHintId
                          }
                          className={cn(
                            inputBaseClass,
                            'min-h-[6.75rem] resize-y px-3.5 py-2.5 leading-relaxed',
                            getFieldStateClass(Boolean(errors.additionalRequirements)),
                          )}
                          {...register('additionalRequirements')}
                        />
                        {errors.additionalRequirements ? (
                          <p
                            id={requirementsErrorId}
                            role="alert"
                            className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
                          >
                            {errors.additionalRequirements.message}
                          </p>
                        ) : null}
                      </div>

                      {/* Demonstration-Only Notice */}
                      <div className="flex items-start gap-2.5 rounded-xl border border-[var(--color-bronze,#BF9270)]/25 bg-[var(--color-ivory-soft,#FFF7F0)]/75 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                        <ShieldAlert
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                          aria-hidden="true"
                        />
                        <p className="m-0">
                          Frontend demonstration only — submitting prepares an instant preview
                          summary in your browser and is not sent to the hotel.
                        </p>
                      </div>

                      {/* Submit Action */}
                      <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/20 pt-5 sm:flex-row sm:items-center">
                        <p className="m-0 text-xs text-[var(--ink-secondary,#6E5647)]">
                          All venue concepts and event schedules are configurable placeholders.
                        </p>
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          disabled={isSubmitting}
                          rightIcon={<ArrowRight className="h-4 w-4" />}
                          className="w-full sm:w-auto"
                        >
                          Submit Demo Enquiry
                        </Button>
                      </div>
                    </form>
                  </GlassPanel>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default EventEnquiryForm
