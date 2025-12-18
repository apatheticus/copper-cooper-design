/**
 * FadeIn - Animated fade-in wrapper component
 * Per Constitution Principle II: Animation Standards
 *
 * Provides configurable fade-in animation with directional motion.
 * Respects prefers-reduced-motion accessibility preference.
 *
 * @example
 * <FadeIn direction="up" delay={0.2}>
 *   <Card>Content fades in from below</Card>
 * </FadeIn>
 */

import { motion, useReducedMotion, useInView } from 'framer-motion'
import { useRef } from 'react'

import { easings, durations } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { AnimationDirection } from '@/types'
import type { JSX, ReactNode } from 'react'

export interface FadeInProps {
  /** Content to animate */
  children: ReactNode
  /** Animation direction */
  direction?: AnimationDirection
  /** Animation duration in seconds */
  duration?: number
  /** Animation delay in seconds */
  delay?: number
  /** Distance to travel (pixels) */
  distance?: number
  /** Trigger animation when in view */
  triggerOnce?: boolean
  /** Additional CSS classes */
  className?: string
}

/**
 * Get initial position based on direction
 */
function getInitialPosition(
  direction: AnimationDirection,
  distance: number
): { x?: number; y?: number } {
  switch (direction) {
    case 'up':
      return { y: distance }
    case 'down':
      return { y: -distance }
    case 'left':
      return { x: distance }
    case 'right':
      return { x: -distance }
  }
}

/**
 * FadeIn component with configurable direction, duration, and delay.
 * Automatically disables animations when user prefers reduced motion.
 */
export function FadeIn({
  children,
  direction = 'up',
  duration = durations.normal,
  delay = 0,
  distance = 20,
  triggerOnce = false,
  className,
}: FadeInProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: triggerOnce, amount: 0.1 })

  const initialPosition = getInitialPosition(direction, distance)

  // Skip animation if user prefers reduced motion
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={{ opacity: 0, ...initialPosition }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...initialPosition }}
      exit={{
        opacity: 0,
        ...initialPosition,
        transition: { duration, ease: easings.glass },
      }}
      transition={{
        duration,
        delay: isInView ? delay : 0,
        ease: easings.glass,
      }}
    >
      {children}
    </motion.div>
  )
}

export default FadeIn
