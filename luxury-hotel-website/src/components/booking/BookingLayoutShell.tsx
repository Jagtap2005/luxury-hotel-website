import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { cn } from '@/lib/cn'

export interface BookingLayoutShellProps {
  currentStep: 1 | 2 | 3
  title: string
  subtitle: string
  eyebrow?: string
  children: ReactNode
  aside?: ReactNode
  className?: string
}

interface BookingStepItem {
  readonly step: 1 | 2 | 3
  readonly label: string
}

const BOOKING_STEPS: readonly BookingStepItem[] = [
  { step: 1, label: '1. Stay & Guest Details' },
  { step: 2, label: '2. Review Booking' },
  { step: 3, label: '3. Demo Confirmation' },
] as const

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const

/**
 * Shared layout shell for the 3-step luxury booking flow, pairing an editorial
 * header and glassmorphic step indicator with a responsive 12-column grid.
 */
export function BookingLayoutShell({
  currentStep,
  title,
  subtitle,
  eyebrow = 'Reservation Experience',
  children,
  aside,
  className,
}: BookingLayoutShellProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <PageWrapper className={cn('min-h-[calc(100dvh-6rem)]', className)}>
      <Container>
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.45, ease: LUXURY_EASE }
          }
        >
          <SectionHeading
            as="h1"
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
          />

          <nav aria-label="Booking progress" className="mt-5 sm:mt-6">
            <GlassPanel
              intensity="medium"
              padding="none"
              rounded="xl"
              className="border-[var(--color-bronze,#BF9270)]/25 p-2.5 sm:p-3"
            >
              <ol className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-3 sm:gap-3">
                {BOOKING_STEPS.map((item) => {
                  const isCompleted = item.step < currentStep
                  const isActive = item.step === currentStep

                  return (
                    <li
                      key={item.step}
                      aria-current={isActive ? 'step' : undefined}
                      className={cn(
                        'flex min-w-0 items-center gap-3 rounded-2xl border px-3.5 py-2.5 transition-colors duration-300',
                        isActive &&
                          'border-[var(--color-brown,#352820)] bg-[var(--color-brown,#352820)] text-[var(--color-ivory,#FFEDDD)] shadow-[0_10px_24px_-10px_rgba(53,40,32,0.34)]',
                        isCompleted &&
                          'border-[var(--color-bronze,#BF9270)]/45 bg-white/75 text-[var(--color-brown,#352820)]',
                        !isActive &&
                          !isCompleted &&
                          'border-white/55 bg-white/35 text-[var(--ink-secondary,#6E5647)]',
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold transition-colors duration-300',
                          isActive &&
                            'bg-[var(--color-ivory,#FFEDDD)]/18 text-[var(--color-ivory,#FFEDDD)] ring-1 ring-[var(--color-ivory,#FFEDDD)]/35',
                          isCompleted &&
                            'bg-[var(--color-bronze,#BF9270)]/20 text-[var(--color-bronze-deep,#8C6447)]',
                          !isActive &&
                            !isCompleted &&
                            'bg-[var(--color-beige,#EDCDBB)]/55 text-[var(--ink-secondary,#6E5647)]',
                        )}
                      >
                        {isCompleted ? <Check className="h-3.5 w-3.5" /> : item.step}
                      </span>

                      <span className="min-w-0 font-sans text-xs font-medium leading-snug tracking-[0.04em] sm:text-[13px]">
                        {item.label}
                      </span>
                    </li>
                  )
                })}
              </ol>
            </GlassPanel>
          </nav>
        </motion.div>

        <div className="mt-7 sm:mt-8 lg:mt-10">
          {aside ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: 0.08, ease: LUXURY_EASE }
                }
                className="min-w-0 lg:col-span-7 xl:col-span-8"
              >
                {children}
              </motion.div>

              <motion.aside
                aria-label="Booking summary"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: 0.14, ease: LUXURY_EASE }
                }
                className="min-w-0 lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-7.5rem)] lg:overflow-y-auto"
              >
                {aside}
              </motion.aside>
            </div>
          ) : (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, delay: 0.08, ease: LUXURY_EASE }
              }
              className="min-w-0"
            >
              {children}
            </motion.div>
          )}
        </div>
      </Container>
    </PageWrapper>
  )
}
