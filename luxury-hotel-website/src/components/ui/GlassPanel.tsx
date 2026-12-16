import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type GlassPanelElement = 'div' | 'section' | 'article' | 'aside'
export type GlassPanelIntensity = 'subtle' | 'medium' | 'strong'
export type GlassPanelPadding = 'none' | 'sm' | 'md' | 'lg'
export type GlassPanelRounded = 'md' | 'lg' | 'xl' | 'full'

export interface GlassPanelProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  className?: string
  as?: GlassPanelElement
  elevated?: boolean
  intensity?: GlassPanelIntensity
  padding?: GlassPanelPadding
  rounded?: GlassPanelRounded
}

const INTENSITY_CLASSES: Record<GlassPanelIntensity, string> = {
  subtle: 'bg-white/32 backdrop-blur-md border border-white/45',
  medium: 'bg-white/46 backdrop-blur-[18px] border border-white/60',
  strong: 'bg-white/72 backdrop-blur-[24px] border border-white/75',
}

const PADDING_CLASSES: Record<GlassPanelPadding, string> = {
  none: 'p-0',
  sm: 'p-4 sm:p-5',
  md: 'p-6 sm:p-8',
  lg: 'p-8 sm:p-10 lg:p-12',
}

const ROUNDED_CLASSES: Record<GlassPanelRounded, string> = {
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  xl: 'rounded-3xl',
  full: 'rounded-full',
}

/**
 * Translucent white glassmorphism container with subtle warm border and backdrop blur.
 */
export function GlassPanel({
  children,
  className,
  as: Component = 'div',
  elevated = false,
  intensity = 'medium',
  padding = 'md',
  rounded = 'xl',
  ...rest
}: GlassPanelProps) {
  return (
    <Component
      className={cn(
        'relative text-[var(--color-brown,#352820)] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-colors duration-300',
        INTENSITY_CLASSES[intensity],
        PADDING_CLASSES[padding],
        ROUNDED_CLASSES[rounded],
        elevated &&
          'shadow-[var(--shadow-glass,0_20px_50px_-12px_rgba(53,40,32,0.12),inset_0_1px_0_rgba(255,255,255,0.65))]',
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  )
}
