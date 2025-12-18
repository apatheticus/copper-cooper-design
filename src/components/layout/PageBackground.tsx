/**
 * PageBackground - Themed static gradient background
 * Per Constitution Principle VI: Theme Support
 * Per Constitution Principle VII: Performance (opacity-only animation)
 *
 * Feature: 003-page-backgrounds
 *
 * @example
 * // Usage in page components
 * import { PageBackground } from '@/components/layout'
 *
 * function Landing() {
 *   return (
 *     <>
 *       <PageBackground />
 *       <div className="relative z-10">
 *         {/* Page content *\/}
 *       </div>
 *     </>
 *   )
 * }
 */

import { motion } from 'framer-motion'

import { useThemeContext } from '@/context/ThemeContext'
import { useReducedMotion } from '@/hooks'
import { durations, easings } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX } from 'react'

// T005: PageBackgroundProps interface
export interface PageBackgroundProps {
  /** Optional additional className for the container */
  className?: string
}

/**
 * Renders a themed, fixed-position gradient background with smooth theme transitions.
 *
 * Features:
 * - T006: Fixed positioning (viewport-locked during scroll)
 * - T007: Dual gradient layers for dark/light themes
 * - T008: Theme-based opacity animation via Framer Motion
 * - T009: Respects prefers-reduced-motion accessibility setting
 * - T010: initial={false} prevents mount animation flash
 */
export function PageBackground({ className }: PageBackgroundProps): JSX.Element {
  const { theme } = useThemeContext()
  const prefersReducedMotion = useReducedMotion()

  // T009: Disable transition duration when reduced motion is preferred
  const transitionDuration = prefersReducedMotion ? 0 : durations.slow

  return (
    // T006: Fixed positioning, non-interactive, hidden from screen readers
    <div className={cn('pointer-events-none fixed inset-0 z-0', className)} aria-hidden="true">
      {/* T007: Dark theme background layer */}
      <motion.div
        className="bg-dark-gradient absolute inset-0"
        // T010: Prevent mount animation flash
        initial={false}
        // T008: Theme-based opacity animation
        animate={{ opacity: theme === 'dark' ? 1 : 0 }}
        transition={{ duration: transitionDuration, ease: easings.glass }}
      />
      {/* T007: Light theme background layer */}
      <motion.div
        className="bg-light-gradient absolute inset-0"
        // T010: Prevent mount animation flash
        initial={false}
        // T008: Theme-based opacity animation
        animate={{ opacity: theme === 'light' ? 1 : 0 }}
        transition={{ duration: transitionDuration, ease: easings.glass }}
      />
    </div>
  )
}
