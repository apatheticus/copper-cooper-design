/**
 * ParallaxLayer - Scroll-linked parallax effect component
 * Per Constitution Principle II: Animation Standards
 *
 * Creates parallax scrolling effects by translating content
 * at a different rate than the scroll position.
 *
 * @example
 * <ParallaxLayer speed={0.5}>
 *   <img src="background.jpg" alt="Parallax background" />
 * </ParallaxLayer>
 */

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

import type { JSX, ReactNode } from 'react'

export interface ParallaxLayerProps {
  /** Content to apply parallax effect to */
  children: ReactNode
  /** Speed factor (-1 to 1, negative = opposite direction) */
  speed?: number
  /** Parallax axis */
  axis?: 'y' | 'x' | 'both'
  /** Additional CSS classes */
  className?: string
}

/**
 * ParallaxLayer component for scroll-linked parallax effects.
 * Negative speed values move content in the opposite direction.
 * Automatically disables on reduced motion preference.
 */
export function ParallaxLayer({
  children,
  speed = 0.5,
  axis = 'y',
  className,
}: ParallaxLayerProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Calculate parallax offset (speed of 1 = 100px movement)
  const offset = 100 * speed

  const yTransform = useTransform(scrollYProgress, [0, 1], [-offset, offset])
  const xTransform = useTransform(scrollYProgress, [0, 1], [-offset, offset])

  // Skip parallax if user prefers reduced motion
  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  // Determine which transforms to apply based on axis
  const style = {
    y: axis === 'y' || axis === 'both' ? yTransform : 0,
    x: axis === 'x' || axis === 'both' ? xTransform : 0,
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={style}>{children}</motion.div>
    </div>
  )
}

export default ParallaxLayer
