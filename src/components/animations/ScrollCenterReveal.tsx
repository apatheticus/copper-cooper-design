/**
 * ScrollCenterReveal - Scroll-linked reveal around viewport center
 * Per Constitution Principle II: Animation Standards
 *
 * Fades/slides content in as it approaches the viewport center from below,
 * then fades/slides out as it moves past center toward the top.
 */

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

import type { JSX, ReactNode } from 'react'

export interface ScrollCenterRevealProps {
  children: ReactNode
  className?: string
  /** Max translate on Y at edges (px). Kept small for subtlety. */
  yOffset?: number
  /** Minimum opacity at edges (0..1). */
  minOpacity?: number
  /** Scale at edges (0..1). */
  edgeScale?: number
}

export function ScrollCenterReveal({
  children,
  className,
  yOffset = 16,
  minOpacity = 0.2,
  edgeScale = 0.985,
}: ScrollCenterRevealProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['center end', 'center start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [minOpacity, 1, minOpacity])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [yOffset, 0, -yOffset])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [edgeScale, 1, edgeScale])

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ opacity, y, scale }}>{children}</motion.div>
    </div>
  )
}

export default ScrollCenterReveal
