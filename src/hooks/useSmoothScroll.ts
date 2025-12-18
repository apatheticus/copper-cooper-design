/**
 * useSmoothScroll - Lenis smooth scrolling integration
 * Per research.md R3: Lenis + Framer Motion Scroll Sync
 *
 * @example
 * const { scrollTo, stop, start } = useSmoothScroll()
 * scrollTo('#section-id')
 * scrollTo(500, { duration: 1.5 })
 */

import Lenis from 'lenis'
import { useEffect, useRef, useState } from 'react'

import { useReducedMotion } from './useReducedMotion'

import type { ScrollOptions, UseSmoothScrollReturn } from '@/types'

/**
 * Hook that initializes Lenis smooth scrolling and provides control methods.
 * Automatically disables when prefers-reduced-motion is enabled.
 *
 * @returns Object with scrollTo, stop, start methods and current scroll position
 */
export function useSmoothScroll(): UseSmoothScrollReturn {
  const lenisRef = useRef<Lenis | null>(null)
  const rafRef = useRef<number | null>(null)
  const [scroll, setScroll] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    // Don't enable smooth scroll if reduced motion is preferred
    if (prefersReducedMotion) {
      return
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis

    // Track scroll position
    lenis.on('scroll', ({ scroll: scrollPos }: { scroll: number }) => {
      setScroll(scrollPos)
    })

    // RAF loop synced with browser
    function raf(time: number): void {
      lenis.raf(time)
      rafRef.current = requestAnimationFrame(raf)
    }
    rafRef.current = requestAnimationFrame(raf)

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReducedMotion])

  const scrollTo = (target: string | number | HTMLElement, options?: ScrollOptions): void => {
    const lenis = lenisRef.current

    if (lenis) {
      lenis.scrollTo(target, {
        offset: options?.offset ?? 0,
        duration: options?.duration ?? 1.2,
        immediate: options?.immediate ?? false,
      })
    } else {
      // Fallback for when Lenis is disabled (reduced motion)
      let targetPosition: number

      if (typeof target === 'number') {
        targetPosition = target
      } else if (typeof target === 'string') {
        const element = document.querySelector(target)
        targetPosition = element
          ? element.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0)
          : 0
      } else {
        targetPosition =
          target.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0)
      }

      window.scrollTo({
        top: targetPosition,
        behavior: options?.immediate ? 'auto' : 'smooth',
      })
    }
  }

  const stop = (): void => {
    lenisRef.current?.stop()
  }

  const start = (): void => {
    lenisRef.current?.start()
  }

  return { scrollTo, stop, start, scroll }
}
