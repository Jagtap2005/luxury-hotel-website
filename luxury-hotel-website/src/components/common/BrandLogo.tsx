import { cn } from '@/lib/cn'

export interface BrandLogoProps {
  brandName?: string
  tagline?: string
  className?: string
  compact?: boolean
}

/**
 * Minimal luxury emblem paired with editable Cormorant Garamond brand typography.
 */
export function BrandLogo({
  brandName = 'HOTEL BRAND',
  tagline,
  className,
  compact = false,
}: BrandLogoProps) {
  return (
    <div className={cn('inline-flex items-center select-none', compact ? 'gap-2 sm:gap-3' : 'gap-3', className)}>
      <span
        className={cn(
          'relative inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze,#BF9270)]/45 bg-white/55 text-[var(--color-brown,#352820)] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]',
          compact ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11',
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={cn(compact ? 'h-4.5 w-4.5' : 'h-5 w-5')}
        >
          {/* Minimal architectural arch and diamond crest */}
          <path
            d="M8.5 23.5V15C8.5 10.8579 11.8579 7.5 16 7.5C20.1421 7.5 23.5 10.8579 23.5 15V23.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M16 11.5L19.5 16L16 20.5L12.5 16L16 11.5Z"
            stroke="var(--color-bronze, #BF9270)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <line
            x1="6.5"
            y1="23.5"
            x2="25.5"
            y2="23.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-medium uppercase text-[var(--color-brown,#352820)]',
            compact
              ? 'text-sm tracking-[0.13em] sm:text-base sm:tracking-[0.18em] lg:text-lg'
              : 'text-lg tracking-[0.18em] sm:text-xl',
          )}
        >
          {brandName}
        </span>
        {!compact && tagline ? (
          <span className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[var(--color-bronze,#BF9270)]">
            {tagline}
          </span>
        ) : null}
      </span>
    </div>
  )
}
