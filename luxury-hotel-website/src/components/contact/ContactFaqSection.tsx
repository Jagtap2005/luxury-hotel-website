import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { CONTACT_DATA } from '@/data/contactData'
import { cn } from '@/lib/cn'
import type { ContactFaqItem } from '@/types/contact'

export interface ContactFaqSectionProps {
  /** Optional anchor id on the root section. */
  id?: string
  /** Optional custom FAQ items; defaults to `CONTACT_DATA.faqs`. */
  faqs?: readonly ContactFaqItem[]
  /** Optional additional class names on the root section. */
  className?: string
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

gsap.registerPlugin(ScrollTrigger)

/**
 * Accessible interactive guest FAQ accordion for the Contact Us page.
 * Renders `CONTACT_DATA.faqs` with keyboard navigation (ArrowUp/ArrowDown/Home/End),
 * smooth Framer Motion `AnimatePresence` transitions, and `useReducedMotion()` support.
 */
export function ContactFaqSection({
  id = 'contact-faq',
  faqs = CONTACT_DATA.faqs,
  className,
}: ContactFaqSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const [openId, setOpenId] = useState<string | null>(() => faqs[0]?.id ?? null)
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const refreshTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current)
        refreshTimerRef.current = null
      }
    }
  }, [])

  const scheduleScrollTriggerRefresh = () => {
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current)
    }
    refreshTimerRef.current = window.setTimeout(() => {
      refreshTimerRef.current = null
      ScrollTrigger.refresh()
    }, prefersReducedMotion ? 30 : 350)
  }

  const handleToggle = (faqId: string) => {
    setOpenId((current) => (current === faqId ? null : faqId))
    scheduleScrollTriggerRefresh()
  }

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (faqs.length === 0) return

    let nextIndex: number
    switch (event.key) {
      case 'ArrowDown':
        nextIndex = (index + 1) % faqs.length
        break
      case 'ArrowUp':
        nextIndex = (index - 1 + faqs.length) % faqs.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = faqs.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    triggerRefs.current[nextIndex]?.focus()
  }

  return (
    <section
      id={id}
      data-reveal-section=""
      aria-label="Frequently Asked Questions"
      className={cn('relative scroll-mt-24 py-14 sm:py-20 lg:py-20', className)}
    >
      <Container size="narrow">
        <div data-reveal-item="" className="mx-auto max-w-2xl text-center">
          <SectionHeading
            as="h2"
            align="center"
            eyebrow="Guest Guidance · Configurable"
            title="Frequently Asked Questions"
            subtitle="Quick answers on suite reservations, private celebrations, arrival planning, and editable property details."
          />
        </div>

        <div className="mt-10 space-y-4 sm:mt-12">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id
            const triggerId = `contact-faq-trigger-${faq.id}`
            const panelId = `contact-faq-panel-${faq.id}`

            return (
              <div key={faq.id} data-reveal-item="">
                <GlassPanel
                  as="article"
                  intensity={isOpen ? 'strong' : 'medium'}
                  elevated={isOpen}
                  padding="none"
                  rounded="xl"
                  className={cn(
                    'overflow-hidden border transition-[border-color,background-color,box-shadow] duration-300 motion-reduce:transition-none',
                    isOpen
                      ? 'border-[var(--color-bronze,#BF9270)]/55 bg-white/80'
                      : 'border-[var(--glass-border-warm,rgba(191,146,112,0.28))] hover:border-[var(--color-bronze,#BF9270)]/45',
                  )}
                >
                  <h3 className="m-0">
                    <button
                      ref={(el) => {
                        triggerRefs.current[index] = el
                      }}
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(faq.id)}
                      onKeyDown={(event) => handleTriggerKeyDown(event, index)}
                      className={cn(
                        'flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors motion-reduce:transition-none sm:px-7 sm:py-5',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-bronze-deep,#8C6447)]',
                      )}
                    >
                      <span className="flex items-start gap-3 sm:items-center sm:gap-3.5">
                        <HelpCircle
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 h-4 w-4 shrink-0 transition-colors sm:mt-0',
                            isOpen
                              ? 'text-[var(--color-bronze-deep,#8C6447)]'
                              : 'text-[var(--color-bronze,#BF9270)]',
                          )}
                        />
                        <span className="font-display text-xl leading-snug font-medium text-[var(--color-brown,#352820)] sm:text-[1.35rem]">
                          {faq.question}
                        </span>
                      </span>

                      <motion.span
                        aria-hidden="true"
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.28, ease: LUXURY_EASE }
                        }
                        className={cn(
                          'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors',
                          isOpen
                            ? 'border-[var(--color-bronze,#BF9270)]/45 bg-[var(--color-ivory,#FFEDDD)] text-[var(--color-brown,#352820)]'
                            : 'border-[var(--color-bronze,#BF9270)]/25 bg-white/60 text-[var(--color-bronze-deep,#8C6447)]',
                        )}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="content"
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.32, ease: LUXURY_EASE }
                        }
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[var(--color-bronze,#BF9270)]/18 px-5 pt-3.5 pb-5 sm:px-7 sm:pt-4 sm:pb-6">
                          <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-base">
                            {faq.answer}
                          </p>
                          {faq.isPlaceholder ? (
                            <p className="mt-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-deep,#8C6447)]/80">
                              Editable Placeholder Guidance
                            </p>
                          ) : null}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </GlassPanel>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default ContactFaqSection
