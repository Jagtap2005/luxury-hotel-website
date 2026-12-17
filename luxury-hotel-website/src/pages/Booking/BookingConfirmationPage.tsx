import { useEffect, useState } from 'react'
import { format, isValid, parseISO } from 'date-fns'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  MessageSquareText,
  Phone,
  RotateCcw,
  User,
  Users,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { BookingLayoutShell } from '@/components/booking/BookingLayoutShell'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useBooking } from '@/context/BookingContext'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { formatDisplayDate } from '@/utils/bookingUtils'

function formatCurrency(amount: number, currencySymbol: string): string {
  return `${currencySymbol}${amount.toLocaleString('en-US')}`
}

function formatCreatedAt(isoTimestamp: string): string | null {
  const parsed = parseISO(isoTimestamp)
  if (!isValid(parsed)) {
    return null
  }
  return format(parsed, 'MMM d, yyyy · h:mm a')
}

/**
 * Step 3 demonstration booking confirmation page showing the generated demo reference,
 * explicit demonstration disclaimer, and full persisted stay recap.
 */
export function BookingConfirmationPage() {
  useSmoothScroll()
  const navigate = useNavigate()
  const shouldReduceMotion = useReducedMotion()
  const { allRooms, confirmation, resetBookingFlow } = useBooking()

  const [copied, setCopied] = useState(false)
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)

  useEffect(() => {
    if (!copied) return undefined
    const timer = window.setTimeout(() => {
      setCopied(false)
    }, 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  const handleCopyReference = async () => {
    if (!confirmation) return
    try {
      await navigator.clipboard.writeText(confirmation.referenceCode)
      setCopied(true)
    } catch {
      // Fallback for restricted clipboard contexts
      const textArea = document.createElement('textarea')
      textArea.value = confirmation.referenceCode
      textArea.setAttribute('readonly', '')
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.select()
      try {
        document.execCommand('copy')
        setCopied(true)
      } finally {
        document.body.removeChild(textArea)
      }
    }
  }

  const handleStartAnotherDemo = () => {
    resetBookingFlow()
    navigate('/booking')
  }

  if (!confirmation) {
    return (
      <BookingLayoutShell
        currentStep={3}
        eyebrow="Step 3 · Demo Confirmation"
        title="No Active Demo Confirmation"
        subtitle="Complete a demonstration booking request to generate a sample reference code and stay summary."
      >
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
          }
          className="mx-auto max-w-2xl"
        >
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
              <Info className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
              Demonstration Session
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium text-[var(--color-brown,#352820)] sm:text-3xl">
              No demonstration booking found
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base">
              There is currently no confirmed demo reservation saved in this session. Select a
              suite and dates to preview the full booking experience.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                to="/booking"
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Start Demo Booking
              </Button>
              <Button to="/rooms" variant="outline" size="md">
                Browse Rooms
              </Button>
            </div>
          </GlassPanel>
        </motion.div>
      </BookingLayoutShell>
    )
  }

  const imageError = failedImageSrc === confirmation.roomImage
  const matchedRoom = allRooms.find((room) => room.slug === confirmation.roomSlug)
  const roomImageAlt =
    matchedRoom?.imageAlt ??
    `${confirmation.roomName} — ${confirmation.roomCategory} demonstration preview`
  const isPortraitImage = confirmation.roomImage.includes('intro-sanctuary')
  const isWideImage = confirmation.roomImage.includes('hero-resort')
  const imageWidth = isPortraitImage ? 864 : isWideImage ? 1344 : 1152
  const imageHeight = isPortraitImage ? 1152 : isWideImage ? 756 : 864
  const createdLabel = formatCreatedAt(confirmation.createdAtIso)
  const trimmedSpecialRequests = confirmation.guest.specialRequests.trim()

  return (
    <BookingLayoutShell
      currentStep={3}
      eyebrow="Step 3 · Demo Confirmation"
      title="Demo Reservation Summary"
      subtitle="Your interactive demonstration itinerary has been prepared below."
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
        }
        className="mx-auto flex max-w-4xl flex-col gap-6"
      >
        {/* Celebratory Hero Reference Card */}
        <GlassPanel
          intensity="strong"
          elevated
          padding="lg"
          rounded="xl"
          className="border-[var(--color-bronze,#BF9270)]/40"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 260, damping: 20, delay: 0.08 }
              }
              className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/35 bg-gradient-to-br from-[var(--color-ivory-soft,#FFF7F0)] to-[var(--color-beige,#EDCDBB)]/75 text-[var(--color-bronze-deep,#8C6447)] shadow-[0_12px_28px_-10px_rgba(140,100,71,0.28)]"
            >
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </motion.div>

            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-bronze-deep,#8C6447)]">
              Demonstration Reference Generated
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-medium text-[var(--color-brown,#352820)] sm:text-4xl">
              Thank You, {confirmation.guest.fullName}
            </h2>

            {/* Reference Code + Copy */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-[var(--color-bronze,#BF9270)]/35 bg-white/80 px-4 py-3 shadow-[0_8px_24px_-12px_rgba(53,40,32,0.12)]">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]">
                Demo Reference
              </span>
              <span className="font-sans text-base font-semibold tracking-[0.1em] text-[var(--color-brown,#352820)] sm:text-lg">
                {confirmation.referenceCode}
              </span>
              <button
                type="button"
                onClick={handleCopyReference}
                aria-label={copied ? 'Demo reference copied' : 'Copy demo reference code'}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-bronze,#BF9270)]/40 bg-[var(--color-ivory-soft,#FFF7F0)] px-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--color-brown,#352820)] transition-colors duration-200 hover:border-[var(--color-bronze-deep,#8C6447)] hover:bg-[var(--color-beige,#EDCDBB)]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] sm:min-h-9 sm:px-3"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <span className="sr-only" aria-live="polite">
              {copied ? `Reference code ${confirmation.referenceCode} copied to clipboard.` : ''}
            </span>

            {createdLabel ? (
              <p className="mt-2.5 font-sans text-xs text-[var(--ink-secondary,#6E5647)]">
                Prepared on {createdLabel}
              </p>
            ) : null}
          </div>

          {/* Required Exact Demonstration Notice */}
          <div
            role="note"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--color-bronze,#BF9270)]/45 bg-[var(--color-beige,#EDCDBB)]/45 px-4 py-3.5 text-left"
          >
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
              aria-hidden="true"
            />
            <p className="m-0 font-sans text-sm font-medium leading-relaxed text-[var(--color-brown,#352820)]">
              This is a demonstration booking. Your reservation has not been submitted to the hotel.
            </p>
          </div>
        </GlassPanel>

        {/* Full Stay, Room, Guest & Pricing Recap */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Recap Column */}
          <GlassPanel
            intensity="medium"
            elevated
            padding="md"
            rounded="xl"
            className="border-[var(--glass-border-warm,rgba(191,146,112,0.28))] lg:col-span-7"
          >
            <div className="flex flex-col gap-5">
              {/* Suite Preview */}
              <div className="flex flex-col gap-4 border-b border-[var(--color-bronze,#BF9270)]/20 pb-5 sm:flex-row sm:items-center">
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/80 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/65 sm:w-44">
                  {!imageError ? (
                    <img
                      src={confirmation.roomImage}
                      alt={roomImageAlt}
                      width={imageWidth}
                      height={imageHeight}
                      decoding="async"
                      onError={() => setFailedImageSrc(confirmation.roomImage)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-full w-full flex-col items-center justify-center gap-1 p-3 text-center"
                    >
                      <BedDouble className="h-5 w-5 text-[var(--color-bronze,#BF9270)]" />
                      <span className="font-display text-sm font-medium text-[var(--color-brown,#352820)]">
                        {confirmation.roomName}
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <span className="inline-flex items-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)]/90 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--color-bronze-deep,#8C6447)]">
                    {confirmation.roomCategory}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-medium text-[var(--color-brown,#352820)]">
                    {confirmation.roomName}
                  </h2>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-sans text-xs text-[var(--ink-secondary,#6E5647)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Users
                        className="h-3.5 w-3.5 text-[var(--color-bronze,#BF9270)]"
                        aria-hidden="true"
                      />
                      <span>
                        {confirmation.adults} {confirmation.adults === 1 ? 'Adult' : 'Adults'}
                        {confirmation.children > 0
                          ? `, ${confirmation.children} ${
                              confirmation.children === 1 ? 'Child' : 'Children'
                            }`
                          : ''}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble
                        className="h-3.5 w-3.5 text-[var(--color-bronze,#BF9270)]"
                        aria-hidden="true"
                      />
                      <span>
                        {confirmation.rooms} {confirmation.rooms === 1 ? 'Room' : 'Rooms'}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 gap-3 border-b border-[var(--color-bronze,#BF9270)]/20 pb-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/60 bg-white/50 p-3.5">
                  <p className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--ink-secondary,#6E5647)]">
                    <Calendar
                      className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                      aria-hidden="true"
                    />
                    <span>Check-in</span>
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-[var(--color-brown,#352820)]">
                    {formatDisplayDate(confirmation.checkIn)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/60 bg-white/50 p-3.5">
                  <p className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--ink-secondary,#6E5647)]">
                    <Calendar
                      className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                      aria-hidden="true"
                    />
                    <span>Check-out</span>
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-[var(--color-brown,#352820)]">
                    {formatDisplayDate(confirmation.checkOut)}
                  </p>
                </div>
              </div>

              {/* Guest Details */}
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="min-w-0 sm:col-span-2">
                  <dt className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--ink-secondary,#6E5647)]">
                    <User
                      className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                      aria-hidden="true"
                    />
                    <span>Guest Name</span>
                  </dt>
                  <dd className="mt-1 break-words font-sans text-sm font-medium text-[var(--color-brown,#352820)]">
                    {confirmation.guest.fullName}
                  </dd>
                </div>

                <div className="min-w-0">
                  <dt className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--ink-secondary,#6E5647)]">
                    <Mail
                      className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                      aria-hidden="true"
                    />
                    <span>Email</span>
                  </dt>
                  <dd className="mt-1 break-all font-sans text-sm text-[var(--color-brown,#352820)]">
                    {confirmation.guest.email}
                  </dd>
                </div>

                <div className="min-w-0">
                  <dt className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--ink-secondary,#6E5647)]">
                    <Phone
                      className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                      aria-hidden="true"
                    />
                    <span>Phone</span>
                  </dt>
                  <dd className="mt-1 break-words font-sans text-sm text-[var(--color-brown,#352820)]">
                    {confirmation.guest.phone}
                  </dd>
                </div>

                {trimmedSpecialRequests ? (
                  <div className="min-w-0 sm:col-span-2">
                    <dt className="flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--ink-secondary,#6E5647)]">
                      <MessageSquareText
                        className="h-3.5 w-3.5 text-[var(--color-bronze-deep,#8C6447)]"
                        aria-hidden="true"
                      />
                      <span>Special Requests</span>
                    </dt>
                    <dd className="mt-1 whitespace-pre-line break-words font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)]">
                      {trimmedSpecialRequests}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </GlassPanel>

          {/* Right Pricing & Actions Column */}
          <GlassPanel
            intensity="strong"
            elevated
            padding="md"
            rounded="xl"
            className="flex flex-col justify-between gap-5 border-[var(--color-bronze,#BF9270)]/35 lg:col-span-5"
          >
            <div>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)]">
                Summary of Charges
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[var(--color-brown,#352820)]">
                Estimated Demo Total
              </h2>

              <dl className="mt-5 flex flex-col gap-3 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4 font-sans text-sm">
                <div className="flex items-baseline justify-between gap-3 text-[var(--ink-secondary,#6E5647)]">
                  <dt>
                    {confirmation.pricing.nights}{' '}
                    {confirmation.pricing.nights === 1 ? 'night' : 'nights'} ×{' '}
                    {confirmation.pricing.rooms}{' '}
                    {confirmation.pricing.rooms === 1 ? 'room' : 'rooms'}
                  </dt>
                  <dd className="shrink-0 font-medium tabular-nums text-[var(--color-brown,#352820)]">
                    {formatCurrency(
                      confirmation.pricing.pricePerNight,
                      confirmation.pricing.currencySymbol,
                    )}{' '}
                    / night
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-3 text-[var(--ink-secondary,#6E5647)]">
                  <dt>Estimated Subtotal</dt>
                  <dd className="shrink-0 font-medium tabular-nums text-[var(--color-brown,#352820)]">
                    {formatCurrency(
                      confirmation.pricing.estimatedSubtotal,
                      confirmation.pricing.currencySymbol,
                    )}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-3 text-[var(--ink-secondary,#6E5647)]">
                  <dt>
                    Configurable Demo Taxes ({confirmation.pricing.demoTaxRatePercent}%)
                  </dt>
                  <dd className="shrink-0 font-medium tabular-nums text-[var(--color-brown,#352820)]">
                    {formatCurrency(
                      confirmation.pricing.estimatedDemoTaxes,
                      confirmation.pricing.currencySymbol,
                    )}
                  </dd>
                </div>

                <div className="mt-1 flex items-baseline justify-between gap-3 border-t border-[var(--color-bronze,#BF9270)]/25 pt-3.5">
                  <dt className="font-display text-xl font-medium text-[var(--color-brown,#352820)]">
                    Estimated Demo Total
                  </dt>
                  <dd className="shrink-0 font-display text-2xl font-semibold tabular-nums text-[var(--color-brown,#352820)]">
                    {formatCurrency(
                      confirmation.pricing.estimatedDemoTotal,
                      confirmation.pricing.currencySymbol,
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-[var(--color-bronze,#BF9270)]/20 pt-4">
              <Button
                to="/rooms"
                variant="primary"
                size="md"
                fullWidth
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Browse Rooms
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="md"
                fullWidth
                leftIcon={<RotateCcw className="h-4 w-4" />}
                onClick={handleStartAnotherDemo}
              >
                Start Another Demo
              </Button>
              <Button to="/" variant="outline" size="md" fullWidth>
                Return Home
              </Button>
            </div>
          </GlassPanel>
        </div>
      </motion.div>
    </BookingLayoutShell>
  )
}

export default BookingConfirmationPage
