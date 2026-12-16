import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lazy, Suspense, useRef } from 'react'
import { BookingWidget } from '@/components/booking/BookingWidget'
import { FacilitiesPreviewSection } from '@/components/home/FacilitiesPreviewSection'
import { FeaturedRoomsSection } from '@/components/home/FeaturedRoomsSection'
import { FinalCtaSection } from '@/components/home/FinalCtaSection'
import { GalleryPreviewSection } from '@/components/home/GalleryPreviewSection'
import { HeroSection } from '@/components/home/HeroSection'
import { HotelIntroSection } from '@/components/home/HotelIntroSection'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { WeddingsEventsSection } from '@/components/home/WeddingsEventsSection'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const AmbientShimmer = lazy(() => import('@/components/3d/AmbientShimmer'))

/**
 * Flagship homepage composing the full editorial sanctuary journey with
 * Lenis smooth scroll, GSAP ScrollTrigger orchestration, and lazy 3D ambient shimmer.
 */
export function HomePage() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useSmoothScroll()

  useGSAP(
    () => {
      const container = containerRef.current
      if (!container) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Hero entrance stagger
        const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero-reveal]', container)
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

        // 2. Subtle hero background parallax
        const heroParallaxEls = gsap.utils.toArray<HTMLElement>('[data-hero-parallax]', container)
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

        // 3. Subtle editorial media parallax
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

        // 4. Scroll-triggered section & card reveals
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
          '[data-hero-reveal], [data-reveal-section], [data-reveal-item]',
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
        <HeroSection
          ambientLayer={
            <Suspense fallback={null}>
              <AmbientShimmer />
            </Suspense>
          }
        />

        <BookingWidget className="-mt-14 sm:-mt-20 relative z-20 px-4" />

        <HotelIntroSection />
        <FeaturedRoomsSection />
        <FacilitiesPreviewSection />
        <WeddingsEventsSection />
        <GalleryPreviewSection />
        <TestimonialsSection />
        <FinalCtaSection />
      </div>
    </PageWrapper>
  )
}

export default HomePage
