import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BrandLogo } from '@/components/common/BrandLogo'
import { Button } from '@/components/ui/Button'
import { NAV_LINKS, SITE_CONFIG } from '@/data/siteConfig'
import { cn } from '@/lib/cn'

export interface MobileDrawerProps {
  className?: string
  triggerClassName?: string
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function MobileDrawer({ className, triggerClassName }: MobileDrawerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()
  const shouldReduceMotion = useReducedMotion()
  const drawerId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const wasOpenRef = useRef(false)
  const closedByRouteRef = useRef(false)
  const prevPathnameRef = useRef(pathname)

  const closeDrawer = useCallback(() => {
    setIsOpen(false)
  }, [])

  const closeForNavigation = useCallback(
    (targetPath: string) => {
      if (targetPath !== pathname) {
        closedByRouteRef.current = true
      }
      setIsOpen(false)
    },
    [pathname],
  )

  const toggleDrawer = useCallback(() => {
    setIsOpen((prev) => !prev)
  }, [])

  // Close drawer automatically whenever the route changes
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname
      closedByRouteRef.current = true
      setIsOpen(false)
    }
  }, [pathname])

  // Body scroll lock, Escape key handling, and focus management while drawer is open
  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        const closedByRoute = closedByRouteRef.current
        closedByRouteRef.current = false
        if (!closedByRoute) {
          triggerRef.current?.focus()
        }
      }
      return
    }

    wasOpenRef.current = true

    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIsOpen(false)
        return
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement

        if (event.shiftKey) {
          if (active === first || !drawerRef.current.contains(active)) {
            event.preventDefault()
            last.focus()
          }
        } else if (active === last || !drawerRef.current.contains(active)) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
    }
  }, [isOpen])

  const backdropMotion = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, pointerEvents: 'none' as const },
        transition: { duration: 0.01 },
      }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, pointerEvents: 'none' as const },
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
      }

  const drawerMotion = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, pointerEvents: 'none' as const },
        transition: { duration: 0.01 },
      }
    : {
        initial: { opacity: 0, x: 28 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: 28, pointerEvents: 'none' as const },
        transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const },
      }

  const drawerContent = (
    <AnimatePresence>
      {isOpen ? (
        <div
          data-lenis-prevent
          className={cn('pointer-events-none fixed inset-0 z-50 lg:hidden', className)}
        >
          {/* Frosted backdrop overlay */}
          <motion.div
            aria-hidden="true"
            onClick={closeDrawer}
            className="pointer-events-auto fixed inset-0 bg-[rgba(53,40,32,0.28)] backdrop-blur-sm"
            {...backdropMotion}
          />

          {/* Floating glass drawer panel */}
          <motion.aside
            ref={drawerRef}
            id={drawerId}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            data-lenis-prevent
            className="pointer-events-auto fixed inset-y-3 right-3 z-50 flex w-[min(calc(100vw-1.5rem),22rem)] flex-col justify-between overflow-y-auto rounded-[1.75rem] border border-[var(--glass-border)] bg-[rgba(255,247,240,0.92)] p-6 shadow-[var(--shadow-glass)] backdrop-blur-2xl"
            {...drawerMotion}
          >
            <div>
              {/* Drawer header with brand & close button */}
              <div className="flex items-center justify-between gap-4 border-b border-[var(--glass-border-warm,var(--glass-border))] pb-5">
                <Link
                  to="/"
                  onClick={() => closeForNavigation('/')}
                  aria-label={`${SITE_CONFIG.brandName} — Home`}
                  className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2"
                >
                  <BrandLogo brandName={SITE_CONFIG.brandName} compact />
                </Link>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--glass-border-warm,var(--glass-border))] bg-white/70 text-[var(--ink-primary,#352820)] transition-colors duration-200 hover:bg-[var(--color-beige,#EDCDBB)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Navigation links */}
              <nav aria-label="Mobile primary navigation" className="mt-6">
                <ul className="flex flex-col gap-1.5">
                  {NAV_LINKS.map((item) => (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        onClick={() => closeForNavigation(item.path)}
                        className={({ isActive }) =>
                          cn(
                            'group flex min-h-11 items-center justify-between rounded-2xl px-4 py-3 text-base font-medium tracking-[0.02em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2 motion-reduce:transition-none',
                            isActive
                              ? 'border border-[var(--glass-border-warm,var(--glass-border))] bg-[var(--color-ivory,#FFEDDD)]/85 text-[var(--ink-primary,#352820)]'
                              : 'text-[var(--ink-secondary,#6E5647)] hover:bg-white/65 hover:text-[var(--ink-primary,#352820)]',
                          )
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="font-display text-xl tracking-normal">
                              {item.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className={cn(
                                'h-1.5 w-1.5 rounded-full transition-opacity duration-200',
                                isActive
                                  ? 'bg-[var(--color-bronze,#BF9270)] opacity-100'
                                  : 'bg-[var(--color-bronze,#BF9270)] opacity-0 group-hover:opacity-50',
                              )}
                            />
                          </>
                        )}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 border-t border-[var(--glass-border-warm,var(--glass-border))] pt-6">
              <Button
                to="/rooms"
                variant="primary"
                size="md"
                onClick={() => closeForNavigation('/rooms')}
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
                className="w-full justify-center"
              >
                Book Now
              </Button>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  )

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={toggleDrawer}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        aria-controls={drawerId}
        aria-haspopup="dialog"
        className={cn(
          'inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--glass-border)] bg-white/50 text-[var(--ink-primary,#352820)] transition-colors duration-200 hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2 motion-reduce:transition-none lg:hidden',
          triggerClassName,
        )}
      >
        {isOpen ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Menu className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      {typeof document !== 'undefined'
        ? createPortal(drawerContent, document.body)
        : null}
    </>
  )
}
