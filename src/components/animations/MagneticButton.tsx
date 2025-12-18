/**
 * MagneticButton - Cursor-following magnetic effect component
 * Per Constitution Principle II: Animation Standards
 *
 * Creates a magnetic effect where the button subtly follows
 * the cursor when hovering nearby.
 *
 * @example
 * <MagneticButton strength={0.4}>
 *   <Button>Hover me</Button>
 * </MagneticButton>
 */

import { motion, useReducedMotion } from 'framer-motion'
import { useRef, useState, useCallback } from 'react'

import { springs } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX, ReactNode, MouseEvent } from 'react'

export interface MagneticButtonProps {
  /** Content to apply magnetic effect to */
  children: ReactNode
  /** Magnetic pull strength (0-1) */
  strength?: number
  /** Additional CSS classes */
  className?: string
}

/**
 * MagneticButton component creates a magnetic cursor-following effect.
 * The element moves toward the cursor position when hovering.
 * Automatically disables on reduced motion preference.
 */
export function MagneticButton({
  children,
  strength = 0.3,
  className,
}: MagneticButtonProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (!ref.current || prefersReducedMotion) return

      const rect = ref.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      // Calculate offset from center, scaled by strength
      const x = (e.clientX - centerX) * strength
      const y = (e.clientY - centerY) * strength

      setPosition({ x, y })
    },
    [strength, prefersReducedMotion]
  )

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 })
  }, [])

  // Skip magnetic effect if user prefers reduced motion
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={cn('inline-block', className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        x: position.x,
        y: position.y,
      }}
      transition={springs.gentle}
    >
      {children}
    </motion.div>
  )
}

export default MagneticButton
