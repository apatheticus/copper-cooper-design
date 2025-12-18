/**
 * Copper Cooper Design System - Motion Variants Library
 * Per Constitution Principle II: Animation Standards
 * Per research.md R5: Motion Variants Architecture
 *
 * @example
 * import { fadeInUp, easings, durations, createFadeIn } from '@/lib/motionVariants'
 */

import type { AnimationDirection, CubicBezier, SpringConfig } from '@/types'
import type { Variants, Transition } from 'framer-motion'

// ============================================================================
// Easing Curves
// ============================================================================

/** Typed easing curves for consistent animations */
export const easings = {
  /** Smooth ease-out curve for general animations */
  smooth: [0.25, 0.1, 0.25, 1] as CubicBezier,
  /** Bouncy spring-like curve for playful animations */
  spring: [0.175, 0.885, 0.32, 1.275] as CubicBezier,
  /** Glass-like curve for the liquid glass aesthetic */
  glass: [0.22, 0.61, 0.36, 1] as CubicBezier,
} as const

/** Spring physics configuration */
export const springs: Record<string, SpringConfig> = {
  /** Default spring for most animations */
  default: { type: 'spring', stiffness: 100, damping: 15 },
  /** Bouncy spring for attention-grabbing animations */
  bouncy: { type: 'spring', stiffness: 200, damping: 12 },
  /** Stiff spring for snappy micro-interactions */
  stiff: { type: 'spring', stiffness: 300, damping: 20 },
  /** Gentle spring for subtle animations */
  gentle: { type: 'spring', stiffness: 80, damping: 20, mass: 1.2 },
} as const

// ============================================================================
// Duration Constants
// ============================================================================

/** Duration constants in seconds */
export const durations = {
  /** 100ms - Micro interactions, hover states */
  fast: 0.1,
  /** 200ms - Standard transitions */
  normal: 0.2,
  /** 300ms - Emphasis animations */
  slow: 0.3,
  /** 400ms - Complex animations, page transitions */
  slower: 0.4,
} as const

// ============================================================================
// Helper Functions
// ============================================================================

/** Build a transition object with duration and easing */
const buildTransition = (duration: number, ease: CubicBezier): Transition => ({
  duration,
  ease,
})

// ============================================================================
// Pre-built Variants
// ============================================================================

/** Fade in with upward motion */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: buildTransition(durations.normal, easings.glass),
  },
}

/** Fade in with downward motion */
export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: buildTransition(durations.normal, easings.glass),
  },
}

/** Fade in from left */
export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: buildTransition(durations.normal, easings.glass),
  },
}

/** Fade in from right */
export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: buildTransition(durations.normal, easings.glass),
  },
}

/** Simple fade without motion */
export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: buildTransition(durations.normal, easings.smooth),
  },
}

/** Scale up from center */
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: buildTransition(durations.normal, easings.glass),
  },
}

/** Page transition variant for route changes */
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: buildTransition(durations.slow, easings.glass),
  },
  exit: {
    opacity: 0,
    y: -16,
    transition: buildTransition(durations.normal, easings.smooth),
  },
}

/** Container for stagger animations */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

/** Item variant for use inside stagger container */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: buildTransition(durations.normal, easings.glass),
  },
}

/** Modal backdrop */
export const modalBackdrop: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: buildTransition(durations.normal, easings.smooth),
  },
  exit: {
    opacity: 0,
    transition: buildTransition(durations.fast, easings.smooth),
  },
}

/** Modal content */
export const modalContent: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: buildTransition(durations.slow, easings.glass),
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: buildTransition(durations.normal, easings.smooth),
  },
}

/** Tooltip appearance */
export const tooltip: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: buildTransition(durations.fast, easings.smooth),
  },
}

// ============================================================================
// Factory Functions
// ============================================================================

/**
 * Create a custom fade-in variant with configurable direction and distance
 *
 * @example
 * const myFade = createFadeIn('up', 30, 0.3)
 */
export function createFadeIn(
  direction: AnimationDirection = 'up',
  distance: number = 20,
  duration: number = durations.normal
): Variants {
  const transition = buildTransition(duration, easings.glass)

  switch (direction) {
    case 'up':
      return {
        hidden: { opacity: 0, y: distance },
        visible: { opacity: 1, y: 0, transition },
      }
    case 'down':
      return {
        hidden: { opacity: 0, y: -distance },
        visible: { opacity: 1, y: 0, transition },
      }
    case 'left':
      return {
        hidden: { opacity: 0, x: distance },
        visible: { opacity: 1, x: 0, transition },
      }
    case 'right':
      return {
        hidden: { opacity: 0, x: -distance },
        visible: { opacity: 1, x: 0, transition },
      }
  }
}

/**
 * Create a stagger container with custom timing
 *
 * @example
 * const container = createStaggerContainer(0.08, 0.2)
 */
export function createStaggerContainer(
  staggerDelay: number = 0.1,
  delayChildren: number = 0.1
): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  }
}

/**
 * Create a scale variant with custom scale and duration
 *
 * @example
 * const myScale = createScale(0.9, 0.25)
 */
export function createScale(
  initialScale: number = 0.95,
  duration: number = durations.normal
): Variants {
  return {
    hidden: { opacity: 0, scale: initialScale },
    visible: {
      opacity: 1,
      scale: 1,
      transition: buildTransition(duration, easings.glass),
    },
  }
}

// ============================================================================
// Reduced Motion Helpers
// ============================================================================

/** Empty variants for reduced motion - no animation */
export const reducedMotionVariants: Variants = {
  hidden: {},
  visible: {},
  exit: {},
}

/**
 * Select appropriate variants based on reduced motion preference
 *
 * @example
 * const variants = getMotionVariants(fadeInUp, prefersReducedMotion)
 */
export function getMotionVariants(variants: Variants, prefersReducedMotion: boolean): Variants {
  return prefersReducedMotion ? reducedMotionVariants : variants
}

// ============================================================================
// ScaleIn Factory Function (Feature 010)
// ============================================================================

/**
 * Create a scale-in variant with configurable direction and spring physics
 *
 * @example
 * const scaleInUp = createScaleIn('up', 0.95, 0.2)
 * const scaleInDown = createScaleIn('down', 1.05, 0.3)
 */
export function createScaleIn(
  direction: 'up' | 'down' = 'up',
  initialScale?: number,
  duration: number = durations.normal,
  fadeIn: boolean = true
): Variants {
  const scale = initialScale ?? (direction === 'up' ? 0.95 : 1.05)

  return {
    hidden: {
      scale,
      opacity: fadeIn ? 0 : 1,
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        ...springs.default,
        duration,
      },
    },
  }
}

// ============================================================================
// SlideIn Factory Function (Feature 010)
// ============================================================================

/**
 * Create a slide-in variant with configurable direction and distance
 *
 * @example
 * const slideInLeft = createSlideIn('left', 24, 0.2)
 * const slideInUp = createSlideIn('up', 40, 0.3)
 */
export function createSlideIn(
  direction: AnimationDirection = 'left',
  distance: number = 24,
  duration: number = durations.normal
): Variants {
  const getOffset = (): { x?: number; y?: number } => {
    switch (direction) {
      case 'left':
        return { x: -distance }
      case 'right':
        return { x: distance }
      case 'up':
        return { y: distance }
      case 'down':
        return { y: -distance }
    }
  }

  const offset = getOffset()

  return {
    hidden: {
      ...offset,
      opacity: 0,
    },
    visible: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: buildTransition(duration, easings.glass),
    },
  }
}
