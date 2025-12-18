/**
 * PageTransition - Route transition animation wrapper
 * Per Constitution Principle II: Animation Standards
 *
 * Provides smooth page transition animations for route changes.
 * Wraps page content with AnimatePresence for exit animations.
 *
 * @example
 * // In App.tsx with AnimatePresence
 * <AnimatePresence mode="wait">
 *   <PageTransition key={location.pathname}>
 *     <Routes>...</Routes>
 *   </PageTransition>
 * </AnimatePresence>
 */

import { motion, useReducedMotion } from 'framer-motion'

import { pageTransition, easings, durations } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX, ReactNode } from 'react'

export interface PageTransitionProps {
  /** Page content */
  children: ReactNode
  /** Unique key for AnimatePresence (usually route path) */
  pageKey?: string
  /** Additional CSS classes */
  className?: string
}

/**
 * PageTransition wrapper for animated route transitions.
 * Uses pageTransition variants from motionVariants library.
 * Automatically disables on reduced motion preference.
 */
export function PageTransition({ children, pageKey, className }: PageTransitionProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()

  // Skip animation if user prefers reduced motion
  if (prefersReducedMotion) {
    return <div className={cn('min-h-screen', className)}>{children}</div>
  }

  return (
    <motion.div
      key={pageKey}
      className={cn('min-h-screen', className)}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
      transition={{
        duration: durations.slow,
        ease: easings.glass,
      }}
    >
      {children}
    </motion.div>
  )
}

export default PageTransition
