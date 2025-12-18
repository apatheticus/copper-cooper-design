# Data Model: Copper Cooper React Skeleton

**Created**: 2025-12-10
**Plan**: [plan.md](./plan.md)

## Overview

This document defines the TypeScript types and interfaces for the design system skeleton. All types enforce the constitution's TypeScript strictness principle (no `any`, explicit types).

---

## Core Entities

### Theme

Represents the current color scheme applied to all components.

```typescript
// types/theme.ts
export type Theme = 'light' | 'dark'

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

// Storage key for localStorage persistence
export const THEME_STORAGE_KEY = 'copper-cooper-theme'

// Data attribute applied to document root
export const THEME_ATTRIBUTE = 'data-theme'
```

**State Transitions**:

```
┌─────────────────────────────────────────┐
│              Theme State                │
├─────────────────────────────────────────┤
│                                         │
│   ┌───────┐      toggleTheme()  ┌─────┐ │
│   │ light │ ◄──────────────────► dark │ │
│   └───────┘                     └─────┘ │
│       ▲                            ▲    │
│       │ setTheme('light')          │    │
│       │                setTheme('dark') │
│       └────────────┬───────────────┘    │
│                    │                    │
│              Initial Load               │
│      (localStorage → system pref)       │
└─────────────────────────────────────────┘
```

---

### Motion Variant

Reusable animation configuration for Framer Motion.

```typescript
// types/motion.ts
import type { Variants, Transition } from 'framer-motion'

/** Standard easing curves */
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

/** Easing configuration map */
export interface EasingConfig {
  smooth: CubicBezier
  spring: SpringConfig
  glass: CubicBezier
}

/** Duration constants in seconds */
export interface DurationConfig {
  fast: number    // 0.1
  normal: number  // 0.2
  slow: number    // 0.3
  slower: number  // 0.4
}

/** Direction for directional animations */
export type AnimationDirection = 'up' | 'down' | 'left' | 'right'

/** Variant state names */
export type VariantState = 'hidden' | 'visible' | 'exit'

/** Complete motion variant with all states */
export interface MotionVariantDefinition extends Variants {
  hidden: Record<string, unknown>
  visible: Record<string, unknown> & { transition?: Transition }
  exit?: Record<string, unknown>
}
```

---

### Design Token

Named values for design system properties.

```typescript
// types/tokens.ts

/** Brand color names */
export type BrandColor = 'copper' | 'navy' | 'slate'

/** Semantic color names */
export type SemanticColor = 'success' | 'warning' | 'error' | 'info'

/** Chart color palette */
export type ChartColor = `chart-${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}`

/** All available colors */
export type TokenColor = BrandColor | SemanticColor | ChartColor

/** Typography scale */
export type FontSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'

/** Font family names */
export type FontFamily = 'display' | 'body' | 'mono'

/** Spacing scale (Tailwind-compatible) */
export type SpacingScale =
  | 0 | 0.5 | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 14 | 16 | 20 | 24 | 28 | 32 | 36 | 40 | 44 | 48 | 52 | 56 | 60 | 64 | 72 | 80 | 96

/** Border radius names */
export type RadiusSize = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'

/** Shadow names */
export type ShadowName = 'sm' | 'md' | 'lg' | 'xl' | 'glass' | 'glass-elevated'

/** Responsive breakpoint names */
export type Breakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

/** Breakpoint pixel values */
export interface BreakpointConfig {
  sm: 640
  md: 768
  lg: 1024
  xl: 1280
  '2xl': 1536
}
```

---

## Component Prop Interfaces

### Base Props

Common props shared across components.

```typescript
// types/components.ts
import type { ReactNode, HTMLAttributes } from 'react'

/** Base props all components accept */
export interface BaseComponentProps {
  /** Additional CSS classes */
  className?: string
  /** Children elements */
  children?: ReactNode
}

/** Props for components with test IDs */
export interface TestableProps {
  /** Test ID for testing-library queries */
  'data-testid'?: string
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
```

### UI Component Size

```typescript
/** Standard component sizes */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Props for sizable components */
export interface SizeableProps {
  /** Component size variant */
  size?: ComponentSize
}
```

### Button

```typescript
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'

export interface ButtonProps extends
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
}
```

### Card

```typescript
export type CardVariant = 'default' | 'elevated' | 'interactive'

export interface CardProps extends BaseComponentProps {
  /** Visual style variant */
  variant?: CardVariant
  /** Padding size */
  padding?: ComponentSize
}

export interface CardHeaderProps extends BaseComponentProps {
  /** Optional title */
  title?: string
  /** Optional subtitle */
  subtitle?: string
  /** Action element (button, icon) */
  action?: ReactNode
}

export interface CardBodyProps extends BaseComponentProps {}

export interface CardFooterProps extends BaseComponentProps {
  /** Horizontal alignment */
  align?: 'left' | 'center' | 'right' | 'between'
}
```

### Form Components

