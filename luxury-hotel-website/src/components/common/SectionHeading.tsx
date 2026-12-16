import { cn } from '@/lib/cn'

export type SectionHeadingLevel = 'h1' | 'h2' | 'h3'
export type SectionHeadingAlign = 'left' | 'center'

export interface SectionHeadingProps {
  title: string
  subtitle?: string
  eyebrow?: string
  align?: SectionHeadingAlign
  className?: string
  as?: SectionHeadingLevel
}

const HEADING_SIZE_CLASSES: Record<SectionHeadingLevel, string> = {
  h1: 'text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-[-0.02em]',
  h2: 'text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.015em]',
  h3: 'text-2xl sm:text-3xl leading-[1.18] tracking-[-0.01em]',
}

/**
 * Editorial section header pairing Cormorant Garamond display typography
 * with a muted bronze eyebrow and readable Manrope subtitle.
 */
export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  align = 'left',
  className,
  as: HeadingTag = 'h2',
}: SectionHeadingProps) {
  const isCentered = align === 'center'

  return (
    <header
      className={cn(
        'flex flex-col gap-3',
        isCentered ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            'inline-flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-bronze,#BF9270)]',
            isCentered && 'justify-center',
          )}
        >
          <span className="h-px w-6 bg-[var(--color-bronze,#BF9270)]/55" aria-hidden="true" />
          <span>{eyebrow}</span>
          {isCentered ? (
            <span className="h-px w-6 bg-[var(--color-bronze,#BF9270)]/55" aria-hidden="true" />
          ) : null}
        </span>
      ) : null}

      <HeadingTag
        className={cn(
          'font-display font-normal text-[var(--color-brown,#352820)]',
          HEADING_SIZE_CLASSES[HeadingTag],
        )}
      >
        {title}
      </HeadingTag>

      {subtitle ? (
        <p
          className={cn(
            'max-w-2xl font-sans text-base leading-relaxed text-[var(--color-brown,#352820)]/75 sm:text-lg',
            isCentered && 'mx-auto',
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  )
}
