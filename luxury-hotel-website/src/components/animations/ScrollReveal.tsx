import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ReactNode } from 'react'
import { useRef } from 'react'
import { cn } from '@/lib/cn'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  yOffset?: number
  duration?: number
}

/**
 * Reusable GSAP ScrollTrigger reveal container for editorial blocks.
 * Wrapped in `gsap.matchMedia()` so `prefers-reduced-motion: reduce` skips transforms cleanly.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  yOffset = 22,
  duration = 0.8,
}: ScrollRevealProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  useGSAP(
    () => {
      const el = wrapperRef.current
      if (!el) return

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(el, {
          y: yOffset,
          opacity: 0,
          duration,
          delay,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        })
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(el, { clearProps: 'all' })
      })

      return () => {
        mm.revert()
      }
    },
    { scope: wrapperRef, dependencies: [delay, yOffset, duration] },
  )

  return (
    <div ref={wrapperRef} className={cn(className)}>
      {children}
    </div>
  )
}

export default ScrollReveal
