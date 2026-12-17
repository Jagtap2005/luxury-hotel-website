import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { CorporateEventsSection } from '@/components/weddings/CorporateEventsSection'
import { EventEnquiryForm } from '@/components/weddings/EventEnquiryForm'
import { EventsGalleryPreviewSection } from '@/components/weddings/EventsGalleryPreviewSection'
import { GuestAccommodationSection } from '@/components/weddings/GuestAccommodationSection'
import { VenueHighlightsSection } from '@/components/weddings/VenueHighlightsSection'
import { VenueShowcaseSection } from '@/components/weddings/VenueShowcaseSection'
import { WeddingExperiencesSection } from '@/components/weddings/WeddingExperiencesSection'
import { WeddingHeroSection } from '@/components/weddings/WeddingHeroSection'
import { WeddingIntroSection } from '@/components/weddings/WeddingIntroSection'
import { WeddingsCtaSection } from '@/components/weddings/WeddingsCtaSection'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import type { EventTypeOption, VenuePreferenceOption } from '@/types/weddings'

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface EnquiryPresetState {
  eventType?: EventTypeOption
  venue?: VenuePreferenceOption
  version: number
}

/**
 * Flagship Weddings & Events page composing all 10 luxury editorial sections,
 * smooth Lenis + GSAP ScrollTrigger orchestration, query-intent scrolling,
 * and interactive CTA-to-enquiry preset synchronization.
 */
export function WeddingsEventsPage() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [searchParams] = useSearchParams()
  const intent = searchParams.get('intent')

  const [enquiryPreset, setEnquiryPreset] = useState<EnquiryPresetState>({
    version: 0,
  })

  useSmoothScroll()

  const scrollToSection = useCallback((sectionId: string) => {
    if (typeof window === 'undefined') return
    const target = document.getElementById(sectionId)
    if (!target) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [])

  useEffect(() => {
    if (intent !== 'plan') return undefined

    let rafId = 0
    const timeoutId = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(() => {
        scrollToSection('event-enquiry')
      })
    }, 90)

    return () => {
      window.clearTimeout(timeoutId)
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [intent, scrollToSection])

  useGSAP(
    () => {
      const container = containerRef.current
      if (!container) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Hero entrance stagger
        const heroItems = gsap.utils.toArray<HTMLElement>('[data-wedding-hero-reveal]', container)
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 24,
            opacity: 0,
            duration: 0.9,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          })
        }

        // 2. Subtle editorial media parallax
        const parallaxMediaEls = gsap.utils.toArray<HTMLElement>('[data-parallax-media]', container)
        parallaxMediaEls.forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -4, scale: 1.05 },
            {
              yPercent: 4,
              scale: 1.05,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            },
          )
        })

        // 3. Scroll-triggered section & card reveals
        const revealSections = gsap.utils.toArray<HTMLElement>('[data-reveal-section]', container)
        revealSections.forEach((section) => {
          const items = gsap.utils.toArray<HTMLElement>('[data-reveal-item]', section)

          if (items.length > 0) {
            gsap.from(items, {
              y: 26,
              opacity: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: section,
                start: 'top 84%',
                once: true,
              },
            })
          } else {
            gsap.from(section, {
              y: 24,
              opacity: 0,
              duration: 0.85,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                once: true,
              },
            })
          }
        })

        // Standalone reveal items outside [data-reveal-section]
        const allRevealItems = gsap.utils.toArray<HTMLElement>('[data-reveal-item]', container)
        const standaloneItems = allRevealItems.filter(
          (item) => !item.closest('[data-reveal-section]'),
        )
        standaloneItems.forEach((item) => {
          gsap.from(item, {
            y: 22,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: item,
              start: 'top 86%',
              once: true,
            },
          })
        })

        ScrollTrigger.refresh()
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        const animatedTargets = gsap.utils.toArray<HTMLElement>(
          '[data-wedding-hero-reveal], [data-parallax-media], [data-reveal-section], [data-reveal-item]',
          container,
        )
        if (animatedTargets.length > 0) {
          gsap.set(animatedTargets, { clearProps: 'all' })
        }
      })

      return () => {
        mm.revert()
      }
    },
    { scope: containerRef },
  )

  const handlePlanWedding = useCallback(() => {
    setEnquiryPreset((prev) => ({
      eventType: 'Wedding Celebration',
      venue: 'Flexible / Concierge Recommendation',
      version: prev.version + 1,
    }))
    scrollToSection('event-enquiry')
  }, [scrollToSection])

  const handleExploreVenues = useCallback(() => {
    scrollToSection('wedding-venues')
  }, [scrollToSection])

  const handleSelectVenue = useCallback(
    (venue: VenuePreferenceOption) => {
      setEnquiryPreset((prev) => ({
        eventType: undefined,
        venue,
        version: prev.version + 1,
      }))
      scrollToSection('event-enquiry')
    },
    [scrollToSection],
  )

  const handlePlanCorporateEvent = useCallback(() => {
    setEnquiryPreset((prev) => ({
      eventType: 'Corporate Gathering',
      venue: 'Corporate Salon & Meeting Suite',
      version: prev.version + 1,
    }))
    scrollToSection('event-enquiry')
  }, [scrollToSection])

  const handleStartEnquiry = useCallback(() => {
    scrollToSection('event-enquiry')
  }, [scrollToSection])

  return (
    <PageWrapper paddedTop={false}>
      <div ref={containerRef} className="w-full overflow-x-clip">
        <WeddingHeroSection
          onPlanWedding={handlePlanWedding}
          onExploreVenues={handleExploreVenues}
        />

        <WeddingIntroSection />

        <VenueShowcaseSection onSelectVenue={handleSelectVenue} />

        <WeddingExperiencesSection />

        <VenueHighlightsSection />

        <GuestAccommodationSection />

        <CorporateEventsSection onPlanCorporateEvent={handlePlanCorporateEvent} />

        <EventsGalleryPreviewSection />

        <EventEnquiryForm
          id="event-enquiry"
          presetEventType={enquiryPreset.eventType}
          presetVenue={enquiryPreset.venue}
          presetVersion={enquiryPreset.version}
        />

        <WeddingsCtaSection onStartEnquiry={handleStartEnquiry} />
      </div>
    </PageWrapper>
  )
}

export default WeddingsEventsPage
