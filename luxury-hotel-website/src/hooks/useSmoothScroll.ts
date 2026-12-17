import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

export interface UseSmoothScrollOptions {
  enabled?: boolean
  duration?: number
}

/**
 * Smooth-scroll integration using Lenis synchronized with GSAP ScrollTrigger.
 * Automatically bypassed when `prefers-reduced-motion: reduce` is active.
 */
export function useSmoothScroll({ enabled = true, duration = 1.15 }: UseSmoothScrollOptions = {}): void {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      return
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) {
      return
    }

    let lenis: Lenis | null = null
    let unsubscribeScroll: (() => void) | null = null
    let tickerCallback: ((time: number) => void) | null = null

    const initLenis = () => {
      if (lenis || mediaQuery.matches) return

      lenis = new Lenis({
        duration,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        autoRaf: false,
        respectReducedMotion: true,
      })

      unsubscribeScroll = lenis.on('scroll', () => {
        ScrollTrigger.update()
      })

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000)
      }

      gsap.ticker.add(tickerCallback)
      gsap.ticker.lagSmoothing(0)
    }

    const destroyLenis = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback)
        tickerCallback = null
      }
      if (unsubscribeScroll) {
        unsubscribeScroll()
        unsubscribeScroll = null
      }
      if (lenis) {
        lenis.destroy()
        lenis = null
      }
      gsap.ticker.lagSmoothing(500, 33)
    }

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        destroyLenis()
      } else {
        initLenis()
      }
    }

    initLenis()
    mediaQuery.addEventListener('change', handleMotionPreferenceChange)

    return () => {
      mediaQuery.removeEventListener('change', handleMotionPreferenceChange)
      destroyLenis()
    }
  }, [enabled, duration])
}

export default useSmoothScroll
