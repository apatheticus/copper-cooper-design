/**
 * Copper Cooper Design System - Shared Type Definitions
 * Per Constitution Principle IV: TypeScript Strictness
 */

import type { HTMLAttributes, ReactNode, RefObject } from 'react'

// ============================================================================
// Theme Types
// ============================================================================

/** Available theme values */
export type Theme = 'light' | 'dark'

/** Theme context value interface */
export interface ThemeContextValue {
  /** Current theme value */
  theme: Theme
  /** Toggle between light and dark themes */
  toggleTheme: () => void
  /** Set a specific theme */
  setTheme: (theme: Theme) => void
  /** Whether theme has been initialized from storage/system */
  isInitialized: boolean
}

/** Storage key for localStorage persistence */
export const THEME_STORAGE_KEY = 'copper-cooper-theme'

/** Data attribute applied to document root */
export const THEME_ATTRIBUTE = 'data-theme'

// ============================================================================
// Motion Types
// ============================================================================

/** Standard easing curve names */
export type EasingName = 'smooth' | 'spring' | 'glass'

/** Cubic bezier tuple */
export type CubicBezier = readonly [number, number, number, number]

/** Spring configuration */
export interface SpringConfig {
  type: 'spring'
  stiffness: number
  damping: number
  mass?: number
}

/** Duration constant names */
export type DurationName = 'fast' | 'normal' | 'slow' | 'slower'

/** Direction for directional animations */
export type AnimationDirection = 'up' | 'down' | 'left' | 'right'

/** Variant state names */
export type VariantState = 'hidden' | 'visible' | 'exit'

// ============================================================================
// Design Token Types
// ============================================================================

/** Brand color names */
export type BrandColor = 'copper' | 'navy' | 'slate'

/** Semantic color names */
export type SemanticColor = 'success' | 'warning' | 'error' | 'info'

/** Chart color palette (1-8) */
export type ChartColor = `chart-${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}`

/** All available colors */
export type TokenColor = BrandColor | SemanticColor | ChartColor

/** Typography scale */
export type FontSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'

/** Font family names */
export type FontFamily = 'display' | 'body' | 'mono'

/** Border radius names */
export type RadiusSize = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'

/** Shadow names */
export type ShadowName = 'sm' | 'md' | 'lg' | 'xl' | 'glass' | 'glass-elevated'

/** Responsive breakpoint names */
export type Breakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

// ============================================================================
// Component Base Types
// ============================================================================

/** Standard component sizes */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

/** Base props all components accept */
export interface BaseComponentProps {
  /** Additional CSS classes */
  className?: string
  /** Children elements */
  children?: ReactNode
}

/** Props for sizable components */
export interface SizeableProps {
  /** Component size variant */
  size?: ComponentSize
}

/** Props for components with accessibility labels */
export interface AccessibleProps {
  /** Accessible label for screen readers */
  'aria-label'?: string
  /** ID of element that labels this component */
  'aria-labelledby'?: string
  /** ID of element that describes this component */
  'aria-describedby'?: string
}

/** Props for components with test IDs */
export interface TestableProps {
  /** Test ID for testing-library queries */
  'data-testid'?: string
}

// ============================================================================
// Button Types
// ============================================================================

/** Button visual variants */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'

/** Button props interface */
export interface ButtonProps
  extends
    BaseComponentProps,
    SizeableProps,
    AccessibleProps,
    Omit<HTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Visual style variant */
  variant?: ButtonVariant
  /** Icon to display before children */
  leftIcon?: ReactNode
  /** Icon to display after children */
  rightIcon?: ReactNode
  /** Disable button interactions */
  disabled?: boolean
  /** Show loading spinner */
  loading?: boolean
  /** Button type attribute */
  type?: 'button' | 'submit' | 'reset'
  /** Click handler */
  onClick?: () => void
  /** Enable ripple effect on click */
  enableRipple?: boolean
}

// ============================================================================
// Card Types
// ============================================================================

/** Card visual variants */
export type CardVariant = 'default' | 'elevated' | 'interactive'

/** Card props interface */
export interface CardProps extends BaseComponentProps {
  /** Visual style variant */
  variant?: CardVariant
  /** Padding size */
  padding?: ComponentSize
}

/** Card header props */
export interface CardHeaderProps extends BaseComponentProps {
  /** Optional title */
  title?: string
  /** Optional subtitle */
  subtitle?: string
  /** Action element (button, icon) */
  action?: ReactNode
}

/** Card body props - extends base with no additional props */
export type CardBodyProps = BaseComponentProps

/** Card footer props */
export interface CardFooterProps extends BaseComponentProps {
  /** Horizontal alignment */
  align?: 'left' | 'center' | 'right' | 'between'
}

// ============================================================================
// Form Types
// ============================================================================

