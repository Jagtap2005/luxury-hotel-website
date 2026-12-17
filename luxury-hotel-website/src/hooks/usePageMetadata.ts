import { useEffect } from 'react'
import { SITE_CONFIG } from '@/data/siteConfig'

export interface PageMetadata {
  readonly title: string
  readonly description: string
  readonly robots?: string
}

const BRAND_NAME = SITE_CONFIG.brandName

const ROUTE_METADATA: Record<string, PageMetadata> = {
  '/': {
    title: `${BRAND_NAME} — Luxury Hotel & Resort Showcase`,
    description:
      'Editorial luxury hotel & resort showcase featuring serene glassmorphism, suite previews, wellness concepts, and interactive reservation demonstrations.',
    robots: 'index, follow',
  },
  '/rooms': {
    title: `Rooms & Suites — ${BRAND_NAME}`,
    description:
      'Explore curated rooms, private garden villas, and sunlit suites with indicative demonstration rates and interactive filtering.',
    robots: 'index, follow',
  },
  '/booking': {
    title: `Reserve Your Stay (Demo) — ${BRAND_NAME}`,
    description:
      'Select your preferred suite, stay dates, and party details in our interactive demonstration booking experience.',
    robots: 'index, follow',
  },
  '/booking/review': {
    title: `Review Demo Booking — ${BRAND_NAME}`,
    description:
      'Review your selected accommodation, travel dates, guest contact details, and configurable demonstration pricing breakdown.',
    robots: 'index, follow',
  },
  '/booking/confirmation': {
    title: `Demo Booking Confirmation — ${BRAND_NAME}`,
    description:
      'View your client-side demonstration reservation reference code and stay itinerary summary.',
    robots: 'index, follow',
  },
  '/gallery': {
    title: `Gallery — ${BRAND_NAME}`,
    description:
      'Browse illustrative architectural, suite, dining, and celebration frames from the visual showcase collection.',
    robots: 'index, follow',
  },
  '/facilities': {
    title: `Facilities & Experiences — ${BRAND_NAME}`,
    description:
      'Discover configurable spa sanctuary, poolside leisure, dining, and guest experience concepts designed for unhurried stays.',
    robots: 'index, follow',
  },
  '/weddings-events': {
    title: `Weddings & Events — ${BRAND_NAME}`,
    description:
      'Explore proposed wedding venues, celebration formats, corporate gathering concepts, and our interactive event enquiry demo.',
    robots: 'index, follow',
  },
  '/contact': {
    title: `Contact Us — ${BRAND_NAME}`,
    description:
      'View configurable concierge contact placeholders, arrival guidance, frequently asked questions, and our interactive enquiry form.',
    robots: 'index, follow',
  },
}

const NOT_FOUND_METADATA: PageMetadata = {
  title: `Page Not Found (404) — ${BRAND_NAME}`,
  description:
    'The requested page could not be found. Return to the sanctuary homepage to explore rooms, facilities, and enquiries.',
  robots: 'noindex, nofollow',
}

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/'
  }
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed.toLowerCase() || '/'
}

function upsertMetaTag(
  attributeName: 'name' | 'property',
  attributeValue: string,
  content: string,
): void {
  if (typeof document === 'undefined') {
    return
  }

  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attributeName}="${attributeValue}"]`,
  )

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attributeName, attributeValue)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

/**
 * Resolves metadata for a given route pathname (or falls back to 404 metadata).
 */
export function getRouteMetadata(pathname: string): PageMetadata {
  const normalized = normalizePathname(pathname)
  return ROUTE_METADATA[normalized] ?? NOT_FOUND_METADATA
}

/**
 * Synchronizes `document.title`, meta description, Open Graph, Twitter, and
 * robots metadata whenever the active route pathname changes.
 */
export function usePageMetadata(pathname: string): void {
  useEffect(() => {
    if (typeof document === 'undefined') {
      return
    }

    const meta = getRouteMetadata(pathname)
    document.title = meta.title

    upsertMetaTag('name', 'description', meta.description)
    upsertMetaTag('name', 'robots', meta.robots ?? 'index, follow')
    upsertMetaTag('property', 'og:title', meta.title)
    upsertMetaTag('property', 'og:description', meta.description)
    upsertMetaTag('name', 'twitter:title', meta.title)
    upsertMetaTag('name', 'twitter:description', meta.description)
  }, [pathname])
}

export default usePageMetadata
