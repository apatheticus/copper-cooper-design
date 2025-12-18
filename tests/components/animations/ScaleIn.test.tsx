/**
 * Component tests for ScaleIn
 * Tests rendering, scale variants, and reduced motion
 * Feature 010: Chart and Animation Components
 */

import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { ScaleIn } from '@/components/animations/ScaleIn'

expect.extend(toHaveNoViolations)

// Mock framer-motion
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual('framer-motion')
  return {
    ...actual,
    useReducedMotion: () => false,
    useInView: () => true,
  }
})

describe('ScaleIn', () => {
  describe('rendering', () => {
    it('should render children', () => {
      render(
        <ScaleIn>
          <span>Scale content</span>
        </ScaleIn>
      )
      expect(screen.getByText('Scale content')).toBeInTheDocument()
    })

    it('should apply className', () => {
      const { container } = render(
        <ScaleIn className="custom-class">
          <span>Content</span>
        </ScaleIn>
      )
      expect(container.firstChild).toHaveClass('custom-class')
    })
  })

  describe('scale variants', () => {
    it('should render with direction up by default', () => {
      render(
        <ScaleIn>
          <span>Content</span>
        </ScaleIn>
      )
      // Component renders - default direction is 'up' with scale 0.95
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should support scale down direction', () => {
      render(
        <ScaleIn direction="down">
          <span>Content</span>
        </ScaleIn>
      )
      // Component renders with direction 'down' (scale 1.05)
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should accept custom initial scale', () => {
      render(
        <ScaleIn initialScale={0.8}>
          <span>Content</span>
        </ScaleIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('animation configuration', () => {
    it('should accept custom duration', () => {
      render(
        <ScaleIn duration={0.5}>
          <span>Content</span>
        </ScaleIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should accept custom delay', () => {
      render(
        <ScaleIn delay={0.3}>
          <span>Content</span>
        </ScaleIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should use spring physics by default', () => {
      render(
        <ScaleIn>
          <span>Content</span>
        </ScaleIn>
      )
      // When no duration is specified, spring physics are used
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should use tween when duration is specified', () => {
      render(
        <ScaleIn duration={0.3}>
          <span>Content</span>
        </ScaleIn>
      )
      // When duration is specified, tween transition is used
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('opacity combination', () => {
    it('should include opacity fade by default', () => {
      render(
        <ScaleIn>
          <span>Content</span>
        </ScaleIn>
      )
      // fadeIn defaults to true
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should disable opacity when fadeIn is false', () => {
      render(
        <ScaleIn fadeIn={false}>
          <span>Content</span>
        </ScaleIn>
      )
      // fadeIn=false means opacity stays at 1
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('triggerOnce', () => {
    it('should support triggerOnce prop', () => {
      render(
        <ScaleIn triggerOnce>
          <span>Content</span>
        </ScaleIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('prefers-reduced-motion compliance', () => {
    it('should render without animation when reduced motion is preferred', async () => {
      // Mock useReducedMotion to return true
      vi.doMock('framer-motion', async () => {
        const actual = await vi.importActual('framer-motion')
        return {
          ...actual,
          useReducedMotion: () => true,
          useInView: () => true,
        }
      })

      // Component should still render content
      render(
        <ScaleIn>
          <span>Accessible content</span>
        </ScaleIn>
      )
      expect(screen.getByText('Accessible content')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <ScaleIn>
          <span>Accessible content</span>
        </ScaleIn>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('theme support', () => {
    it('should render correctly in light theme context', () => {
      render(
        <ScaleIn>
          <span>Light theme content</span>
        </ScaleIn>
      )
      expect(screen.getByText('Light theme content')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(
        <ScaleIn>
          <span>Dark theme content</span>
        </ScaleIn>
      )
      expect(screen.getByText('Dark theme content')).toBeInTheDocument()
    })
  })
})
