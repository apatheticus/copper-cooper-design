/**
 * StaggerChildren - Animated stagger container component
 * Per Constitution Principle II: Animation Standards
 *
 * Container that staggers the animation of its children elements.
 * Children should use motion components for animation.
 *
 * @example
 * <StaggerChildren staggerDelay={0.1}>
 *   <StaggerItem><Card>First</Card></StaggerItem>
 *   <StaggerItem><Card>Second</Card></StaggerItem>
 *   <StaggerItem><Card>Third</Card></StaggerItem>
 * </StaggerChildren>
 */

import { motion, useReducedMotion, useInView } from 'framer-motion'
import { useRef } from 'react'

import { durations, easings } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX, ReactNode } from 'react'

export interface StaggerChildrenProps {
  /** Children to stagger */
  children: ReactNode
  /** Delay between children in seconds */
  staggerDelay?: number
  /** Initial delay before first child */
  delayChildren?: number
  /** Direction of stagger */
  direction?: 'forward' | 'reverse'
  /** Trigger animation when in view */
  triggerOnce?: boolean
  /** Additional CSS classes */
  className?: string
}

export interface StaggerItemProps {
  /** Content to animate */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

/**
 * StaggerChildren container component.
 * Orchestrates staggered animations for child elements.
 */
export function StaggerChildren({
  children,
  staggerDelay = 0.1,
  delayChildren = 0,
  direction = 'forward',
  triggerOnce = false,
  className,
}: StaggerChildrenProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: triggerOnce, amount: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: isInView ? delayChildren : 0,
        staggerDirection: direction === 'forward' ? 1 : -1,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: staggerDelay,
        staggerDirection: direction === 'forward' ? -1 : 1,
      },
    },
  }

  // Skip animation if user prefers reduced motion
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      {children}
    </motion.div>
  )
}

/**
 * StaggerItem component for use inside StaggerChildren.
 * Each item animates with a fade-in and slide-up effect.
 */
export function StaggerItem({ children, className }: StaggerItemProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: durations.normal,
        ease: easings.glass,
      },
    },
    exit: {
      opacity: 0,
      y: 12,
      transition: {
        duration: durations.normal,
        ease: easings.glass,
      },
    },
  }

  // Skip animation if user prefers reduced motion
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div className={cn(className)} variants={itemVariants}>
      {children}
    </motion.div>
  )
}

export default StaggerChildren
