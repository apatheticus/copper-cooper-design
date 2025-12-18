/**
 * Copper Cooper Design System - Custom Hooks
 * Barrel export for all hooks
 *
 * @example
 * import { useReducedMotion, useScrollProgress, useSmoothScroll } from '@/hooks'
 */

export { useReducedMotion } from './useReducedMotion'
export { useScrollProgress } from './useScrollProgress'
export { useSmoothScroll } from './useSmoothScroll'
export { useTheme } from './useTheme'

// Re-export hook return types for convenience
export type {
  UseReducedMotionReturn,
  UseScrollProgressReturn,
  UseSmoothScrollReturn,
  UseThemeReturn,
  ScrollOptions,
} from '@/types'
