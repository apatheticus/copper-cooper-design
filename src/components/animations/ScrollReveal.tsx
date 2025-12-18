/**
 * ScrollReveal - Viewport-triggered animation wrapper
 * Per Constitution Principle II: Animation Standards
 *
 * Reveals content when it enters the viewport.
 * Uses Intersection Observer via Framer Motion.
 *
 * @example
 * <ScrollReveal threshold={0.3} once>
 *   <section>Content reveals on scroll</section>
 * </ScrollReveal>
 */

import { motion, useReducedMotion, useInView } from 'framer-motion'
import { useRef } from 'react'

import { easings, durations } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX, ReactNode } from 'react'

export interface ScrollRevealProps {
  /** Content to reveal */
  children: ReactNode
  /** Viewport threshold (0-1) */
  threshold?: number
  /** Only animate once */
  once?: boolean
  /** Root margin for intersection observer */
  rootMargin?: string
  /** Animation duration */
  duration?: number
  /** Animation delay */
  delay?: number
  /** Additional CSS classes */
  className?: string
}

/**
 * ScrollReveal component triggers animation when element enters viewport.
 * Automatically disables animations when user prefers reduced motion.
 */
export function ScrollReveal({
  children,
  threshold = 0.1,
  once = false,
  rootMargin = '0px',
  duration = durations.slow,
  delay = 0,
  className,
}: ScrollRevealProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once, amount: threshold, margin: rootMargin as `${number}px` })

  // Skip animation if user prefers reduced motion
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
      exit={{
        opacity: 0,
        y: 24,
        scale: 0.98,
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

export default ScrollReveal
