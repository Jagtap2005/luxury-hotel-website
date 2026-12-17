/**
 * Shared TypeScript contracts for the Contact Us page, enquiry form,
 * configurable property details, location guidance, and guest FAQs.
 */

export const CONTACT_ENQUIRY_TYPES = [
  'Room Reservation',
  'Wedding & Events',
  'Corporate Events',
  'General Enquiry',
  'Other',
] as const

export type ContactEnquiryType = (typeof CONTACT_ENQUIRY_TYPES)[number]

export interface ContactInfoCardItem {
  readonly id: 'address' | 'phone' | 'email' | 'hours'
  readonly label: string
  readonly value: string
  readonly helperText: string
  readonly href?: string
  readonly isPlaceholder: boolean
}

export interface ContactSocialItem {
  readonly id: 'instagram' | 'facebook' | 'journal'
  readonly label: string
  readonly href: string
  readonly ariaLabel: string
  readonly isPlaceholder: boolean
}

export interface ContactLocationConfig {
  readonly heading: string
  readonly subtitle: string
  readonly locationTitle: string
  readonly addressPlaceholder: string
  readonly arrivalPlaceholder: string
  readonly mapEmbedUrl: string
  readonly directionsUrl: string
  readonly isPlaceholder: boolean
}

export interface ContactFaqItem {
  readonly id: string
  readonly question: string
  readonly answer: string
  readonly isPlaceholder: boolean
}

export interface ContactDataConfig {
  readonly infoCards: readonly ContactInfoCardItem[]
  readonly socials: readonly ContactSocialItem[]
  readonly location: ContactLocationConfig
  readonly faqs: readonly ContactFaqItem[]
}
