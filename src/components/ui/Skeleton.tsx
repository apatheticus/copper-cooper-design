/**
 * Skeleton - Loading placeholder with shimmer animation
 * Per Constitution Principle I: Design System Fidelity
 *
 * @example
 * <Skeleton className="h-4 w-48" />
 * <Skeleton variant="circular" size="lg" />
 * <Skeleton variant="rectangular" className="h-32 w-full" />
 */

import { cn } from '@/lib/utils'

import type { ComponentSize } from '@/types'
import type { JSX } from 'react'

/** Skeleton shape variants */
export type SkeletonVariant = 'text' | 'circular' | 'rectangular'

export interface SkeletonProps {
  /** Shape variant */
  variant?: SkeletonVariant
  /** Size (for circular variant) */
  size?: ComponentSize
  /** Width (CSS value) */
  width?: string | number
  /** Height (CSS value) */
  height?: string | number
  /** Enable shimmer animation */
  animate?: boolean
  /** Additional CSS classes */
  className?: string
}

const circularSizes: Record<ComponentSize, string> = {
  xs: 'h-6 w-6',
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
  xl: 'h-16 w-16',
  '2xl': 'h-20 w-20',
}

const textSizes: Record<ComponentSize, string> = {
  xs: 'h-3',
  sm: 'h-3.5',
  md: 'h-4',
  lg: 'h-5',
  xl: 'h-6',
  '2xl': 'h-7',
}

/**
 * Skeleton component for loading placeholders.
 * Supports text, circular, and rectangular variants with shimmer animation.
 */
export function Skeleton({
  variant = 'text',
  size = 'md',
  width,
  height,
  animate = true,
  className,
}: SkeletonProps): JSX.Element {
  const variantStyles = {
    text: cn('rounded', textSizes[size], 'w-full'),
    circular: cn('rounded-full', circularSizes[size]),
    rectangular: 'rounded-lg',
  }

  return (
    <div
      aria-hidden="true"
      className={cn('bg-overlay/10', animate && 'animate-pulse', variantStyles[variant], className)}
      style={{
        width: width !== undefined ? (typeof width === 'number' ? `${width}px` : width) : undefined,
        height:
          height !== undefined ? (typeof height === 'number' ? `${height}px` : height) : undefined,
      }}
    />
  )
}

// Skeleton Text Block
export interface SkeletonTextProps {
  /** Number of lines */
  lines?: number
  /** Line spacing */
  spacing?: 'tight' | 'normal' | 'loose'
  /** Additional CSS classes */
  className?: string
}

const spacingStyles = {
  tight: 'space-y-1',
  normal: 'space-y-2',
  loose: 'space-y-3',
}

/**
 * Skeleton text block for multi-line text placeholders.
 */
export function SkeletonText({
  lines = 3,
  spacing = 'normal',
  className,
}: SkeletonTextProps): JSX.Element {
  return (
    <div className={cn(spacingStyles[spacing], className)}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton key={index} variant="text" className={index === lines - 1 ? 'w-2/3' : 'w-full'} />
      ))}
    </div>
  )
}

// Attach SkeletonText to Skeleton
Skeleton.Text = SkeletonText
