/**
 * Unit tests for src/lib/motionVariants.ts
 * Tests motion variant definitions and factory functions
 */

import { describe, it, expect } from 'vitest'

import {
  easings,
  springs,
  durations,
  fadeInUp,
  fadeInDown,
  fadeInLeft,
  fadeInRight,
  fade,
  scaleUp,
  pageTransition,
  staggerContainer,
  staggerItem,
  modalBackdrop,
  modalContent,
  tooltip,
  reducedMotionVariants,
  createFadeIn,
  createStaggerContainer,
  createScale,
  getMotionVariants,
} from '@/lib/motionVariants'

describe('motionVariants', () => {
  describe('easings', () => {
    it('should define smooth easing curve', () => {
      expect(easings.smooth).toEqual([0.25, 0.1, 0.25, 1])
    })

    it('should define spring easing curve', () => {
      expect(easings.spring).toEqual([0.175, 0.885, 0.32, 1.275])
    })

    it('should define glass easing curve', () => {
      expect(easings.glass).toEqual([0.22, 0.61, 0.36, 1])
    })

    it('should have exactly 4 values per easing (cubic bezier)', () => {
      Object.values(easings).forEach((easing) => {
        expect(easing).toHaveLength(4)
      })
    })
  })

  describe('springs', () => {
    it('should define default spring config', () => {
      expect(springs.default).toEqual({
        type: 'spring',
        stiffness: 100,
        damping: 15,
      })
    })

    it('should define bouncy spring config', () => {
      expect(springs.bouncy.stiffness).toBe(200)
      expect(springs.bouncy.damping).toBe(12)
    })

    it('should define stiff spring config', () => {
      expect(springs.stiff.stiffness).toBe(300)
      expect(springs.stiff.damping).toBe(20)
    })

    it('should define gentle spring config with mass', () => {
      expect(springs.gentle.mass).toBe(1.2)
    })
  })

  describe('durations', () => {
    it('should define fast duration as 0.1s', () => {
      expect(durations.fast).toBe(0.1)
    })

    it('should define normal duration as 0.2s', () => {
      expect(durations.normal).toBe(0.2)
    })

    it('should define slow duration as 0.3s', () => {
      expect(durations.slow).toBe(0.3)
    })

    it('should define slower duration as 0.4s', () => {
      expect(durations.slower).toBe(0.4)
    })
  })

  describe('pre-built variants', () => {
    describe('fadeInUp', () => {
      it('should have hidden state with opacity 0 and y offset', () => {
        expect(fadeInUp.hidden).toEqual({ opacity: 0, y: 20 })
      })

      it('should have visible state with full opacity', () => {
        expect(fadeInUp.visible).toMatchObject({ opacity: 1, y: 0 })
      })
    })

    describe('fadeInDown', () => {
      it('should have hidden state with negative y offset', () => {
        expect(fadeInDown.hidden).toEqual({ opacity: 0, y: -20 })
      })
    })

    describe('fadeInLeft', () => {
      it('should have hidden state with negative x offset', () => {
        expect(fadeInLeft.hidden).toEqual({ opacity: 0, x: -20 })
      })
    })

    describe('fadeInRight', () => {
      it('should have hidden state with positive x offset', () => {
        expect(fadeInRight.hidden).toEqual({ opacity: 0, x: 20 })
      })
    })

    describe('fade', () => {
      it('should only animate opacity', () => {
        expect(fade.hidden).toEqual({ opacity: 0 })
        expect(fade.visible).toMatchObject({ opacity: 1 })
      })
    })

    describe('scaleUp', () => {
      it('should have hidden state with scale less than 1', () => {
        expect(scaleUp.hidden).toEqual({ opacity: 0, scale: 0.95 })
      })

      it('should have visible state with full scale', () => {
        expect(scaleUp.visible).toMatchObject({ opacity: 1, scale: 1 })
      })
    })

    describe('pageTransition', () => {
      it('should have initial, animate, and exit states', () => {
        expect(pageTransition.initial).toBeDefined()
        expect(pageTransition.animate).toBeDefined()
        expect(pageTransition.exit).toBeDefined()
      })
    })

    describe('staggerContainer', () => {
      it('should have staggerChildren in visible transition', () => {
        const visible = staggerContainer.visible as Record<string, unknown>
        const transition = visible.transition as Record<string, unknown>
        expect(transition.staggerChildren).toBe(0.1)
      })

      it('should have delayChildren in visible transition', () => {
        const visible = staggerContainer.visible as Record<string, unknown>
        const transition = visible.transition as Record<string, unknown>
        expect(transition.delayChildren).toBe(0.1)
      })
    })

    describe('staggerItem', () => {
      it('should have hidden and visible states for child animation', () => {
        expect(staggerItem.hidden).toEqual({ opacity: 0, y: 12 })
        expect(staggerItem.visible).toMatchObject({ opacity: 1, y: 0 })
      })
    })

    describe('modalBackdrop', () => {
      it('should have exit state', () => {
        expect(modalBackdrop.exit).toBeDefined()
      })
    })

    describe('modalContent', () => {
      it('should animate opacity, scale, and y position', () => {
        expect(modalContent.hidden).toEqual({ opacity: 0, scale: 0.95, y: 10 })
        expect(modalContent.visible).toMatchObject({ opacity: 1, scale: 1, y: 0 })
      })
    })

    describe('tooltip', () => {
      it('should use fast duration', () => {
        const visible = tooltip.visible as Record<string, unknown>
        const transition = visible.transition as Record<string, unknown>
        expect(transition.duration).toBe(durations.fast)
      })
    })
  })

  describe('factory functions', () => {
    describe('createFadeIn', () => {
      it('should create fade-in-up variant by default', () => {
        const variant = createFadeIn()
        expect(variant.hidden).toEqual({ opacity: 0, y: 20 })
      })

      it('should create fade-in-down variant', () => {
        const variant = createFadeIn('down')
        expect(variant.hidden).toEqual({ opacity: 0, y: -20 })
      })

      it('should create fade-in-left variant', () => {
        const variant = createFadeIn('left')
        expect(variant.hidden).toEqual({ opacity: 0, x: 20 })
      })

      it('should create fade-in-right variant', () => {
        const variant = createFadeIn('right')
        expect(variant.hidden).toEqual({ opacity: 0, x: -20 })
      })

      it('should respect custom distance', () => {
        const variant = createFadeIn('up', 50)
        expect(variant.hidden).toEqual({ opacity: 0, y: 50 })
      })

      it('should respect custom duration', () => {
        const variant = createFadeIn('up', 20, 0.5)
        const visible = variant.visible as Record<string, unknown>
        const transition = visible.transition as Record<string, unknown>
        expect(transition.duration).toBe(0.5)
      })
    })

    describe('createStaggerContainer', () => {
      it('should create container with default timing', () => {
        const variant = createStaggerContainer()
        const visible = variant.visible as Record<string, unknown>
        const transition = visible.transition as Record<string, unknown>
        expect(transition.staggerChildren).toBe(0.1)
        expect(transition.delayChildren).toBe(0.1)
      })

      it('should respect custom stagger delay', () => {
        const variant = createStaggerContainer(0.05)
        const visible = variant.visible as Record<string, unknown>
        const transition = visible.transition as Record<string, unknown>
        expect(transition.staggerChildren).toBe(0.05)
      })

      it('should respect custom delay children', () => {
        const variant = createStaggerContainer(0.1, 0.2)
        const visible = variant.visible as Record<string, unknown>
        const transition = visible.transition as Record<string, unknown>
        expect(transition.delayChildren).toBe(0.2)
      })
    })

    describe('createScale', () => {
      it('should create scale variant with default values', () => {
        const variant = createScale()
        expect(variant.hidden).toEqual({ opacity: 0, scale: 0.95 })
      })

      it('should respect custom initial scale', () => {
        const variant = createScale(0.8)
        expect(variant.hidden).toEqual({ opacity: 0, scale: 0.8 })
      })

      it('should respect custom duration', () => {
        const variant = createScale(0.95, 0.5)
        const visible = variant.visible as Record<string, unknown>
        const transition = visible.transition as Record<string, unknown>
        expect(transition.duration).toBe(0.5)
      })
    })
  })

  describe('reduced motion helpers', () => {
    describe('reducedMotionVariants', () => {
      it('should have empty hidden state', () => {
        expect(reducedMotionVariants.hidden).toEqual({})
      })

      it('should have empty visible state', () => {
        expect(reducedMotionVariants.visible).toEqual({})
      })

      it('should have empty exit state', () => {
        expect(reducedMotionVariants.exit).toEqual({})
      })
    })

    describe('getMotionVariants', () => {
      it('should return original variants when reduced motion is false', () => {
        const result = getMotionVariants(fadeInUp, false)
        expect(result).toBe(fadeInUp)
      })

      it('should return reduced motion variants when reduced motion is true', () => {
        const result = getMotionVariants(fadeInUp, true)
        expect(result).toBe(reducedMotionVariants)
      })

      it('should work with any variant type', () => {
        const customVariant = { hidden: { opacity: 0 }, visible: { opacity: 1 } }
        expect(getMotionVariants(customVariant, false)).toBe(customVariant)
        expect(getMotionVariants(customVariant, true)).toBe(reducedMotionVariants)
      })
    })
  })
})
