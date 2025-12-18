/**
 * useScrollProgress - Returns normalized scroll position (0-1)
 * Works with Lenis smooth scrolling
 *
 * @example
 * const { progress, scrollY } = useScrollProgress()
 * // progress: 0 at top, 1 at bottom
 */

import { useEffect, useState } from 'react'

import type { UseScrollProgressReturn } from '@/types'

/**
 * Hook that returns scroll progress as a normalized value.
 *
 * @returns Object with progress (0-1), scrollY (pixels), and documentHeight
 */
export function useScrollProgress(): UseScrollProgressReturn {
  const [state, setState] = useState<UseScrollProgressReturn>({
    progress: 0,
    scrollY: 0,
    documentHeight: 0,
  })

  useEffect(() => {
    const updateScrollProgress = (): void => {
      const scrollY = window.scrollY
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = documentHeight > 0 ? scrollY / documentHeight : 0

      setState({
        progress: Math.min(1, Math.max(0, progress)),
        scrollY,
        documentHeight,
      })
    }

    // Initial calculation
    updateScrollProgress()

    // Listen to scroll events (works with Lenis smooth scroll)
    window.addEventListener('scroll', updateScrollProgress, { passive: true })

    // Recalculate on resize (document height may change)
    window.addEventListener('resize', updateScrollProgress, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
      window.removeEventListener('resize', updateScrollProgress)
    }
  }, [])

  return state
}
