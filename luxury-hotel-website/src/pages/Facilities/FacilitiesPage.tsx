import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { FacilitiesCtaSection } from '@/components/facilities/FacilitiesCtaSection'
import { FacilitiesHeroSection } from '@/components/facilities/FacilitiesHeroSection'
import { FacilitiesOverviewSection } from '@/components/facilities/FacilitiesOverviewSection'
import { FacilitiesShowcaseSection } from '@/components/facilities/FacilitiesShowcaseSection'
import { FeaturedExperiencesSection } from '@/components/facilities/FeaturedExperiencesSection'
import { PageWrapper } from '@/components/layout/PageWrapper'
import facilitiesDataJson from '@/data/facilitiesData.json'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import type { FacilitiesData } from '@/types/facilities'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const FACILITIES_DATA = facilitiesDataJson as FacilitiesData

/**
 * Facilities & Guest Experiences page featuring a full-width cinematic hero,
 * asymmetric editorial overview, interactive bento category showcase with modal
 * deep-dives, alternating featured experience stories, and closing invitation CTA.
 */
export function FacilitiesPage() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useSmoothScroll()

  useGSAP(
    () => {
      const container = containerRef.current
      if (!container) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroItems = gsap.utils.toArray<HTMLElement>('[data-facilities-hero-reveal]', container)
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

        const heroParallaxEls = gsap.utils.toArray<HTMLElement>(
          '[data-facilities-hero-parallax]',
          container,
        )
        heroParallaxEls.forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -3, scale: 1.06 },
            {
              yPercent: 6,
              scale: 1.06,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('section') ?? el,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          )
        })

        const parallaxMediaEls = gsap.utils.toArray<HTMLElement>(
          '[data-parallax-media]',
          container,
        )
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
          '[data-facilities-hero-reveal], [data-facilities-hero-parallax], [data-parallax-media], [data-reveal-section], [data-reveal-item]',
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

  return (
    <PageWrapper paddedTop={false}>
      <div ref={containerRef} className="w-full overflow-x-clip">
        <FacilitiesHeroSection />

        <FacilitiesOverviewSection />

        <FacilitiesShowcaseSection
          id="facilities-showcase"
          categories={FACILITIES_DATA.categories}
        />

        <FeaturedExperiencesSection experiences={FACILITIES_DATA.featuredExperiences} />

        <FacilitiesCtaSection />
      </div>
    </PageWrapper>
  )
}

export default FacilitiesPage
