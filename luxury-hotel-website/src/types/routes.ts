export type AppRoutePath =
  | '/'
  | '/rooms'
  | '/booking'
  | '/booking/review'
  | '/booking/confirmation'
  | '/gallery'
  | '/facilities'
  | '/weddings-events'
  | '/contact'

export interface AppRouteMeta {
  path: AppRoutePath
  label: string
  description: string
  showInNav?: boolean
}

export const APP_ROUTES: readonly AppRouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    description: 'Flagship arrival experience and curated sanctuary overview.',
    showInNav: true,
  },
  {
    path: '/rooms',
    label: 'Rooms',
    description: 'Signature suites, villas, and accommodation overview.',
    showInNav: true,
  },
  {
    path: '/booking',
    label: 'Booking',
    description: 'Interactive demonstration stay, room, and guest reservation flow.',
    showInNav: false,
  },
  {
    path: '/booking/review',
    label: 'Review Booking',
    description: 'Review demonstration stay details, occupancy, and estimated totals.',
    showInNav: false,
  },
  {
    path: '/booking/confirmation',
    label: 'Booking Confirmation',
    description: 'Demonstration reservation summary and sample reference code.',
    showInNav: false,
  },
  {
    path: '/gallery',
    label: 'Gallery',
    description: 'Architectural photography and curated visual stories.',
    showInNav: true,
  },
  {
    path: '/facilities',
    label: 'Facilities',
    description: 'Spa sanctuary, pools, dining, and wellness amenities.',
    showInNav: true,
  },
  {
    path: '/weddings-events',
    label: 'Weddings & Events',
    description: 'Celebration venues and bespoke gathering enquiries.',
    showInNav: true,
  },
  {
    path: '/contact',
    label: 'Contact Us',
    description: 'Concierge location details and guest enquiries.',
    showInNav: true,
  },
] as const
