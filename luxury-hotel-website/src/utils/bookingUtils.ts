import {
  addDays,
  differenceInCalendarDays,
  format,
  isAfter,
  isBefore,
  isValid,
  parseISO,
  startOfToday,
} from 'date-fns'
import { z } from 'zod'
import type {
  BookingPricingBreakdown,
  BookingStayDates,
  GuestDetailsValues,
  StayDateValidationResult,
} from '@/types/booking'
import type { RoomItem } from '@/types/room'

/**
 * Configurable demonstration tax rate percentage used for preview totals only.
 */
export const DEMO_TAX_RATE_PERCENT = 12

export const BOOKING_STORAGE_KEY = 'luxury_hotel_demo_booking_v1'

export const BOOKING_PARTY_LIMITS = {
  adults: { min: 1, max: 8 },
  children: { min: 0, max: 6 },
  rooms: { min: 1, max: 5 },
} as const

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const PHONE_PATTERN = /^[+]?[\d\s()-]{7,20}$/
const DEMO_REF_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

const emailSchema = z.string().trim().email()

export function parseStrictIsoDate(isoDate: string): Date | null {
  if (!ISO_DATE_PATTERN.test(isoDate)) {
    return null
  }
  const parsed = parseISO(isoDate)
  if (!isValid(parsed)) {
    return null
  }
  return format(parsed, 'yyyy-MM-dd') === isoDate ? parsed : null
}

export function getDefaultStayDates(): BookingStayDates {
  const tomorrow = addDays(startOfToday(), 1)
  const checkOut = addDays(tomorrow, 2)
  return {
    checkIn: format(tomorrow, 'yyyy-MM-dd'),
    checkOut: format(checkOut, 'yyyy-MM-dd'),
  }
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseStrictIsoDate(checkIn)
  const end = parseStrictIsoDate(checkOut)
  if (!start || !end) {
    return 0
  }
  const diff = differenceInCalendarDays(end, start)
  return diff > 0 ? diff : 0
}

export function validateStayDates(checkIn: string, checkOut: string): StayDateValidationResult {
  const today = startOfToday()
  const checkInDate = parseStrictIsoDate(checkIn)
  const checkOutDate = parseStrictIsoDate(checkOut)

  let checkInError: string | undefined
  let checkOutError: string | undefined

  if (!checkIn) {
    checkInError = 'Select a check-in date.'
  } else if (!checkInDate) {
    checkInError = 'Enter a valid check-in date.'
  } else if (isBefore(checkInDate, today)) {
    checkInError = 'Check-in cannot be in the past.'
  }

  if (!checkOut) {
    checkOutError = 'Select a check-out date.'
  } else if (!checkOutDate) {
    checkOutError = 'Enter a valid check-out date.'
  } else if (checkInDate && !isAfter(checkOutDate, checkInDate)) {
    checkOutError = 'Check-out must be after check-in.'
  }

  const isValidStay = !checkInError && !checkOutError
  const nights = isValidStay ? calculateNights(checkIn, checkOut) : 0

  return {
    isValid: isValidStay,
    ...(checkInError ? { checkInError } : {}),
    ...(checkOutError ? { checkOutError } : {}),
    nights,
  }
}

export function calculateBookingPricing(
  room: RoomItem,
  nights: number,
  roomCount: number,
): BookingPricingBreakdown {
  const safeNights = Number.isFinite(nights) && nights > 0 ? Math.floor(nights) : 0
  const safeRooms = Number.isFinite(roomCount) && roomCount > 0 ? Math.floor(roomCount) : 1

  const estimatedSubtotal = room.pricePerNight * safeNights * safeRooms
  const estimatedDemoTaxes = Math.round(estimatedSubtotal * (DEMO_TAX_RATE_PERCENT / 100))
  const estimatedDemoTotal = estimatedSubtotal + estimatedDemoTaxes

  return {
    pricePerNight: room.pricePerNight,
    nights: safeNights,
    rooms: safeRooms,
    estimatedSubtotal,
    demoTaxRatePercent: DEMO_TAX_RATE_PERCENT,
    estimatedDemoTaxes,
    estimatedDemoTotal,
    currencySymbol: room.currencySymbol,
  }
}

export function generateDemoBookingReference(): string {
  let suffix = ''
  for (let i = 0; i < 6; i += 1) {
    const idx = Math.floor(Math.random() * DEMO_REF_CHARS.length)
    suffix += DEMO_REF_CHARS[idx]
  }
  return `DEMO-LUX-${suffix}`
}

export function formatDisplayDate(isoDate: string): string {
  const parsed = parseStrictIsoDate(isoDate)
  if (!parsed) {
    return isoDate.trim() || 'Flexible'
  }
  return format(parsed, 'EEE, MMM d, yyyy')
}

export function isValidGuestDetails(guest: GuestDetailsValues): boolean {
  const fullName = guest.fullName.trim()
  if (fullName.length < 2 || fullName.length > 100) {
    return false
  }
  if (!emailSchema.safeParse(guest.email).success) {
    return false
  }
  const phone = guest.phone.trim()
  const digitCount = phone.replace(/\D/g, '').length
  if (!PHONE_PATTERN.test(phone) || digitCount < 7) {
    return false
  }
  if (guest.specialRequests.length > 500) {
    return false
  }
  return true
}
