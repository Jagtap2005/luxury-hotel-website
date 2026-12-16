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
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
      }
      className={cn(
        'w-full',
        paddedTop && 'pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
