/**
 * ScaleIn - Scale animation wrapper component
 * Per Constitution Principle II: Animation Standards
 * Per Feature 010: Chart and Animation Components
 *
 * Provides configurable scale-in animation with spring physics.
 * Respects prefers-reduced-motion accessibility preference.
 *
 * @example
 * <ScaleIn direction="up" delay={0.2}>
 *   <Card>Content scales in smoothly</Card>
 * </ScaleIn>
 */

import { motion, useReducedMotion, useInView } from 'framer-motion'
import { useRef } from 'react'

import { springs } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { ScaleInProps } from '@/types'
import type { JSX } from 'react'

/**
 * Get initial scale based on direction
 */
function getInitialScale(direction: 'up' | 'down', customScale?: number): number {
  if (customScale !== undefined) {
    return customScale
  }
  return direction === 'up' ? 0.95 : 1.05
}

/**
 * ScaleIn component with configurable direction, duration, and delay.
 * Uses spring physics for natural motion by default.
 * Automatically disables animations when user prefers reduced motion.
 */
export function ScaleIn({
  children,
  direction = 'up',
  initialScale,
  duration,
  delay = 0,
  fadeIn = true,
  triggerOnce = false,
  className,
}: ScaleInProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: triggerOnce, amount: 0.1 })

  const scale = getInitialScale(direction, initialScale)

  // Skip animation if user prefers reduced motion
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  // Build transition - use spring by default, or tween if duration specified
  const transition = duration
    ? {
        duration,
        delay: isInView ? delay : 0,
        ease: [0.22, 0.61, 0.36, 1] as const, // glass easing
      }
    : {
        ...springs.default,
        delay: isInView ? delay : 0,
      }

  // Build exit transition - always use tween for predictable timing
  const exitTransition = duration
    ? { duration, ease: [0.22, 0.61, 0.36, 1] as const }
    : { duration: 0.2, ease: [0.22, 0.61, 0.36, 1] as const }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={{
        scale,
        opacity: fadeIn ? 0 : 1,
      }}
      animate={
        isInView
          ? { scale: 1, opacity: 1 }
          : { scale, opacity: fadeIn ? 0 : 1 }
      }
      exit={{
        scale,
        opacity: fadeIn ? 0 : 1,
        transition: exitTransition,
      }}
      transition={transition}
    >
      {children}
    </motion.div>
  )
}

export default ScaleIn
