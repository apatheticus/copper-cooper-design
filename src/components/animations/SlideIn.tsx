/**
 * SlideIn - Slide animation wrapper component
 * Per Constitution Principle II: Animation Standards
 * Per Feature 010: Chart and Animation Components
 *
 * Provides configurable slide-in animation with directional support.
 * Respects prefers-reduced-motion accessibility preference.
 *
 * @example
 * <SlideIn direction="left" distance={30}>
 *   <Card>Content slides in from left</Card>
 * </SlideIn>
 */

import { motion, useReducedMotion, useInView } from 'framer-motion'
import { useRef } from 'react'

import { easings, durations } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { SlideInProps, AnimationDirection } from '@/types'
import type { JSX } from 'react'

/**
 * Get initial offset based on direction and distance
 */
function getInitialOffset(
  direction: AnimationDirection,
  distance: number
): { x?: number; y?: number } {
  switch (direction) {
    case 'left':
      return { x: -distance }
    case 'right':
      return { x: distance }
    case 'up':
      return { y: distance }
    case 'down':
      return { y: -distance }
  }
}

/**
 * SlideIn component with configurable direction, distance, and timing.
 * Automatically disables animations when user prefers reduced motion.
 */
export function SlideIn({
  children,
  direction = 'left',
  distance = 24,
  duration = durations.normal,
  delay = 0,
  triggerOnce = false,
  className,
}: SlideInProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: triggerOnce, amount: 0.1 })

  const initialOffset = getInitialOffset(direction, distance)

  // Skip animation if user prefers reduced motion
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={{
        opacity: 0,
        ...initialOffset,
      }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...initialOffset }
      }
      exit={{
        opacity: 0,
        ...initialOffset,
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

export default SlideIn
