export type RoomCategory =
  | 'Deluxe Room'
  | 'Premium Room'
  | 'Executive Suite'
  | 'Luxury Suite'

export type RoomSortOption = 'featured' | 'price-asc' | 'price-desc'

export const ROOM_CATEGORIES: readonly RoomCategory[] = [
  'Deluxe Room',
  'Premium Room',
  'Executive Suite',
  'Luxury Suite',
] as const

export interface RoomItem {
  readonly id: string
  readonly slug: string
  readonly name: string
  readonly category: RoomCategory
  readonly shortDescription: string
  readonly description: string
  readonly maxGuests: number
  readonly bedType: string
  readonly sizeSqm: number
  readonly sizeLabel: string
  readonly viewLabel: string
  readonly pricePerNight: number
  readonly currencySymbol: string
  readonly priceNote: string
  readonly isPlaceholder: boolean
  readonly image: string
  readonly imageAlt: string
  readonly features: readonly string[]
}
