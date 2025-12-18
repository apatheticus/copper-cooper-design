/**
 * Button - Action component with multiple variants
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle II: Animation Standards (Framer Motion)
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Button onClick={handleClick}>Primary</Button>
 * <Button variant="secondary">Secondary</Button>
 * <Button variant="ghost">Ghost</Button>
 * <Button variant="outline">Outline</Button>
 * <Button size="lg" loading>Loading...</Button>
 * <Button leftIcon={<Icon />}>With Icon</Button>
 * <Button enableRipple>With Ripple Effect</Button>
 */

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useCallback, type MouseEvent, type JSX } from 'react'

import { cn } from '@/lib/utils'

import type { ButtonProps, ButtonVariant, ComponentSize } from '@/types'

/** Ripple state interface */
interface Ripple {
  id: number
  x: number
  y: number
  size: number
}

const sizeStyles: Record<ComponentSize, string> = {
  xs: 'px-2.5 py-1 text-xs',
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
  xl: 'px-6 py-3 text-lg',
  '2xl': 'px-8 py-4 text-xl',
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-copper text-white hover:bg-brand-copper-light ' +
    'shadow-glass hover:shadow-glass-elevated',
  secondary:
    'bg-brand-navy text-white hover:bg-brand-navy/80 ' + 'shadow-glass hover:shadow-glass-elevated',
  ghost: 'bg-transparent text-fg hover:bg-overlay/10 ' + 'shadow-none',
  outline:
    'bg-transparent text-fg border border-border/20 ' + 'hover:bg-overlay/5 hover:border-border/30',
}

/**
 * Button component with multiple variants and full accessibility support.
 * Implements the Liquid Glass design aesthetic with optional Framer Motion ripple effect.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  disabled = false,
  loading = false,
  type = 'button',
  onClick,
  className,
  enableRipple = false,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
  ...props
}: ButtonProps): JSX.Element {
  const isDisabled = disabled || loading
  const [ripples, setRipples] = useState<Ripple[]>([])

  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      if (enableRipple && !isDisabled) {
        const button = event.currentTarget
        const rect = button.getBoundingClientRect()
        const size = Math.max(rect.width, rect.height) * 2
        const x = event.clientX - rect.left - size / 2
        const y = event.clientY - rect.top - size / 2

        const newRipple: Ripple = {
          id: Date.now(),
          x,
          y,
          size,
        }

        setRipples((prev) => [...prev, newRipple])

        // Remove ripple after animation completes
        setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== newRipple.id))
        }, 600)
      }

      onClick?.()
    },
    [enableRipple, isDisabled, onClick]
  )

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={handleClick}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      aria-describedby={ariaDescribedby}
      aria-busy={loading}
      className={cn(
        // Base styles
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium',
        // Focus ring
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-copper focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
        // Interaction
        'transition-all duration-200 active:scale-[0.98]',
        // Size styles
        sizeStyles[size],
        // Variant styles
        variantStyles[variant],
        // Disabled state
        isDisabled && 'cursor-not-allowed opacity-50',
        // Ripple requires relative positioning and overflow hidden
        enableRipple && 'relative overflow-hidden',
        className
      )}
      {...props}
    >
      {/* Ripple Effects */}
      {enableRipple && (
        <AnimatePresence>
          {ripples.map((ripple) => (
            <motion.span
              key={ripple.id}
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="pointer-events-none absolute rounded-full bg-overlay/30"
              style={{
                left: ripple.x,
                top: ripple.y,
                width: ripple.size,
                height: ripple.size,
              }}
            />
          ))}
        </AnimatePresence>
      )}
      {loading ? (
        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        leftIcon
      )}
      {children}
      {!loading && rightIcon}
    </button>
  )
}
