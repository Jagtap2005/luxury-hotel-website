import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BrandLogo } from '@/components/common/BrandLogo'
import { MobileDrawer } from '@/components/navigation/MobileDrawer'
import { Button } from '@/components/ui/Button'
import { NAV_LINKS, SITE_CONFIG } from '@/data/siteConfig'
import { cn } from '@/lib/cn'

const SCROLL_THRESHOLD = 24
const HIDE_AFTER_Y = 88
const SCROLL_DIRECTION_THRESHOLD = 6

export function Navbar() {
  const { pathname } = useLocation()
  const headerRef = useRef<HTMLElement>(null)
  const lastScrollYRef = useRef<number>(
    typeof window !== 'undefined' ? Math.max(0, window.scrollY) : 0,
  )

  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > SCROLL_THRESHOLD : false,
  )
  const [isHidden, setIsHidden] = useState(false)

  useEffect(() => {
    lastScrollYRef.current = typeof window !== 'undefined' ? Math.max(0, window.scrollY) : 0
    setIsScrolled(lastScrollYRef.current > SCROLL_THRESHOLD)
    setIsHidden(false)
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY)
      const nextScrolled = currentY > SCROLL_THRESHOLD
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled))

      // Keep navbar visible near page top, when overlays lock scroll, or when header holds focus
      if (
        currentY <= HIDE_AFTER_Y ||
        document.body.style.overflow === 'hidden' ||
        headerRef.current?.contains(document.activeElement)
      ) {
        lastScrollYRef.current = currentY
        setIsHidden((prev) => (prev ? false : prev))
        return
      }

      const delta = currentY - lastScrollYRef.current
      if (Math.abs(delta) < SCROLL_DIRECTION_THRESHOLD) {
        return
      }

      lastScrollYRef.current = currentY
      const nextHidden = delta > 0
      setIsHidden((prev) => (prev === nextHidden ? prev : nextHidden))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header
      ref={headerRef}
      onFocusCapture={() => setIsHidden(false)}
      className={cn(
        'pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 xl:px-8 lg:pt-5',
        'transition-[transform,opacity] duration-300 ease-[var(--ease-luxury,cubic-bezier(0.22,1,0.36,1))] motion-reduce:transition-none',
        isHidden ? '-translate-y-[calc(100%+1rem)] opacity-0' : 'translate-y-0 opacity-100',
      )}
    >
      <nav
        aria-label="Primary navigation"
        className={cn(
          'mx-auto flex w-full max-w-[82rem] items-center justify-between gap-2.5 rounded-full border px-4 py-2.5 sm:px-5 sm:py-3 xl:gap-4 xl:px-7',
          'transition-[background-color,box-shadow,border-color] duration-300 ease-[var(--ease-luxury,cubic-bezier(0.22,1,0.36,1))] motion-reduce:transition-none',
          isHidden ? 'pointer-events-none' : 'pointer-events-auto',
          isScrolled
            ? 'border-[var(--glass-border-warm,var(--glass-border))] bg-[var(--glass-bg-scrolled)] shadow-[var(--shadow-nav)] backdrop-blur-[var(--glass-blur-heavy,24px)]'
            : 'border-[var(--glass-border)] bg-[var(--glass-bg)] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-[var(--glass-blur,16px)]',
        )}
      >
        {/* Brand mark (compact below xl so 1024px laptop width breathes cleanly) */}
        <Link
          to="/"
          aria-label={`${SITE_CONFIG.brandName} — Home`}
          className="min-w-0 shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2"
        >
          <span className="inline-flex xl:hidden">
            <BrandLogo brandName={SITE_CONFIG.brandName} compact />
          </span>
          <span className="hidden xl:inline-flex">
            <BrandLogo brandName={SITE_CONFIG.brandName} />
          </span>
        </Link>

        {/* Center desktop links */}
        <ul className="hidden min-w-0 items-center lg:flex lg:gap-3 xl:gap-6">
          {NAV_LINKS.map((item) => (
            <li key={item.path} className="shrink-0">
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  cn(
                    'group relative inline-flex flex-col items-center rounded-md px-1 py-1.5 text-[13px] font-medium tracking-[0.025em] whitespace-nowrap transition-colors duration-300 xl:text-sm xl:tracking-[0.04em]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2',
                    isActive
                      ? 'text-[var(--ink-primary,#352820)]'
                      : 'text-[var(--ink-secondary,#6E5647)] hover:text-[var(--ink-primary,#352820)]',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-x-1 -bottom-0.5 h-[1.5px] origin-center rounded-full bg-[var(--color-bronze,#BF9270)] transition-all duration-300 motion-reduce:transition-none',
                        isActive
                          ? 'scale-x-100 opacity-100'
                          : 'scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-60',
                      )}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right desktop CTA & mobile drawer trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden lg:block">
            <Button
              to="/rooms"
              variant="primary"
              size="sm"
              rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
              className="whitespace-nowrap lg:px-3.5 xl:px-4"
            >
              Book Now
            </Button>
          </div>

          <MobileDrawer />
        </div>
      </nav>
    </header>
  )
}

export default Navbar