```typescript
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

export interface InputProps extends FormFieldProps, SizeableProps {
  /** Input type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'
  /** Placeholder text */
  placeholder?: string
  /** Current value (controlled) */
  value?: string
  /** Default value (uncontrolled) */
  defaultValue?: string
  /** Change handler */
  onChange?: (value: string) => void
  /** Left addon element */
  leftAddon?: ReactNode
  /** Right addon element */
  rightAddon?: ReactNode
}

export interface SelectOption {
  /** Option value */
  value: string
  /** Display label */
  label: string
  /** Disabled state */
  disabled?: boolean
}

export interface SelectProps extends FormFieldProps, SizeableProps {
  /** Available options */
  options: SelectOption[]
  /** Placeholder text */
  placeholder?: string
  /** Current value */
  value?: string
  /** Change handler */
  onChange?: (value: string) => void
}
```

### Modal

```typescript
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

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
  initialFocusRef?: React.RefObject<HTMLElement>
}
```

---

## Chart Data Models

### Base Chart Data

```typescript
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
```

### Specific Chart Props

```typescript
export interface BarChartProps extends BaseChartProps {
  /** Bar orientation */
  orientation?: 'vertical' | 'horizontal'
  /** Gap between bars (0-1) */
  barGap?: number
  /** Corner radius for bars */
  borderRadius?: number
}

export interface LineChartProps extends BaseChartProps {
  /** Show area fill under line */
  showArea?: boolean
  /** Curve type */
  curve?: 'linear' | 'smooth' | 'step'
  /** Show data points */
  showDots?: boolean
}

export interface PieChartProps extends Omit<BaseChartProps, 'xKey' | 'yKey' | 'showGrid' | 'showAxis'> {
  /** Inner radius for donut (0 for pie) */
  innerRadius?: number
  /** Outer radius */
  outerRadius?: number
  /** Show labels */
  showLabels?: boolean
  /** Label position */
  labelPosition?: 'inside' | 'outside'
}

export interface SparklineProps {
  /** Data values */
  data: number[]
  /** Width */
  width?: number
  /** Height */
  height?: number
  /** Line color */
  color?: string
  /** Show area fill */
  showArea?: boolean
}
```

---

## Animation Component Props

```typescript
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

/** MagneticButton props */
export interface MagneticButtonProps extends ButtonProps {
  /** Magnetic strength (pixels) */
  strength?: number
  /** Spring stiffness */
  stiffness?: number
  /** Spring damping */
  damping?: number
}

/** TextReveal props */
export interface TextRevealProps extends BaseComponentProps {
  /** Text to reveal */
  text: string
  /** Reveal mode */
  mode?: 'character' | 'word' | 'line'
  /** Stagger delay per unit */
  staggerDelay?: number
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
```

---

## Hook Return Types

```typescript
/** useTheme hook return */
export type UseThemeReturn = ThemeContextValue

/** useReducedMotion hook return */
export type UseReducedMotionReturn = boolean

/** useScrollProgress hook return */
export interface UseScrollProgressReturn {
  /** Normalized scroll progress (0-1) */
  progress: number
  /** Raw scroll position in pixels */
  scrollY: number
  /** Document height in pixels */
  documentHeight: number
}

/** useSmoothScroll hook return */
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

interface ScrollOptions {
  offset?: number
  duration?: number
  immediate?: boolean
}
```

---

## Validation Rules

| Entity | Validation |
|--------|------------|
| Theme | Must be 'light' or 'dark' |
| ChartDataPoint.value | Must be finite number |
| ComponentSize | Must be one of: xs, sm, md, lg, xl |
| AnimationDirection | Must be one of: up, down, left, right |
| ParallaxLayer.speed | Must be between -1 and 1 |
| Marquee.speed | Must be positive number |

---

## Entity Relationships

```
┌─────────────────────────────────────────────────────────────────┐
│                      Design System                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ThemeContext ────────────────┬──────────────────────────────┐ │
│        │                       │                              │ │
│        ▼                       ▼                              │ │
│   ┌─────────┐           ┌──────────────┐                      │ │
│   │ Theme   │           │ Design Tokens │                     │ │
│   │ Provider│◄──────────│ (CSS vars)   │                      │ │
│   └────┬────┘           └──────────────┘                      │ │
│        │                       │                              │ │
│        │ provides               │ defines                      │ │
│        ▼                       ▼                              │ │
│   ┌─────────────────────────────────────────┐                 │ │
│   │              UI Components              │                 │ │
│   │  (Button, Card, Input, Modal, etc.)     │                 │ │
│   └────────────────────┬────────────────────┘                 │ │
│                        │                                      │ │
│                        │ wraps                                │ │
│                        ▼                                      │ │
│   ┌─────────────────────────────────────────┐                 │ │
│   │          Animation Components            │                │ │
│   │  (FadeIn, ScrollReveal, Stagger, etc.)  │◄───┐            │ │
│   └────────────────────┬────────────────────┘    │            │ │
│                        │                          │            │ │
│                        │ uses                    │ uses       │ │
│                        ▼                          │            │ │
│   ┌──────────────────────────────────────────┐   │            │ │
│   │           Motion Variants                 │───┘            │ │
│   │  (easings, durations, variant defs)      │                │ │
│   └──────────────────────────────────────────┘                │ │
│                                                                │ │
└─────────────────────────────────────────────────────────────────┘
```
