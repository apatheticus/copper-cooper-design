/**
 * TypeScript Contracts for Chart and Animation Components
 * Feature: 010-chart-animation-components
 *
 * These interfaces define the component APIs.
 * Copy to src/types/index.ts during implementation.
 */

import type { ReactNode } from 'react'

// ============================================================================
// Chart Types
// ============================================================================

/**
 * Single data point for chart rendering
 */
export interface ChartDataPoint {
  /** X-axis label */
  label: string
  /** Primary Y-axis value */
  value: number
  /** Additional series values for stacked charts */
  [key: string]: string | number
}

/**
 * Array of chart data points
 * @constraint Maximum 500 points per series
 */
export type ChartData = ChartDataPoint[]

/**
 * Curve interpolation types for area/line charts
 */
export type CurveType = 'monotone' | 'linear' | 'step'

/**
 * AreaChart component props
 */
export interface AreaChartProps {
  /** Chart data points */
  data: ChartData
  /** Key for x-axis values */
  xKey: string
  /** Key for single-series y-values (default: 'value') */
  yKey?: string
  /** Keys for stacked area series */
  areas?: string[]
  /** Enable stacking mode */
  stacked?: boolean
  /** Curve interpolation type (default: 'monotone') */
  curve?: CurveType
  /** Chart width */
  width?: number | string
  /** Chart height (default: 300) */
  height?: number
  /** Top gradient color */
  gradientFrom?: string
  /** Bottom gradient color (default: 'transparent') */
  gradientTo?: string
  /** Enable tooltip on hover (default: true) */
  showTooltip?: boolean
  /** Show vertical crosshair line (default: true) */
  showCrosshair?: boolean
  /** Additional CSS classes */
  className?: string
  /** Accessibility label for screen readers */
  'aria-label'?: string
}

// ============================================================================
// Animation Types
// ============================================================================

/**
 * Direction for scale animations
 */
export type ScaleDirection = 'up' | 'down'

/**
 * Direction for slide animations
 */
export type AnimationDirection = 'left' | 'right' | 'up' | 'down'

/**
 * ScaleIn animation wrapper props
 */
export interface ScaleInProps {
  /** Content to animate */
  children: ReactNode
  /** Scale direction: 'up' grows in, 'down' shrinks in (default: 'up') */
  direction?: ScaleDirection
  /** Custom initial scale (default: 0.95 for up, 1.05 for down) */
  initialScale?: number
  /** Animation duration in seconds (default: 0.2) */
  duration?: number
  /** Delay before animation starts in seconds (default: 0) */
  delay?: number
  /** Combine with opacity fade (default: true) */
  fadeIn?: boolean
  /** Only animate once when entering view (default: false) */
  triggerOnce?: boolean
  /** Additional CSS classes */
  className?: string
}

/**
 * SlideIn animation wrapper props
 */
export interface SlideInProps {
  /** Content to animate */
  children: ReactNode
  /** Slide direction (default: 'left') */
  direction?: AnimationDirection
  /** Slide distance in pixels (default: 24) */
  distance?: number
  /** Animation duration in seconds (default: 0.2) */
  duration?: number
  /** Delay before animation starts in seconds (default: 0) */
  delay?: number
  /** Only animate once when entering view (default: false) */
  triggerOnce?: boolean
  /** Additional CSS classes */
  className?: string
}

// ============================================================================
// Motion Variant Types (extends existing)
// ============================================================================

/**
 * Scale variant configuration
 */
export interface ScaleVariantConfig {
  initialScale: number
  duration: number
  useSpring: boolean
}

/**
 * Slide variant configuration
 */
export interface SlideVariantConfig {
  direction: AnimationDirection
  distance: number
  duration: number
}
