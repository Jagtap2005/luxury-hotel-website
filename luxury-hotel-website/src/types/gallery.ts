export type GalleryCategory =
  | 'Rooms & Suites'
  | 'Architecture'
  | 'Dining'
  | 'Nature'
  | 'Weddings & Events'

export type GalleryFilterOption = 'All' | GalleryCategory

export const GALLERY_FILTER_OPTIONS = [
  'All',
  'Rooms & Suites',
  'Architecture',
  'Dining',
  'Nature',
  'Weddings & Events',
] as const satisfies readonly GalleryFilterOption[]

export type GalleryLayoutSpan = 'featured' | 'wide' | 'tall' | 'standard'

export interface GalleryImageItem {
  readonly id: string
  readonly title: string
  readonly caption: string
  readonly category: GalleryCategory
  readonly span: GalleryLayoutSpan
  readonly image: string
  readonly alt: string
  readonly isPlaceholder: boolean
}
