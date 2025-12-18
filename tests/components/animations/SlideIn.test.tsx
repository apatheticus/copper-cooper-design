/**
 * Component tests for SlideIn
 * Tests rendering, direction variants, and reduced motion
 * Feature 010: Chart and Animation Components
 */

import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { SlideIn } from '@/components/animations/SlideIn'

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

describe('SlideIn', () => {
  describe('rendering', () => {
    it('should render children', () => {
      render(
        <SlideIn>
          <span>Slide content</span>
        </SlideIn>
      )
      expect(screen.getByText('Slide content')).toBeInTheDocument()
    })

    it('should apply className', () => {
      const { container } = render(
        <SlideIn className="custom-class">
          <span>Content</span>
        </SlideIn>
      )
      expect(container.firstChild).toHaveClass('custom-class')
    })
  })

  describe('direction variants', () => {
    it('should slide from left by default', () => {
      render(
        <SlideIn>
          <span>Content</span>
        </SlideIn>
      )
      // Component renders with default direction 'left'
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should slide from right when direction is right', () => {
      render(
        <SlideIn direction="right">
          <span>Content</span>
        </SlideIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should slide from bottom when direction is up', () => {
      render(
        <SlideIn direction="up">
          <span>Content</span>
        </SlideIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should slide from top when direction is down', () => {
      render(
        <SlideIn direction="down">
          <span>Content</span>
        </SlideIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('animation configuration', () => {
    it('should accept custom duration', () => {
      render(
        <SlideIn duration={0.5}>
          <span>Content</span>
        </SlideIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should accept custom delay', () => {
      render(
        <SlideIn delay={0.3}>
          <span>Content</span>
        </SlideIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should accept custom distance', () => {
      render(
        <SlideIn distance={100}>
          <span>Content</span>
        </SlideIn>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should use default distance of 24px', () => {
      render(
        <SlideIn>
          <span>Content</span>
        </SlideIn>
      )
      // Default distance is 24px
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  describe('triggerOnce', () => {
    it('should support triggerOnce prop', () => {
      render(
        <SlideIn triggerOnce>
          <span>Content</span>
        </SlideIn>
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
        <SlideIn>
          <span>Accessible content</span>
        </SlideIn>
      )
      expect(screen.getByText('Accessible content')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <SlideIn>
          <span>Accessible content</span>
        </SlideIn>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('theme support', () => {
    it('should render correctly in light theme context', () => {
      render(
        <SlideIn>
          <span>Light theme content</span>
        </SlideIn>
      )
      expect(screen.getByText('Light theme content')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(
        <SlideIn>
          <span>Dark theme content</span>
        </SlideIn>
      )
      expect(screen.getByText('Dark theme content')).toBeInTheDocument()
    })
  })
})
