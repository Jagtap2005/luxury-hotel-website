import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { format, isBefore, isValid, parseISO, startOfToday } from 'date-fns'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Info,
  Loader2,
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
import { CONTACT_ENQUIRY_TYPES, type ContactEnquiryType } from '@/types/contact'

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const PHONE_PATTERN = /^[+]?[\d\s()-]{7,20}$/
const MAX_FULL_NAME_LENGTH = 100
const MIN_MESSAGE_LENGTH = 10
const MAX_MESSAGE_LENGTH = 1000
const MIN_GUEST_COUNT = 1
const MAX_GUEST_COUNT = 2000
const SUBMIT_SIMULATION_MS = 350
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

function formatDisplayPreferredDate(isoDate: string): string {
  const parsed = parseStrictIsoDate(isoDate)
  return parsed ? format(parsed, 'EEE, MMM d, yyyy') : isoDate
}

// eslint-disable-next-line react-refresh/only-export-components
export const contactEnquirySchema = z.object({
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
  enquiryType: z.enum(CONTACT_ENQUIRY_TYPES, {
    error: 'Please select an enquiry type.',
  }),
  preferredDate: z
    .string()
    .trim()
    .optional()
    .default('')
    .refine(
      (value) => value === '' || parseStrictIsoDate(value) !== null,
      'Enter a valid preferred date (YYYY-MM-DD).',
    )
    .refine((value) => {
      if (value === '') {
        return true
      }
      const parsedDate = parseStrictIsoDate(value)
      return parsedDate !== null && !isBefore(parsedDate, startOfToday())
    }, 'Preferred date must be today or in the future.'),
  guestCount: z.preprocess(
    (value) => {
      if (value === undefined || value === null) {
        return undefined
      }
      if (typeof value === 'string') {
        const trimmed = value.trim()
        if (trimmed === '') {
          return undefined
        }
        return Number(trimmed)
      }
      return value
    },
    z
      .number({ error: 'Enter a valid whole number of guests (1–2,000).' })
      .refine((value) => Number.isFinite(value), 'Enter a valid whole number of guests (1–2,000).')
      .int('Guest count must be a whole number.')
      .min(MIN_GUEST_COUNT, `Guest count must be at least ${MIN_GUEST_COUNT}.`)
      .max(
        MAX_GUEST_COUNT,
        `Guest count must be ${MAX_GUEST_COUNT.toLocaleString('en-US')} or fewer.`,
      )
      .optional(),
  ),
  message: z
    .string()
    .trim()
    .min(
      MIN_MESSAGE_LENGTH,
      `Please enter a message of at least ${MIN_MESSAGE_LENGTH} characters.`,
    )
    .max(MAX_MESSAGE_LENGTH, `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`),
})

export type ContactEnquiryFormInput = z.input<typeof contactEnquirySchema>
export type ContactEnquiryFormOutput = z.output<typeof contactEnquirySchema>

export interface ContactEnquiryFormProps {
  /** Anchor ID for smooth scrolling from page CTAs. Defaults to `'contact-enquiry'`. */
  id?: string
  /** Optional additional class names on the root section. */
  className?: string
}

interface SubmittedContactEnquiry {
  fullName: string
  email: string
  phone: string
  enquiryType: ContactEnquiryType
  preferredDate: string
  guestCount?: number
  message: string
  submittedAtLabel: string
}

const DEFAULT_FORM_VALUES: ContactEnquiryFormInput = {
  fullName: '',
  email: '',
  phone: '',
  enquiryType: 'General Enquiry',
  preferredDate: '',
  guestCount: '',
  message: '',
}

/**
 * Frontend-only Contact Us enquiry form with Zod validation, inline alerts,
 * a brief simulated submitting state, and an AnimatePresence demo confirmation card.
 */
