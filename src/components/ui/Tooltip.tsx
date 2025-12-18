/**
 * Tooltip - Hover tooltip component with positioning
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Tooltip content="Help text">
 *   <Button>Hover me</Button>
 * </Tooltip>
 * <Tooltip content="More info" position="right">
 *   <Icon />
 * </Tooltip>
 */

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

import { tooltip as tooltipVariants } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX, ReactNode, ReactElement } from 'react'

/** Tooltip position options */
export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right'

export interface TooltipProps {
  /** Tooltip content */
  content: ReactNode
  /** Trigger element */
  children: ReactElement
  /** Tooltip position */
  position?: TooltipPosition
  /** Delay before showing (ms) */
  delay?: number
  /** Additional CSS classes for tooltip */
  className?: string
}

const positionStyles: Record<TooltipPosition, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
}

const arrowStyles: Record<TooltipPosition, string> = {
  top: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-full border-t-surface-elevated/95 border-x-transparent border-b-transparent',
  bottom:
    'top-0 left-1/2 -translate-x-1/2 -translate-y-full border-b-surface-elevated/95 border-x-transparent border-t-transparent',
  left: 'right-0 top-1/2 -translate-y-1/2 translate-x-full border-l-surface-elevated/95 border-y-transparent border-r-transparent',
  right:
    'left-0 top-1/2 -translate-y-1/2 -translate-x-full border-r-surface-elevated/95 border-y-transparent border-l-transparent',
}

/**
 * Tooltip component with hover trigger and positioning.
 * Supports multiple positions and delay.
 */
export function Tooltip({
  content,
  children,
  position = 'top',
  delay = 200,
  className,
}: TooltipProps): JSX.Element {
  const [isVisible, setIsVisible] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleMouseEnter = (): void => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true)
    }, delay)
  }

  const handleMouseLeave = (): void => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsVisible(false)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <div
      role="presentation"
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            role="tooltip"
            variants={tooltipVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className={cn(
              'absolute z-50 px-3 py-1.5 text-sm font-medium',
              'rounded-lg border border-border/10 bg-surface-elevated/95 text-fg shadow-glass-elevated backdrop-blur-md',
              'pointer-events-none whitespace-nowrap',
              positionStyles[position],
              className
            )}
          >
            {content}
            <span className={cn('absolute border-4', arrowStyles[position])} aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
