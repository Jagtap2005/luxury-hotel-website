export type FacilityLayoutVariant = 'featured' | 'wide' | 'standard'

export interface FacilityCategoryItem {
  readonly id: string
  readonly title: string
  readonly categoryBadge: string
  readonly shortDescription: string
  readonly detailedDescription: string
  readonly tags: readonly string[]
  readonly layout: FacilityLayoutVariant
  readonly image: string
  readonly imageAlt: string
  readonly placeholderNote: string
  readonly isPlaceholder: boolean
  readonly linkedExperienceId?: string
}

export interface FeaturedExperienceItem {
  readonly id: string
  readonly eyebrow: string
  readonly title: string
  readonly description: string
  readonly highlights: readonly string[]
  readonly placeholderNote: string
  readonly image: string
  readonly imageAlt: string
  readonly align: 'image-left' | 'image-right'
}

export interface FacilitiesData {
  readonly categories: readonly FacilityCategoryItem[]
  readonly featuredExperiences: readonly FeaturedExperienceItem[]
}
