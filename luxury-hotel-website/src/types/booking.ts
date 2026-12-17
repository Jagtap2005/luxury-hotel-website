export interface BookingStayDates {
  checkIn: string
  checkOut: string
}

export interface BookingParty {
  adults: number
  children: number
  rooms: number
}

export interface GuestDetailsValues {
  fullName: string
  email: string
  phone: string
  specialRequests: string
}

export interface BookingPricingBreakdown {
  pricePerNight: number
  nights: number
  rooms: number
  estimatedSubtotal: number
  demoTaxRatePercent: number
  estimatedDemoTaxes: number
  estimatedDemoTotal: number
  currencySymbol: string
}

export interface BookingDraftState {
  roomSlug: string
  checkIn: string
  checkOut: string
  adults: number
  children: number
  rooms: number
  guest: GuestDetailsValues
}

export interface BookingConfirmationRecord {
  referenceCode: string
  createdAtIso: string
  roomSlug: string
  roomName: string
  roomCategory: string
  roomImage: string
  checkIn: string
  checkOut: string
  adults: number
  children: number
  rooms: number
  guest: GuestDetailsValues
  pricing: BookingPricingBreakdown
}

export interface StayDateValidationResult {
  isValid: boolean
  checkInError?: string
  checkOutError?: string
  nights: number
}
