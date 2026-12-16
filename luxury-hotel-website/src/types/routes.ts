export type AppRoutePath =
  | '/'
  | '/rooms'
  | '/gallery'
  | '/facilities'
  | '/weddings-events'
  | '/contact'

export interface AppRouteMeta {
  path: AppRoutePath
  label: string
  description: string
}

export const APP_ROUTES: readonly AppRouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    description: 'Flagship arrival experience and curated sanctuary overview.',
  },
  {
    path: '/rooms',
    label: 'Rooms',
    description: 'Signature suites, villas, and accommodation overview.',
  },
  {
    path: '/gallery',
    label: 'Gallery',
    description: 'Architectural photography and curated visual stories.',
  },
  {
    path: '/facilities',
    label: 'Facilities',
    description: 'Spa sanctuary, pools, dining, and wellness amenities.',
  },
  {
    path: '/weddings-events',
    label: 'Weddings & Events',
    description: 'Celebration venues and bespoke gathering enquiries.',
  },
  {
    path: '/contact',
    label: 'Contact Us',
    description: 'Concierge location details and guest enquiries.',
  },
] as const
