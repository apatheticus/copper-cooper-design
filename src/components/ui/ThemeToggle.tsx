/**
 * ThemeToggle - Theme switcher UI component
 * Per Constitution Principle VI: Theme Support
 *
 * Provides a visually appealing toggle button for switching between
 * light and dark themes with animated icon transitions.
 *
 * @example
 * <ThemeToggle />
 *
 * @example
 * // With custom size
 * <ThemeToggle size="lg" />
 */

import { motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'

import { useThemeContext } from '@/context/ThemeContext'
import { easings } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { ComponentSize } from '@/types'
import type { JSX } from 'react'

export interface ThemeToggleProps {
  /** Toggle button size */
  size?: Extract<ComponentSize, 'sm' | 'md' | 'lg'>
  /** Additional CSS classes */
  className?: string
  /** Accessible label for screen readers */
  'aria-label'?: string
}

const sizeClasses = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
} as const

const iconSizes = {
  sm: 16,
  md: 20,
  lg: 24,
} as const

/**
 * ThemeToggle component provides a button to switch between light and dark themes.
 * Displays a sun icon in dark mode and moon icon in light mode.
 */
export function ThemeToggle({
  size = 'md',
  className,
  'aria-label': ariaLabel,
}: ThemeToggleProps): JSX.Element {
  const { theme, toggleTheme, isInitialized } = useThemeContext()
  const prefersReducedMotion = useReducedMotion()

  const isDark = theme === 'dark'
  const iconSize = iconSizes[size]

  const iconVariants = {
    initial: { scale: 0, rotate: -180, opacity: 0 },
    animate: { scale: 1, rotate: 0, opacity: 1 },
    exit: { scale: 0, rotate: 180, opacity: 0 },
  }

  const transition = prefersReducedMotion ? { duration: 0 } : { duration: 0.2, ease: easings.glass }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        'relative flex items-center justify-center rounded-full',
        'bg-brand-slate-light dark:bg-brand-navy-light',
        'hover:bg-brand-slate hover:dark:bg-brand-navy',
        'text-warm-300 dark:text-warm-400',
        'transition-colors duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-copper',
        sizeClasses[size],
        !isInitialized && 'opacity-0',
        className
      )}
      aria-label={ariaLabel ?? `Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
    >
      <span className="sr-only">{isDark ? 'Switch to light mode' : 'Switch to dark mode'}</span>

      {/* Sun icon (shown in dark mode to indicate clicking will switch to light) */}
      <motion.span
        key="sun"
        className="absolute"
        initial={isDark ? 'animate' : 'initial'}
        animate={isDark ? 'animate' : 'exit'}
        variants={iconVariants}
        transition={transition}
        aria-hidden="true"
      >
        <Sun size={iconSize} />
      </motion.span>

      {/* Moon icon (shown in light mode to indicate clicking will switch to dark) */}
      <motion.span
        key="moon"
        className="absolute"
        initial={!isDark ? 'animate' : 'initial'}
        animate={!isDark ? 'animate' : 'exit'}
        variants={iconVariants}
        transition={transition}
        aria-hidden="true"
      >
        <Moon size={iconSize} />
      </motion.span>
    </button>
  )
}

export default ThemeToggle
