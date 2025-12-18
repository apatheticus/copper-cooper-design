/**
 * GradientBorder - Animated gradient border component
 * Per Constitution Principle II: Animation Standards
 *
 * Creates a gradient border effect with optional rotation animation.
 * Perfect for highlighting interactive elements or cards.
 *
 * @example
 * <GradientBorder rotating>
 *   <Card>Content with animated gradient border</Card>
 * </GradientBorder>
 */

import { motion, useReducedMotion } from 'framer-motion'

import { cn } from '@/lib/utils'

import type { JSX, ReactNode } from 'react'

export interface GradientBorderProps {
  /** Content to wrap with gradient border */
  children: ReactNode
  /** Enable rotating gradient animation */
  rotating?: boolean
  /** Rotation duration in seconds */
  duration?: number
  /** Border width in pixels */
  borderWidth?: number
  /** Border radius (Tailwind class like 'lg', 'xl', or pixel value) */
  borderRadius?: string | number
  /** Gradient colors */
  colors?: [string, string, string]
  /** Additional CSS classes for container */
  className?: string
}

/**
 * GradientBorder component with static or rotating gradient border.
 * Uses conic gradient for smooth rotation effect.
 */
export function GradientBorder({
  children,
  rotating = false,
  duration = 3,
  borderWidth = 2,
  borderRadius = 'lg',
  colors = ['#D97706', '#1E3A5F', '#64748B'], // copper, navy, slate
  className,
}: GradientBorderProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()

  // Convert Tailwind radius classes to pixel values
  const radiusMap: Record<string, string> = {
    none: '0px',
    sm: '0.125rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px',
  }

  const resolvedRadius =
    typeof borderRadius === 'number'
      ? `${borderRadius}px`
      : (radiusMap[borderRadius] ?? borderRadius)

  // Create conic gradient string
  const gradient = `conic-gradient(from 0deg, ${colors[0]}, ${colors[1]}, ${colors[2]}, ${colors[0]})`

  const shouldRotate = rotating && !prefersReducedMotion

  return (
    <div
      className={cn('relative inline-block overflow-hidden', className)}
      style={{ padding: borderWidth, borderRadius: resolvedRadius }}
    >
      {/* Gradient background layer */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: gradient,
          borderRadius: 'inherit',
        }}
        animate={
          shouldRotate
            ? {
                rotate: 360,
              }
            : undefined
        }
        transition={
          shouldRotate
            ? {
                duration,
                ease: 'linear',
                repeat: Infinity,
              }
            : undefined
        }
      />

      {/* Content container with background to create border effect */}
      <div
        className="relative overflow-hidden"
        style={{
          borderRadius: `calc(${resolvedRadius} - ${borderWidth}px)`,
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default GradientBorder
