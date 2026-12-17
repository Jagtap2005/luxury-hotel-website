import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from '@/components/footer/Footer'
import { Navbar } from '@/components/navigation/Navbar'
import { usePageMetadata } from '@/hooks/usePageMetadata'

gsap.registerPlugin(ScrollTrigger)

export function MainLayout() {
  const { pathname, search, hash } = useLocation()
  const prevPathnameRef = useRef(pathname)

  usePageMetadata(pathname)

  useEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== pathname
    prevPathnameRef.current = pathname

    if (!pathnameChanged) {
      return undefined
    }

    const isWeddingsPlanIntent =
      pathname === '/weddings-events' &&
      new URLSearchParams(search).get('intent') === 'plan'

    if (!hash && !isWeddingsPlanIntent && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [pathname, search, hash])

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:border focus:border-[var(--color-bronze-deep,#8C6447)] focus:bg-[var(--color-ivory,#FFEDDD)] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:tracking-wide focus:text-[var(--color-brown,#352820)] focus:shadow-md"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default MainLayout
