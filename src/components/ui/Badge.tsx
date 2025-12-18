/**
 * Badge - Status and label indicator component
 * Per Constitution Principle I: Design System Fidelity
 *
 * @example
 * <Badge>Default</Badge>
 * <Badge variant="soft" color="success">Success</Badge>
 * <Badge variant="outline" size="lg">Large</Badge>
 */

import { cn } from '@/lib/utils'

import type { SemanticColor, ComponentSize } from '@/types'
import type { JSX, ReactNode } from 'react'

/** Badge visual variants */
export type BadgeVariant = 'solid' | 'soft' | 'outline'

/** Badge color options */
export type BadgeColor = 'copper' | 'navy' | SemanticColor

export interface BadgeProps {
  /** Badge content */
  children: ReactNode
  /** Visual style variant */
  variant?: BadgeVariant
  /** Color theme */
  color?: BadgeColor
  /** Size variant */
  size?: Exclude<ComponentSize, 'xl' | '2xl'>
  /** Additional CSS classes */
  className?: string
}

const sizeStyles: Record<Exclude<ComponentSize, 'xl' | '2xl'>, string> = {
  xs: 'px-1.5 py-0.5 text-[10px]',
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-sm',
}

const colorConfig: Record<BadgeColor, { solid: string; soft: string; outline: string }> = {
  copper: {
    solid: 'bg-brand-copper text-white shadow-glass',
    soft: 'bg-brand-copper/15 text-accent-strong border border-brand-copper/30',
    outline: 'border border-brand-copper/50 text-accent-strong',
  },
  navy: {
    solid: 'bg-brand-navy text-white shadow-glass',
    soft: 'bg-brand-navy/15 text-brand-navy-light border border-brand-navy/30',
    outline: 'border border-brand-navy/50 text-brand-navy-light',
  },
  success: {
    solid: 'bg-success text-white shadow-glass',
    soft: 'bg-success/15 text-success border border-success/30',
    outline: 'border border-success/50 text-success',
  },
  warning: {
    solid: 'bg-warning text-black shadow-glass',
    soft: 'bg-warning/15 text-warning border border-warning/30',
    outline: 'border border-warning/50 text-warning',
  },
  error: {
    solid: 'bg-error text-white shadow-glass',
    soft: 'bg-error/15 text-error border border-error/30',
    outline: 'border border-error/50 text-error',
  },
  info: {
    solid: 'bg-info text-white shadow-glass',
    soft: 'bg-info/15 text-info border border-info/30',
    outline: 'border border-info/50 text-info',
  },
}

/**
 * Badge component for status indicators and labels.
 * Supports multiple colors and variants.
 */
export function Badge({
  children,
  variant = 'solid',
  color = 'copper',
  size = 'md',
  className,
}: BadgeProps): JSX.Element {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-semibold',
        sizeStyles[size],
        colorConfig[color][variant],
        className
      )}
    >
      {children}
    </span>
  )
}
