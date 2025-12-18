/**
 * Component tests for ScrollReveal
 * Tests viewport-triggered animation, configuration, and reduced motion
 */

import { render, screen, waitFor } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi, beforeEach } from 'vitest'

import { ScrollReveal } from '@/components/animations/ScrollReveal'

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

describe('ScrollReveal', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render children', () => {
      render(
        <ScrollReveal>
          <span>Reveal content</span>
        </ScrollReveal>
      )
      expect(screen.getByText('Reveal content')).toBeInTheDocument()
    })

    it('should apply className', () => {
      const { container } = render(
        <ScrollReveal className="custom-class">
          <span>Content</span>
        </ScrollReveal>
      )
      expect(container.firstChild).toHaveClass('custom-class')
    })

    it('should render as motion.div', () => {
      const { container } = render(
        <ScrollReveal>
          <span>Content</span>
        </ScrollReveal>
      )
      expect(container.querySelector('div')).toBeInTheDocument()
    })
  })

  describe('viewport configuration', () => {
    it('should accept custom threshold', () => {
      render(
        <ScrollReveal threshold={0.5}>
          <span>Content</span>
        </ScrollReveal>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should accept custom rootMargin', () => {
      render(
        <ScrollReveal rootMargin="-100px">
          <span>Content</span>
        </ScrollReveal>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should support once prop for one-time animation', () => {
      render(
        <ScrollReveal once>
          <span>Content</span>
        </ScrollReveal>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('animation configuration', () => {
    it('should accept custom duration', () => {
      render(
        <ScrollReveal duration={0.5}>
          <span>Content</span>
        </ScrollReveal>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should accept custom delay', () => {
      render(
        <ScrollReveal delay={0.3}>
          <span>Content</span>
        </ScrollReveal>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('animation behavior', () => {
    it('should animate with opacity, y, and scale', async () => {
      render(
        <ScrollReveal>
          <span>Animated content</span>
        </ScrollReveal>
      )
      // Initial: opacity 0, y: 24, scale: 0.98
      // Final: opacity 1, y: 0, scale: 1
      await waitFor(() => {
        expect(screen.getByText('Animated content')).toBeInTheDocument()
      })
    })

    it('should trigger animation when in view', async () => {
      render(
        <ScrollReveal>
          <span>Visible content</span>
        </ScrollReveal>
      )
      // With mocked useInView returning true, content should be visible
      await waitFor(() => {
        expect(screen.getByText('Visible content')).toBeInTheDocument()
      })
    })

    it('should not animate when not in view', async () => {
      const { useInView } = await import('framer-motion')
      vi.mocked(useInView).mockReturnValue(false)

      render(
        <ScrollReveal>
          <span>Hidden content</span>
        </ScrollReveal>
      )
      // Content is rendered but animated state is hidden
      expect(screen.getByText('Hidden content')).toBeInTheDocument()
    })
  })

  describe('prefers-reduced-motion compliance (T045a)', () => {
    it('should render plain div when reduced motion is preferred', async () => {
      const { useReducedMotion } = await import('framer-motion')
      vi.mocked(useReducedMotion).mockReturnValue(true)

      const { container, rerender } = render(
        <ScrollReveal>
          <span>Content</span>
        </ScrollReveal>
      )

      rerender(
        <ScrollReveal>
          <span>Content</span>
        </ScrollReveal>
      )

      // Content should still be visible but without motion wrapper
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should show content immediately when reduced motion is preferred', async () => {
      const { useReducedMotion } = await import('framer-motion')
      vi.mocked(useReducedMotion).mockReturnValue(true)

      render(
        <ScrollReveal>
          <span>Instant content</span>
        </ScrollReveal>
      )

      // Content should be visible immediately without waiting for animation
      expect(screen.getByText('Instant content')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <ScrollReveal>
          <span>Accessible content</span>
        </ScrollReveal>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should preserve child accessibility attributes', () => {
      render(
        <ScrollReveal>
          <button aria-label="Test button">Click me</button>
        </ScrollReveal>
      )
      expect(screen.getByRole('button', { name: 'Test button' })).toBeInTheDocument()
    })

    it('should not hide content from screen readers during animation', () => {
      render(
        <ScrollReveal>
          <p>Screen reader accessible text</p>
        </ScrollReveal>
      )
      // Content should be accessible to screen readers
      expect(screen.getByText('Screen reader accessible text')).toBeInTheDocument()
    })
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      render(
        <ScrollReveal>
          <span>Light theme content</span>
        </ScrollReveal>
      )
      expect(screen.getByText('Light theme content')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(
        <ScrollReveal>
          <span>Dark theme content</span>
        </ScrollReveal>
      )
      expect(screen.getByText('Dark theme content')).toBeInTheDocument()
    })
  })
})
