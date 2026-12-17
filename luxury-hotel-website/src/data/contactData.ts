import { SITE_CONFIG } from '@/data/siteConfig'
import type { ContactDataConfig } from '@/types/contact'

/**
 * Editable placeholder dataset for the Contact Us page.
 *
 * Replace all placeholder strings, href targets, and empty map/directions URLs
 * with verified property details before production launch.
 */
export const CONTACT_DATA: ContactDataConfig = {
  infoCards: [
    {
      id: 'address',
      label: 'Property Address',
      value: SITE_CONFIG.contact.address,
      helperText: 'Editable placeholder — replace with verified property address',
      isPlaceholder: true,
    },
    {
      id: 'phone',
      label: 'Telephone',
      value: SITE_CONFIG.contact.phone,
      helperText: 'Editable placeholder — replace with verified property contact',
      href: 'tel:+000000000000',
      isPlaceholder: true,
    },
    {
      id: 'email',
      label: 'Concierge Email',
      value: SITE_CONFIG.contact.email,
      helperText: 'Editable placeholder — replace with verified property contact',
      href: `mailto:${SITE_CONFIG.contact.email}`,
      isPlaceholder: true,
    },
    {
      id: 'hours',
      label: 'Concierge Hours',
      value: SITE_CONFIG.contact.hours,
      helperText: 'Editable placeholder — replace with verified reception and desk hours',
      isPlaceholder: true,
    },
  ],
  socials: SITE_CONFIG.socials.map((social) => ({
    id: social.id,
    label: social.label,
    href: social.href,
    ariaLabel: social.ariaLabel,
    isPlaceholder: true,
  })),
  location: {
    heading: 'Find Your Way to Us',
    subtitle:
      'Replace the placeholder map URL, street address, and arrival notes below with verified property coordinates and transfer guidance.',
    locationTitle: `${SITE_CONFIG.brandName} — Location Placeholder`,
    addressPlaceholder: SITE_CONFIG.contact.address,
    arrivalPlaceholder:
      'Editable arrival & transfer guidance placeholder — add verified airport distances, valet notes, and private transfer instructions before launch.',
    mapEmbedUrl: '',
    directionsUrl: '',
    isPlaceholder: true,
  },
  faqs: [
    {
      id: 'room-availability',
      question: 'How can I check suite availability or request a room reservation?',
      answer:
        'You can explore room categories on the Rooms page (/rooms) and submit a reservation request through the Booking page (/booking), or select "Room Reservation" in the enquiry form above.',
      isPlaceholder: true,
    },
    {
      id: 'weddings-events',
      question: 'Where can I enquire about weddings, private celebrations, or corporate gatherings?',
      answer:
        'Visit our Weddings & Events page (/weddings-events) to browse venue spaces and celebration packages, or choose "Wedding & Events" or "Corporate Events" in the enquiry form on this page.',
      isPlaceholder: true,
    },
    {
      id: 'contact-channels',
      question: 'Are the telephone, email, and address details on this page final?',
      answer:
        'No — the contact cards, social links, and enquiry form currently use editable placeholders and a client-side demo confirmation. Replace the entries in src/data/siteConfig.ts and src/data/contactData.ts with verified property details prior to launch.',
      isPlaceholder: true,
    },
    {
      id: 'special-arrangements',
      question: 'Can guests request special arrival arrangements or accessibility support?',
      answer:
        'Yes. Once verified concierge policies are configured, guests may note dietary preferences, private transfer requests, or accessibility needs in the enquiry message field. Exact arrival policies and lead times are placeholder text until finalized by the property.',
      isPlaceholder: true,
    },
  ],
} as const