export function ContactEnquiryForm({ id, className }: ContactEnquiryFormProps) {
  const baseId = useId()
  const prefersReducedMotion = useReducedMotion()
  const [pendingSubmission, setPendingSubmission] = useState<SubmittedContactEnquiry | null>(null)
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedContactEnquiry | null>(null)
  const confirmationHeadingRef = useRef<HTMLHeadingElement | null>(null)

  const todayIso = useMemo(() => format(startOfToday(), 'yyyy-MM-dd'), [])

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactEnquiryFormInput, unknown, ContactEnquiryFormOutput>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: DEFAULT_FORM_VALUES,
    mode: 'onTouched',
  })

  useEffect(() => {
    if (!pendingSubmission) {
      return undefined
    }
    const timer = window.setTimeout(() => {
      setSubmittedRecord(pendingSubmission)
      setPendingSubmission(null)
    }, SUBMIT_SIMULATION_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [pendingSubmission])

  useEffect(() => {
    if (!submittedRecord) return undefined
    const rafId = window.requestAnimationFrame(() => {
      confirmationHeadingRef.current?.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [submittedRecord])

  const messageValue =
    useWatch({
      control,
      name: 'message',
    }) ?? ''

  const fullNameId = `${baseId}-full-name`
  const fullNameErrorId = `${baseId}-full-name-error`
  const emailId = `${baseId}-email`
  const emailErrorId = `${baseId}-email-error`
  const phoneId = `${baseId}-phone`
  const phoneErrorId = `${baseId}-phone-error`
  const enquiryTypeId = `${baseId}-enquiry-type`
  const enquiryTypeErrorId = `${baseId}-enquiry-type-error`
  const preferredDateId = `${baseId}-preferred-date`
  const preferredDateErrorId = `${baseId}-preferred-date-error`
  const guestCountId = `${baseId}-guest-count`
  const guestCountErrorId = `${baseId}-guest-count-error`
  const messageId = `${baseId}-message`
  const messageHintId = `${baseId}-message-hint`
  const messageErrorId = `${baseId}-message-error`

  const isBusy = isSubmitting || pendingSubmission !== null

  const inputBaseClass =
    'w-full min-w-0 rounded-xl border bg-white/75 text-sm text-[var(--color-brown,#352820)] placeholder:text-[var(--ink-secondary,#6E5647)]/55 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-bronze-deep,#8C6447)]/50'

  const getFieldStateClass = (hasError: boolean) =>
    hasError
      ? 'border-[var(--color-bronze-deep,#8C6447)] bg-[var(--color-beige,#EDCDBB)]/30'
      : 'border-[var(--color-bronze,#BF9270)]/35 hover:border-[var(--color-bronze,#BF9270)]/65 focus:border-[var(--color-bronze-deep,#8C6447)]'

  const handleValidSubmit = (values: ContactEnquiryFormOutput) => {
    if (pendingSubmission !== null) {
      return
    }

    const normalizedRecord: SubmittedContactEnquiry = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      enquiryType: values.enquiryType,
      preferredDate: values.preferredDate ?? '',
      guestCount: values.guestCount,
      message: values.message.trim(),
      submittedAtLabel: format(new Date(), 'MMM d, yyyy · h:mm a'),
    }

    setPendingSubmission(normalizedRecord)
  }

  const handleResetForm = () => {
    setPendingSubmission(null)
    setSubmittedRecord(null)
    reset(DEFAULT_FORM_VALUES)
  }

  const motionTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.36, ease: LUXURY_EASE }

  return (
    <section
      id={id ?? 'contact-enquiry'}
      aria-labelledby={`${baseId}-heading`}
      data-reveal-section=""
      className={cn('relative scroll-mt-28 py-14 sm:py-16 lg:py-20', className)}
    >
      <Container size="default">
        <div className="mx-auto max-w-4xl">
          <div data-reveal-item="" className="mb-8 sm:mb-10">
            <SectionHeading
              as="h2"
              align="center"
              eyebrow="Guest Concierge Enquiry"
              title="Send Us a Message"
              subtitle="Share your stay dates, celebration plans, or general questions below to preview a demonstration enquiry confirmation."
            />
          </div>

          <div data-reveal-item="">
            <p className="sr-only" role="status" aria-live="polite">
              {submittedRecord
                ? `Demo enquiry preview ready for ${submittedRecord.fullName}.`
                : ''}
            </p>
            <AnimatePresence mode="wait" initial={false}>
              {submittedRecord ? (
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
                        Demo Enquiry Prepared · {submittedRecord.submittedAtLabel}
                      </p>

                      <h3
                        ref={confirmationHeadingRef}
                        tabIndex={-1}
                        id={`${baseId}-heading`}
                        className="mt-2 font-display text-3xl font-normal text-[var(--color-brown,#352820)] focus:outline-none sm:text-4xl"
                      >
                        Enquiry Preview Ready, {submittedRecord.fullName}
                      </h3>
                    </div>

                    <div
                      role="note"
                      className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--color-bronze-deep,#8C6447)]/40 bg-[var(--color-beige,#EDCDBB)]/45 px-4 py-3.5 text-sm font-medium leading-relaxed text-[var(--color-brown,#352820)]"
                    >
                      <Info
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                        aria-hidden="true"
                      />
                      <p className="m-0">
                        Thank you for your enquiry. This is a demo form, and your message has not
                        been sent to the hotel.
                      </p>
                    </div>

                    <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--color-bronze,#BF9270)]/22 bg-white/60 p-5 sm:grid-cols-2 sm:p-6">
                      <div>
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Enquiry Type
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[var(--color-brown,#352820)]">
                          {submittedRecord.enquiryType}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Full Name
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[var(--color-brown,#352820)]">
                          {submittedRecord.fullName}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Email Address
                        </dt>
                        <dd className="mt-1 break-all text-sm text-[var(--color-brown,#352820)]">
                          {submittedRecord.email}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Phone Number
                        </dt>
                        <dd className="mt-1 text-sm text-[var(--color-brown,#352820)]">
                          {submittedRecord.phone}
                        </dd>
                      </div>

                      {submittedRecord.preferredDate ? (
                        <div>
                          <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                            Preferred Date
                          </dt>
                          <dd className="mt-1 text-sm font-medium text-[var(--color-brown,#352820)]">
                            {formatDisplayPreferredDate(submittedRecord.preferredDate)}
                          </dd>
                        </div>
                      ) : null}

                      {submittedRecord.guestCount !== undefined ? (
                        <div>
                          <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                            Guest Count
                          </dt>
                          <dd className="mt-1 text-sm font-medium tabular-nums text-[var(--color-brown,#352820)]">
                            {submittedRecord.guestCount.toLocaleString('en-US')}{' '}
                            {submittedRecord.guestCount === 1 ? 'guest' : 'guests'}
                          </dd>
                        </div>
                      ) : null}

                      <div className="sm:col-span-2">
                        <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                          Message
                        </dt>
                        <dd className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[var(--color-brown,#352820)]/90">
                          {submittedRecord.message}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/20 pt-6 sm:flex-row">
                      <p className="m-0 text-xs text-[var(--ink-secondary,#6E5647)]">
                        Want to preview another message or enquiry category?
                      </p>
                      <Button
                        type="button"
                        variant="primary"
                        size="lg"
                        onClick={handleResetForm}
                        leftIcon={<RotateCcw className="h-4 w-4" />}
                        className="w-full sm:w-auto"
                      >
                        Send Another Enquiry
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
                        Concierge &amp; Reservation Support
                      </p>
                      <h3
                        id={`${baseId}-heading`}
                        className="font-display text-2xl font-medium text-[var(--color-brown,#352820)] sm:text-3xl"
                      >
                        Interactive Enquiry Form
                      </h3>
                      <p className="mt-1 text-sm text-[var(--ink-secondary,#6E5647)]">
                        Complete the fields below to validate your enquiry and preview the client-side
                        confirmation.
                      </p>
                    </div>

                    <form
                      onSubmit={handleSubmit(handleValidSubmit)}
                      noValidate
                      aria-busy={isBusy}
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

                      {/* Enquiry Type */}
                      <div className="min-w-0">
                        <label
                          htmlFor={enquiryTypeId}
                          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                        >
                          <Sparkles
                            className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                            aria-hidden="true"
                          />
                          <span>Enquiry Type</span>
                          <span
                            className="text-[var(--color-bronze-deep,#8C6447)]"
                            aria-hidden="true"
                          >
                            *
                          </span>
                        </label>
                        <div className="relative">
                          <select
                            id={enquiryTypeId}
                            aria-required="true"
                            aria-invalid={errors.enquiryType ? 'true' : 'false'}
                            aria-describedby={errors.enquiryType ? enquiryTypeErrorId : undefined}
                            className={cn(
                              inputBaseClass,
                              'h-11 cursor-pointer appearance-none pl-3.5 pr-10',
                              getFieldStateClass(Boolean(errors.enquiryType)),
                            )}
                            {...register('enquiryType')}
                          >
                            {CONTACT_ENQUIRY_TYPES.map((option) => (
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
                        {errors.enquiryType ? (
                          <p
                            id={enquiryTypeErrorId}
                            role="alert"
                            className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
                          >
                            {errors.enquiryType.message}
                          </p>
                        ) : null}
                      </div>

                      {/* Preferred Date & Guest Count Row */}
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
                            <span className="font-normal normal-case tracking-normal text-[var(--ink-secondary,#6E5647)]/80">
                              (Optional)
                            </span>
                          </label>
                          <input
                            id={preferredDateId}
                            type="date"
                            min={todayIso}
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
                              htmlFor={guestCountId}
                              className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                            >
                              <Users
                                className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                                aria-hidden="true"
                              />
                              <span>Guest Count</span>
                              <span className="font-normal normal-case tracking-normal text-[var(--ink-secondary,#6E5647)]/80">
                                (Optional)
                              </span>
                            </label>
                            <span className="text-[11px] text-[var(--ink-secondary,#6E5647)]">
                              1 – 2,000
                            </span>
                          </div>
                          <input
                            id={guestCountId}
                            type="number"
                            inputMode="numeric"
                            min={MIN_GUEST_COUNT}
                            max={MAX_GUEST_COUNT}
                            step={1}
                            placeholder="e.g. 2"
                            aria-invalid={errors.guestCount ? 'true' : 'false'}
                            aria-describedby={errors.guestCount ? guestCountErrorId : undefined}
                            className={cn(
                              inputBaseClass,
                              'h-11 px-3.5 tabular-nums',
                              getFieldStateClass(Boolean(errors.guestCount)),
                            )}
                            {...register('guestCount')}
                          />
                          {errors.guestCount ? (
                            <p
                              id={guestCountErrorId}
                              role="alert"
                              className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
                            >
                              {errors.guestCount.message}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {/* Message */}
                      <div className="min-w-0">
                        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                          <label
                            htmlFor={messageId}
                            className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
                          >
                            <MessageSquareText
                              className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            />
                            <span>Message</span>
                            <span
                              className="text-[var(--color-bronze-deep,#8C6447)]"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          </label>
                          <span
                            id={messageHintId}
                            className={cn(
                              'text-xs tabular-nums',
                              messageValue.length > MAX_MESSAGE_LENGTH
                                ? 'font-medium text-[var(--color-bronze-deep,#8C6447)]'
                                : 'text-[var(--ink-secondary,#6E5647)]',
                            )}
                            aria-live="polite"
                          >
                            {messageValue.length} / {MAX_MESSAGE_LENGTH}
                          </span>
                        </div>
                        <textarea
                          id={messageId}
                          rows={4}
                          maxLength={MAX_MESSAGE_LENGTH}
                          placeholder="Tell us about your preferred stay dates, celebration plans, dining requests, or arrival questions..."
                          aria-required="true"
                          aria-invalid={errors.message ? 'true' : 'false'}
                          aria-describedby={
                            errors.message ? `${messageHintId} ${messageErrorId}` : messageHintId
                          }
                          className={cn(
                            inputBaseClass,
                            'min-h-[7rem] resize-y px-3.5 py-2.5 leading-relaxed',
                            getFieldStateClass(Boolean(errors.message)),
                          )}
                          {...register('message')}
                        />
                        {errors.message ? (
                          <p
                            id={messageErrorId}
                            role="alert"
                            className="mt-1.5 text-xs font-medium leading-snug text-[var(--color-bronze-deep,#8C6447)]"
                          >
                            {errors.message.message}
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
                          Frontend demonstration only — submitting previews a local confirmation
                          card in your browser and does not send any message or store personal data.
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/20 pt-5 sm:flex-row sm:items-center">
                        <Button
                          type="button"
                          variant="outline"
                          size="lg"
                          disabled={isBusy}
                          onClick={handleResetForm}
                          leftIcon={<RotateCcw className="h-4 w-4" />}
                          className="w-full sm:w-auto"
                        >
                          Reset Form
                        </Button>

                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          disabled={isBusy}
                          rightIcon={
                            isBusy ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <ArrowRight className="h-4 w-4" />
                            )
                          }
                          className="w-full sm:w-auto"
                        >
                          {isBusy ? 'Sending Enquiry...' : 'Send Enquiry'}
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

export default ContactEnquiryForm
