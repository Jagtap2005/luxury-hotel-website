/**
 * Central site configuration and navigation registry.
 *
 * Replace all placeholder strings below with your actual property details
 * before deploying to production.
 */

export interface NavLinkItem {
  readonly path: string
  readonly label: string
}

export interface SocialLinkItem {
  readonly id: 'instagram' | 'facebook' | 'journal'
  readonly label: string
  readonly href: string
  readonly ariaLabel: string
}

export interface ContactConfig {
  readonly address: string
  readonly phone: string
  readonly email: string
  readonly hours: string
}

export interface SiteConfig {
  readonly brandName: string
  readonly tagline: string
  readonly description: string
  readonly contact: ContactConfig
  readonly socials: readonly SocialLinkItem[]
  readonly copyright: string
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { path: '/', label: 'Home' },
  { path: '/rooms', label: 'Rooms' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/facilities', label: 'Facilities' },
  { path: '/weddings-events', label: 'Weddings & Events' },
  { path: '/contact', label: 'Contact Us' },
] as const

export const SITE_CONFIG: SiteConfig = {
  // Editable brand name placeholder
  brandName: 'THE GRAND SANCTUARY',
  // Editable tagline placeholder
  tagline: 'Editable Resort Tagline Placeholder',
  // Editable brand narrative placeholder
  description:
    'Editable luxury hospitality description placeholder for brand narrative and guest welcome.',
  // Editable contact placeholders — replace with real property details
  contact: {
    address: 'Editable Street Address Placeholder, Destination',
    phone: '+00 000 000 0000',
    email: 'concierge@brand-placeholder.example',
    hours: 'Concierge Hours Placeholder',
  },
  // Editable social placeholders — replace href values with real profile URLs
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      href: '#social-placeholder',
      ariaLabel: 'Instagram placeholder link',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: '#social-placeholder',
      ariaLabel: 'Facebook placeholder link',
    },
    {
      id: 'journal',
      label: 'Website / Journal',
      href: '#social-placeholder',
      ariaLabel: 'Resort journal placeholder link',
    },
  ],
  // Editable copyright placeholder — {year} is replaced dynamically in Footer
  copyright: '© {year} Editable Brand Name Placeholder. All rights reserved.',
} as const
