import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'glass'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonBaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  to?: string
  className?: string
  children?: ReactNode
}

export interface ButtonProps
  extends ButtonBaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps | 'onClick'> {
  onClick?: (event: MouseEvent<HTMLButtonElement & HTMLAnchorElement>) => void
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-brown,#352820)] text-[var(--color-ivory,#FFEDDD)] border border-transparent shadow-[0_8px_24px_-8px_rgba(53,40,32,0.28)] hover:bg-[var(--color-brown-hover,#49372C)] hover:shadow-[0_12px_28px_-8px_rgba(53,40,32,0.34)]',
  secondary:
    'bg-[var(--color-beige,#EDCDBB)] text-[var(--color-brown,#352820)] border border-[var(--color-bronze,#BF9270)]/25 hover:bg-[var(--color-peach,#E3B7A0)]',
  outline:
    'bg-transparent text-[var(--color-brown,#352820)] border border-[var(--color-bronze,#BF9270)]/65 hover:bg-[var(--color-beige,#EDCDBB)]/45 hover:border-[var(--color-bronze,#BF9270)]',
  glass:
    'bg-white/45 text-[var(--color-brown,#352820)] border border-white/65 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(53,40,32,0.12)] hover:bg-white/68 hover:border-white/85',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-4 text-xs tracking-[0.12em] gap-1.5 lg:min-h-0 lg:h-9',
  md: 'h-11 px-6 text-xs sm:text-sm tracking-[0.12em] gap-2',
  lg: 'h-13 px-8 text-sm tracking-[0.14em] gap-2.5',
}

const BASE_CLASSES =
  'inline-flex items-center justify-center rounded-full font-sans font-medium uppercase text-center whitespace-normal sm:whitespace-nowrap select-none cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze-deep,#8C6447)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-ivory,#FFEDDD)] disabled:pointer-events-none disabled:opacity-50'

const BUTTON_ONLY_PROP_KEYS = new Set([
  'form',
  'formAction',
  'formEncType',
  'formMethod',
  'formNoValidate',
  'formTarget',
  'name',
  'value',
  'autoFocus',
])

function getAnchorSafeProps(props: Record<string, unknown>): Record<string, unknown> {
  const safeProps: Record<string, unknown> = {}
  for (const [key, val] of Object.entries(props)) {
    if (!BUTTON_ONLY_PROP_KEYS.has(key)) {
      safeProps[key] = val
    }
  }
  return safeProps
}

/**
 * Luxury pill button supporting React Router navigation when `to` is provided
 * or native `<button>` semantics otherwise.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  to,
  className,
  children,
  type = 'button',
  disabled = false,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && 'w-full',
    disabled && to && 'pointer-events-none opacity-50',
    className,
  )

  const content = (
    <>
      {leftIcon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {leftIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {rightIcon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {rightIcon}
        </span>
      ) : null}
    </>
  )

  if (to !== undefined) {
    const anchorSafeProps = getAnchorSafeProps(rest as Record<string, unknown>)

    return (
      <Link
        to={to}
        className={classes}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : (rest.tabIndex)}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault()
            return
          }
          onClick?.(event as unknown as MouseEvent<HTMLButtonElement & HTMLAnchorElement>)
        }}
        {...anchorSafeProps}
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      onClick={onClick as ButtonHTMLAttributes<HTMLButtonElement>['onClick']}
      {...rest}
    >
      {content}
    </button>
  )
}
