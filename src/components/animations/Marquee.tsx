/**
 * Marquee - Infinite scrolling content component
 * Per Constitution Principle II: Animation Standards
 *
 * Creates a continuously scrolling marquee effect.
 * Content is duplicated to create seamless infinite scroll.
 *
 * @example
 * <Marquee speed={50} pauseOnHover>
 *   <span>Featured Item 1</span>
 *   <span>Featured Item 2</span>
 *   <span>Featured Item 3</span>
 * </Marquee>
 */

import { motion, useReducedMotion, useAnimationControls } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

import { cn } from '@/lib/utils'

import type { JSX, ReactNode } from 'react'

export interface MarqueeProps {
  /** Content to scroll */
  children: ReactNode
  /** Scroll speed (pixels per second) */
  speed?: number
  /** Scroll direction */
  direction?: 'left' | 'right'
  /** Pause on hover */
  pauseOnHover?: boolean
  /** Gap between repeated content (pixels) */
  gap?: number
  /** Additional CSS classes */
  className?: string
}

/**
 * Marquee component for infinite scrolling content.
 * Content is duplicated to create seamless looping animation.
 */
export function Marquee({
  children,
  speed = 50,
  direction = 'left',
  pauseOnHover = true,
  gap = 24,
  className,
}: MarqueeProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const controls = useAnimationControls()
  const [contentWidth, setContentWidth] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Measure content width
  useEffect(() => {
    if (contentRef.current) {
      setContentWidth(contentRef.current.offsetWidth + gap)
    }
  }, [children, gap])

  // Start animation when content width is known
  useEffect(() => {
    if (contentWidth === 0 || prefersReducedMotion) return

    const duration = contentWidth / speed

    void controls.start({
      x: direction === 'left' ? -contentWidth : contentWidth,
      transition: {
        duration,
        ease: 'linear',
        repeat: Infinity,
        repeatType: 'loop',
      },
    })
  }, [contentWidth, speed, direction, controls, prefersReducedMotion])

  // Handle pause on hover
  useEffect(() => {
    if (isPaused) {
      void controls.stop()
    } else if (contentWidth > 0 && !prefersReducedMotion) {
      const duration = contentWidth / speed

      void controls.start({
        x: direction === 'left' ? -contentWidth : contentWidth,
        transition: {
          duration,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'loop',
        },
      })
    }
  }, [isPaused, contentWidth, speed, direction, controls, prefersReducedMotion])

  const handleMouseEnter = (): void => {
    if (pauseOnHover) setIsPaused(true)
  }

  const handleMouseLeave = (): void => {
    if (pauseOnHover) setIsPaused(false)
  }

  // Skip animation if user prefers reduced motion
  if (prefersReducedMotion) {
    return (
      <div className={cn('overflow-hidden', className)}>
        <div className="flex" style={{ gap }}>
          {children}
        </div>
      </div>
    )
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- pause-on-hover is UX enhancement, not primary interaction
    <section
      ref={containerRef}
      aria-label="Scrolling content"
      className={cn('overflow-hidden', className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="flex"
        style={{ gap }}
        initial={{ x: direction === 'left' ? 0 : -contentWidth }}
        animate={controls}
      >
        {/* Original content */}
        <div ref={contentRef} className="flex shrink-0" style={{ gap }}>
          {children}
        </div>
        {/* Duplicate for seamless loop */}
        <div className="flex shrink-0" style={{ gap }} aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </section>
  )
}

export default Marquee
