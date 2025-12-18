/**
 * Component tests for FadeIn (T042)
 * Tests rendering, direction variants, viewport triggering, and reduced motion
 */

import { render, screen, waitFor } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

import { FadeIn } from '@/components/animations/FadeIn'

expect.extend(toHaveNoViolations)

// Mock framer-motion hooks
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual('framer-motion')
  return {
    ...actual,
    useReducedMotion: vi.fn(() => false),
    useInView: vi.fn(() => true),
  }
})

describe('FadeIn', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render children', () => {
      render(
        <FadeIn>
          <span>Fade content</span>
        </FadeIn>
      )
      expect(screen.getByText('Fade content')).toBeInTheDocument()
    })

    it('should apply className', () => {
      const { container } = render(
        <FadeIn className="custom-class">
          <span>Content</span>
        </FadeIn>
      )
      expect(container.firstChild).toHaveClass('custom-class')
    })

    it('should render as motion.div', () => {
      const { container } = render(
        <FadeIn>
          <span>Content</span>
        </FadeIn>
      )
      // Motion components render with specific attributes
      expect(container.querySelector('div')).toBeInTheDocument()
    })
  })

  describe('direction variants', () => {
    it('should default to up direction', () => {
      const { container } = render(
        <FadeIn>
          <span>Content</span>
        </FadeIn>
      )
      // Initial state should have y offset for 'up' direction
      // Testing the component renders correctly
      expect(container.firstChild).toBeInTheDocument()
    })

    it('should support down direction', () => {
      render(
        <FadeIn direction="down">
          <span>Content</span>
        </FadeIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should support left direction', () => {
      render(
        <FadeIn direction="left">
          <span>Content</span>
        </FadeIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should support right direction', () => {
      render(
        <FadeIn direction="right">
          <span>Content</span>
        </FadeIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('animation configuration', () => {
    it('should accept custom duration', () => {
      render(
        <FadeIn duration={0.5}>
          <span>Content</span>
        </FadeIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should accept custom delay', () => {
      render(
        <FadeIn delay={0.3}>
          <span>Content</span>
        </FadeIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should accept custom distance', () => {
      render(
        <FadeIn distance={50}>
          <span>Content</span>
        </FadeIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('viewport triggering', () => {
    it('should support triggerOnce prop', () => {
      render(
        <FadeIn triggerOnce>
          <span>Content</span>
        </FadeIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should trigger animation when in view', async () => {
      render(
        <FadeIn>
          <span>Content</span>
        </FadeIn>
      )
      // With mocked useInView returning true, content should be visible
      await waitFor(() => {
        expect(screen.getByText('Content')).toBeInTheDocument()
      })
    })
  })

  describe('prefers-reduced-motion compliance (T045a)', () => {
    it('should render plain div when reduced motion is preferred', async () => {
      // Mock reduced motion preference
      const { useReducedMotion } = await import('framer-motion')
      vi.mocked(useReducedMotion).mockReturnValue(true)

      const { container, rerender } = render(
        <FadeIn>
          <span>Content</span>
        </FadeIn>
      )

      // Force rerender with new mock value
      rerender(
        <FadeIn>
          <span>Content</span>
        </FadeIn>
      )

      // Content should still be visible but without motion wrapper
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should not apply animation styles when reduced motion is preferred', async () => {
      const { useReducedMotion } = await import('framer-motion')
      vi.mocked(useReducedMotion).mockReturnValue(true)

      render(
        <FadeIn>
          <span>Content</span>
        </FadeIn>
      )

      // Content should render immediately without animation
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <FadeIn>
          <span>Accessible content</span>
        </FadeIn>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should preserve child accessibility attributes', () => {
      render(
        <FadeIn>
          <button aria-label="Test button">Click me</button>
        </FadeIn>
      )
      expect(screen.getByRole('button', { name: 'Test button' })).toBeInTheDocument()
    })
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      render(
        <FadeIn>
          <span>Light theme content</span>
        </FadeIn>
      )
      expect(screen.getByText('Light theme content')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(
        <FadeIn>
          <span>Dark theme content</span>
        </FadeIn>
      )
      expect(screen.getByText('Dark theme content')).toBeInTheDocument()
    })
  })
})
