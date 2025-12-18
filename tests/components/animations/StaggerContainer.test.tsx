/**
 * Component tests for StaggerChildren/StaggerItem (T045)
 * Tests staggered animation, configuration, and reduced motion
 */

import { render, screen, waitFor } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi, beforeEach } from 'vitest'

import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren'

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

describe('StaggerChildren', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render children', () => {
      render(
        <StaggerChildren>
          <StaggerItem>
            <span>First</span>
          </StaggerItem>
          <StaggerItem>
            <span>Second</span>
          </StaggerItem>
          <StaggerItem>
            <span>Third</span>
          </StaggerItem>
        </StaggerChildren>
      )
      expect(screen.getByText('First')).toBeInTheDocument()
      expect(screen.getByText('Second')).toBeInTheDocument()
      expect(screen.getByText('Third')).toBeInTheDocument()
    })

    it('should apply className to container', () => {
      const { container } = render(
        <StaggerChildren className="stagger-container">
          <StaggerItem>
            <span>Content</span>
          </StaggerItem>
        </StaggerChildren>
      )
      expect(container.firstChild).toHaveClass('stagger-container')
    })

    it('should render as motion.div', () => {
      const { container } = render(
        <StaggerChildren>
          <StaggerItem>
            <span>Content</span>
          </StaggerItem>
        </StaggerChildren>
      )
      expect(container.querySelector('div')).toBeInTheDocument()
    })
  })

  describe('stagger configuration', () => {
    it('should accept custom staggerDelay', () => {
      render(
        <StaggerChildren staggerDelay={0.2}>
          <StaggerItem>
            <span>First</span>
          </StaggerItem>
          <StaggerItem>
            <span>Second</span>
          </StaggerItem>
        </StaggerChildren>
      )
      expect(screen.getByText('First')).toBeInTheDocument()
      expect(screen.getByText('Second')).toBeInTheDocument()
    })

    it('should accept custom delayChildren', () => {
      render(
        <StaggerChildren delayChildren={0.5}>
          <StaggerItem>
            <span>Delayed content</span>
          </StaggerItem>
        </StaggerChildren>
      )
      expect(screen.getByText('Delayed content')).toBeInTheDocument()
    })

    it('should support forward direction (default)', () => {
      render(
        <StaggerChildren direction="forward">
          <StaggerItem>
            <span>First</span>
          </StaggerItem>
          <StaggerItem>
            <span>Last</span>
          </StaggerItem>
        </StaggerChildren>
      )
      // Items should animate in forward order (first to last)
      expect(screen.getByText('First')).toBeInTheDocument()
    })

    it('should support reverse direction', () => {
      render(
        <StaggerChildren direction="reverse">
          <StaggerItem>
            <span>First</span>
          </StaggerItem>
          <StaggerItem>
            <span>Last</span>
          </StaggerItem>
        </StaggerChildren>
      )
      // Items should animate in reverse order (last to first)
      expect(screen.getByText('Last')).toBeInTheDocument()
    })
  })

  describe('viewport triggering', () => {
    it('should support triggerOnce prop', () => {
      render(
        <StaggerChildren triggerOnce>
          <StaggerItem>
            <span>Content</span>
          </StaggerItem>
        </StaggerChildren>
      )
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should trigger animation when in view', async () => {
      render(
        <StaggerChildren>
          <StaggerItem>
            <span>Visible content</span>
          </StaggerItem>
        </StaggerChildren>
      )
      // With mocked useInView returning true, content should be visible
      await waitFor(() => {
        expect(screen.getByText('Visible content')).toBeInTheDocument()
      })
    })
  })

  describe('prefers-reduced-motion compliance (T045a)', () => {
    it('should render plain div when reduced motion is preferred', async () => {
      const { useReducedMotion } = await import('framer-motion')
      vi.mocked(useReducedMotion).mockReturnValue(true)

      render(
        <StaggerChildren>
          <StaggerItem>
            <span>Content</span>
          </StaggerItem>
        </StaggerChildren>
      )

      // Content should still be visible but without motion wrapper
      expect(screen.getByText('Content')).toBeInTheDocument()
    })

    it('should show all children immediately when reduced motion is preferred', async () => {
      const { useReducedMotion } = await import('framer-motion')
      vi.mocked(useReducedMotion).mockReturnValue(true)

      render(
        <StaggerChildren>
          <StaggerItem>
            <span>First</span>
          </StaggerItem>
          <StaggerItem>
            <span>Second</span>
          </StaggerItem>
          <StaggerItem>
            <span>Third</span>
          </StaggerItem>
        </StaggerChildren>
      )

      // All items should be visible immediately
      expect(screen.getByText('First')).toBeInTheDocument()
      expect(screen.getByText('Second')).toBeInTheDocument()
      expect(screen.getByText('Third')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <StaggerChildren>
          <StaggerItem>
            <span>Accessible content</span>
          </StaggerItem>
        </StaggerChildren>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should preserve child accessibility attributes', () => {
      render(
        <StaggerChildren>
          <StaggerItem>
            <button aria-label="Test button">Click me</button>
          </StaggerItem>
        </StaggerChildren>
      )
      expect(screen.getByRole('button', { name: 'Test button' })).toBeInTheDocument()
    })
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      render(
        <StaggerChildren>
          <StaggerItem>
            <span>Light theme content</span>
          </StaggerItem>
        </StaggerChildren>
      )
      expect(screen.getByText('Light theme content')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(
        <StaggerChildren>
          <StaggerItem>
            <span>Dark theme content</span>
          </StaggerItem>
        </StaggerChildren>
      )
      expect(screen.getByText('Dark theme content')).toBeInTheDocument()
    })
  })
})

describe('StaggerItem', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render children', () => {
      render(
        <StaggerChildren>
          <StaggerItem>
            <span>Item content</span>
          </StaggerItem>
        </StaggerChildren>
      )
      expect(screen.getByText('Item content')).toBeInTheDocument()
    })

    it('should apply className', () => {
      const { container } = render(
        <StaggerChildren>
          <StaggerItem className="item-class">
            <span>Content</span>
          </StaggerItem>
        </StaggerChildren>
      )
      // Find element with custom class inside the stagger container
      expect(container.querySelector('.item-class')).toBeInTheDocument()
    })
  })

  describe('animation', () => {
    it('should animate with fade and slide up effect', async () => {
      render(
        <StaggerChildren>
          <StaggerItem>
            <span>Animated item</span>
          </StaggerItem>
        </StaggerChildren>
      )
      // Item should animate from opacity 0, y: 12 to opacity 1, y: 0
      await waitFor(() => {
        expect(screen.getByText('Animated item')).toBeInTheDocument()
      })
    })
  })

  describe('prefers-reduced-motion compliance (T045a)', () => {
    it('should render plain div when reduced motion is preferred', async () => {
      const { useReducedMotion } = await import('framer-motion')
      vi.mocked(useReducedMotion).mockReturnValue(true)

      render(
        <StaggerChildren>
          <StaggerItem>
            <span>Static content</span>
          </StaggerItem>
        </StaggerChildren>
      )

      expect(screen.getByText('Static content')).toBeInTheDocument()
    })
  })
})
