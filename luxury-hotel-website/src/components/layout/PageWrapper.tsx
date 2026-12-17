import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'

export interface PageWrapperProps {
  children: ReactNode
  className?: string
  paddedTop?: boolean
}

/**
 * Page-level wrapper providing consistent clearance below the floating navbar
 * and a gentle Framer Motion entrance respectful of reduced-motion preferences.
 */
export function PageWrapper({ children, className, paddedTop = true }: PageWrapperProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
      }
      className={cn(
        'w-full',
        paddedTop && 'pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-16',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
