export type EventTypeOption =
  | 'Wedding Celebration'
  | 'Engagement Ceremony'
  | 'Reception & Gala'
  | 'Pre-Wedding Function'
  | 'Corporate Gathering'
  | 'Conference / Executive Retreat'
  | 'Private Celebration'

export const EVENT_TYPE_OPTIONS = [
  'Wedding Celebration',
  'Engagement Ceremony',
  'Reception & Gala',
  'Pre-Wedding Function',
  'Corporate Gathering',
  'Conference / Executive Retreat',
  'Private Celebration',
] as const satisfies readonly EventTypeOption[]

export type VenuePreferenceOption =
  | 'Grand Banquet Hall'
  | 'Wedding Gardens & Lawns'
  | 'Poolside Celebrations'
  | 'Corporate Salon & Meeting Suite'
  | 'Flexible / Concierge Recommendation'

export const VENUE_PREFERENCE_OPTIONS = [
  'Grand Banquet Hall',
  'Wedding Gardens & Lawns',
  'Poolside Celebrations',
  'Corporate Salon & Meeting Suite',
  'Flexible / Concierge Recommendation',
] as const satisfies readonly VenuePreferenceOption[]

export interface VenueShowcaseItem {
  id: string
  slug: string
  categoryLabel: string
  title: VenuePreferenceOption
  tagline: string
  description: string
  atmosphereNote: string
  placeholderNote: string
  image: string
  imageAlt: string
}

export interface CelebrationExperienceItem {
  id: string
  category: string
  title: string
  description: string
  placeholderNote: string
  image: string
  imageAlt: string
}

export interface VenueHighlightItem {
  id: string
  label: string
  title: string
  description: string
  settingNote: string
}

export interface CorporateFormatItem {
  id: string
  category: string
  title: string
  description: string
}

export interface EventsGalleryItem {
  id: string
  title: string
  category: string
  image: string
  imageAlt: string
}

export interface EventEnquiryFormValues {
  fullName: string
  email: string
  phone: string
  eventType: EventTypeOption
  preferredDate: string
  expectedGuests: number
  preferredVenue: VenuePreferenceOption
  additionalRequirements: string
}

export interface WeddingsData {
  venues: VenueShowcaseItem[]
  experiences: CelebrationExperienceItem[]
  venueHighlights: VenueHighlightItem[]
  corporateFormats: CorporateFormatItem[]
  gallery: EventsGalleryItem[]
}
