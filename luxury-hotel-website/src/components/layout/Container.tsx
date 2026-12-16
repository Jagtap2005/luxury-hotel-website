import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type ContainerSize = 'narrow' | 'default' | 'wide'
export type ContainerElement = 'div' | 'section' | 'main'

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  className?: string
  size?: ContainerSize
  as?: ContainerElement
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  wide: 'max-w-[90rem]',
}

/**
 * Responsive horizontal layout container enforcing consistent max-width and gutters.
 */
export function Container({
  children,
  className,
  size = 'default',
  as: Component = 'div',
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={cn('mx-auto w-full px-4 sm:px-6 lg:px-10', SIZE_CLASSES[size], className)}
      {...rest}
    >
      {children}
    </Component>
  )
}
