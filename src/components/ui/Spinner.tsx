/**
 * Spinner - Loading spinner component
 * Per Constitution Principle I: Design System Fidelity
 *
 * @example
 * <Spinner />
 * <Spinner size="lg" />
 * <Spinner color="success" />
 */

import { cn } from '@/lib/utils'

import type { ComponentSize, SemanticColor } from '@/types'
import type { JSX } from 'react'

/** Spinner color options */
export type SpinnerColor = 'copper' | SemanticColor | 'white'

export interface SpinnerProps {
  /** Size variant */
  size?: ComponentSize
  /** Spinner color */
  color?: SpinnerColor
  /** Additional CSS classes */
  className?: string
  /** Accessible label */
  'aria-label'?: string
}

const sizeStyles: Record<ComponentSize, string> = {
  xs: 'h-3 w-3 border',
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-8 w-8 border-[3px]',
  xl: 'h-12 w-12 border-4',
  '2xl': 'h-16 w-16 border-[5px]',
}

const colorStyles: Record<SpinnerColor, string> = {
  copper: 'border-brand-copper/30 border-t-brand-copper',
  success: 'border-success/30 border-t-success',
  warning: 'border-warning/30 border-t-warning',
  error: 'border-error/30 border-t-error',
  info: 'border-info/30 border-t-info',
  white: 'border-border/30 border-t-border',
}

/**
 * Spinner component for loading states.
 * Supports multiple sizes and colors.
 */
export function Spinner({
  size = 'md',
  color = 'copper',
  className,
  'aria-label': ariaLabel = 'Loading',
}: SpinnerProps): JSX.Element {
  return (
    <div
      role="status"
      aria-label={ariaLabel}
      className={cn('animate-spin rounded-full', sizeStyles[size], colorStyles[color], className)}
    >
      <span className="sr-only">{ariaLabel}</span>
    </div>
  )
}
