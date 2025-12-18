/**
 * useReducedMotion - Detects OS accessibility preference for reduced motion
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * const prefersReducedMotion = useReducedMotion()
 * const variants = prefersReducedMotion ? {} : fadeInUp
 */

import { useEffect, useState } from 'react'

import type { UseReducedMotionReturn } from '@/types'

const QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Hook that returns true if user prefers reduced motion.
 * Updates automatically when OS preference changes.
 *
 * @returns boolean - true if prefers-reduced-motion: reduce is enabled
 */
export function useReducedMotion(): UseReducedMotionReturn {
  // Default to false during SSR, true if JS disabled (safe fallback)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(QUERY).matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia(QUERY)

    // Set initial value
    setPrefersReducedMotion(mediaQuery.matches)

    // Handler for preference changes
    const handleChange = (event: MediaQueryListEvent): void => {
      setPrefersReducedMotion(event.matches)
    }

    // Modern browsers
    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  return prefersReducedMotion
}
