import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GalleryCtaSection } from '@/components/gallery/GalleryCtaSection'
import { GalleryFilterBar } from '@/components/gallery/GalleryFilterBar'
import { GalleryHeroSection } from '@/components/gallery/GalleryHeroSection'
import { GalleryIntroSection } from '@/components/gallery/GalleryIntroSection'
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox'
import { GalleryMasonryGrid } from '@/components/gallery/GalleryMasonryGrid'
import { PageWrapper } from '@/components/layout/PageWrapper'
import galleryData from '@/data/galleryData.json'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import type { GalleryFilterOption, GalleryImageItem } from '@/types/gallery'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const GALLERY_ITEMS = galleryData as readonly GalleryImageItem[]

/**
 * Curated Gallery showcase page featuring full-bleed hero, visual journal
 * introduction, interactive category filtering, responsive bento/masonry grid,
 * portaled accessible lightbox, and closing twilight CTA.
 */
export function GalleryPage() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [activeCategory, setActiveCategory] = useState<GalleryFilterOption>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useSmoothScroll()

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') {
      return GALLERY_ITEMS
    }
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const handleCategoryChange = useCallback((category: GalleryFilterOption) => {
    setActiveCategory(category)
    setLightboxIndex(null)
  }, [])

  // Keep ScrollTrigger positions accurate after category filtering changes grid height
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [activeCategory])

  useGSAP(
    () => {
      const container = containerRef.current
      if (!container) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroItems = gsap.utils.toArray<HTMLElement>('[data-gallery-hero-reveal]', container)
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
          '[data-gallery-hero-reveal], [data-reveal-section], [data-reveal-item]',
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
        <GalleryHeroSection />

        <GalleryIntroSection />

        <GalleryFilterBar
          id="gallery-collection"
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          totalCount={GALLERY_ITEMS.length}
          filteredCount={filteredItems.length}
        />

        <GalleryMasonryGrid
          items={filteredItems}
          onSelectImage={(index) => setLightboxIndex(index)}
        />

        <GalleryLightbox
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
        />

        <GalleryCtaSection />
      </div>
    </PageWrapper>
  )
}

export default GalleryPage
