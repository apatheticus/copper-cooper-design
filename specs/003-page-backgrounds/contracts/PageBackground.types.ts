/**
 * PageBackground Component Contract
 * Feature: 003-page-backgrounds
 *
 * This file documents the TypeScript interface for the PageBackground component.
 * Copy to src/components/layout/PageBackground.tsx during implementation.
 */

import type { JSX } from 'react'

/**
 * Props for the PageBackground component
 */
export interface PageBackgroundProps {
  /**
   * Optional additional className for the container element.
   * Merged with default classes using cn() utility.
   */
  className?: string
}

/**
 * PageBackground component signature
 *
 * @example
 * <PageBackground />
 *
 * @example With custom class
 * <PageBackground className="opacity-80" />
 */
export type PageBackgroundComponent = (props: PageBackgroundProps) => JSX.Element

/**
 * Expected behavior contract:
 *
 * 1. MUST render a fixed-position container at z-index 0
 * 2. MUST include aria-hidden="true" for accessibility
 * 3. MUST include pointer-events: none to allow click-through
 * 4. MUST render two gradient layers (dark and light themes)
 * 5. MUST animate opacity based on current theme from ThemeContext
 * 6. MUST use useReducedMotion to disable transitions when preferred
 * 7. MUST use Framer Motion for opacity animation
 * 8. MUST use durations.slow (300ms) and easings.glass from motionVariants
 */