/** Common form field props */
export interface FormFieldProps extends AccessibleProps {
  /** Input name attribute */
  name?: string
  /** Field label */
  label?: string
  /** Helper text below field */
  helperText?: string
  /** Error message (shows error state) */
  error?: string
  /** Disabled state */
  disabled?: boolean
  /** Required field indicator */
  required?: boolean
}

/** Select option interface */
export interface SelectOption {
  /** Option value */
  value: string
  /** Display label */
  label: string
  /** Disabled state */
  disabled?: boolean
}

// ============================================================================
// Modal Types
// ============================================================================

/** Modal size variants */
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

/** Modal props interface */
export interface ModalProps extends BaseComponentProps, AccessibleProps {
  /** Whether modal is open */
  isOpen: boolean
  /** Close handler */
  onClose: () => void
  /** Modal size */
  size?: ModalSize
  /** Prevent closing on backdrop click */
  closeOnOverlayClick?: boolean
  /** Prevent closing on Escape key */
  closeOnEsc?: boolean
  /** Initial focus element ref */
  initialFocusRef?: RefObject<HTMLElement>
}

// ============================================================================
// Chart Types
// ============================================================================

/** Single data point for charts */
export interface ChartDataPoint {
  /** X-axis label */
  label: string
  /** Y-axis value */
  value: number
  /** Optional color override */
  color?: string
  /** Additional metadata */
  [key: string]: unknown
}

/** Chart data array */
export type ChartData = ChartDataPoint[]

/** Base props for all chart components */
export interface BaseChartProps extends BaseComponentProps {
  /** Chart data */
  data: ChartData
  /** Key for X-axis values */
  xKey?: string
  /** Key for Y-axis values */
  yKey?: string
  /** Chart width (defaults to 100%) */
  width?: number | string
  /** Chart height */
  height?: number
  /** Show grid lines */
  showGrid?: boolean
  /** Show axis labels */
  showAxis?: boolean
  /** Animate on scroll into view */
  animateOnScroll?: boolean
}

// ============================================================================
// Animation Component Types
// ============================================================================

/** FadeIn component props */
export interface FadeInProps extends BaseComponentProps {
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
}

/** StaggerChildren container props */
export interface StaggerChildrenProps extends BaseComponentProps {
  /** Delay between children in seconds */
  staggerDelay?: number
  /** Direction of stagger */
  direction?: 'forward' | 'reverse'
}

/** ScrollReveal props */
export interface ScrollRevealProps extends BaseComponentProps {
  /** Viewport threshold (0-1) */
  threshold?: number
  /** Only animate once */
  once?: boolean
  /** Root margin for intersection observer */
  rootMargin?: string
}

/** ParallaxLayer props */
export interface ParallaxLayerProps extends BaseComponentProps {
  /** Speed factor (-1 to 1, negative = opposite direction) */
  speed?: number
  /** Parallax axis */
  axis?: 'y' | 'x' | 'both'
}

/** Marquee props */
export interface MarqueeProps extends BaseComponentProps {
  /** Scroll speed (pixels per second) */
  speed?: number
  /** Scroll direction */
  direction?: 'left' | 'right'
  /** Pause on hover */
  pauseOnHover?: boolean
  /** Gap between repeated content */
  gap?: number
}

// ============================================================================
// Hook Return Types
// ============================================================================

/** useTheme hook return type */
export type UseThemeReturn = ThemeContextValue

/** useReducedMotion hook return type */
export type UseReducedMotionReturn = boolean

/** useScrollProgress hook return type */
export interface UseScrollProgressReturn {
  /** Normalized scroll progress (0-1) */
  progress: number
  /** Raw scroll position in pixels */
  scrollY: number
  /** Document height in pixels */
  documentHeight: number
}

/** Scroll options for useSmoothScroll */
export interface ScrollOptions {
  /** Offset from target in pixels */
  offset?: number
  /** Animation duration in seconds */
  duration?: number
  /** Skip smooth animation */
  immediate?: boolean
}

/** useSmoothScroll hook return type */
export interface UseSmoothScrollReturn {
  /** Scroll to element or position */
  scrollTo: (target: string | number | HTMLElement, options?: ScrollOptions) => void
  /** Stop smooth scrolling */
  stop: () => void
  /** Resume smooth scrolling */
  start: () => void
  /** Current scroll position */
  scroll: number
}

// ============================================================================
// AreaChart Types (Feature 010)
// ============================================================================

/** Curve interpolation types for area/line charts */
export type CurveType = 'monotone' | 'linear' | 'step'

/** AreaChart component props */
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
// ScaleIn Animation Types (Feature 010)
// ============================================================================

/** Direction for scale animations */
export type ScaleDirection = 'up' | 'down'

/** ScaleIn animation wrapper props */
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

// ============================================================================
// SlideIn Animation Types (Feature 010)
// ============================================================================

/** SlideIn animation wrapper props */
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
