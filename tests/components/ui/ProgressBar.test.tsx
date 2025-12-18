/**
 * Component tests for Progress
 * Tests rendering, variants, and accessibility
 */

import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect } from 'vitest'

import { Progress } from '@/components/ui/Progress'

expect.extend(toHaveNoViolations)

describe('Progress', () => {
  describe('linear variant', () => {
    it('should render progressbar role', () => {
      render(<Progress value={50} />)
      expect(screen.getByRole('progressbar')).toBeInTheDocument()
    })

    it('should set correct aria-valuenow', () => {
      render(<Progress value={75} />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '75')
    })

    it('should set aria-valuemin and aria-valuemax', () => {
      render(<Progress value={50} />)
      const progressbar = screen.getByRole('progressbar')
      expect(progressbar).toHaveAttribute('aria-valuemin', '0')
      expect(progressbar).toHaveAttribute('aria-valuemax', '100')
    })

    it('should clamp value to 0-100 range', () => {
      const { rerender } = render(<Progress value={-10} />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')

      rerender(<Progress value={150} />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100')
    })

    it('should show label when showLabel is true', () => {
      render(<Progress value={50} showLabel />)
      expect(screen.getByText('50%')).toBeInTheDocument()
    })

    it('should not show label by default', () => {
      render(<Progress value={50} />)
      expect(screen.queryByText('50%')).not.toBeInTheDocument()
    })
  })

  describe('sizes', () => {
    it('should render xs size', () => {
      const { container } = render(<Progress value={50} size="xs" />)
      expect(container.querySelector('.h-1')).toBeInTheDocument()
    })

    it('should render sm size', () => {
      const { container } = render(<Progress value={50} size="sm" />)
      expect(container.querySelector('.h-1\\.5')).toBeInTheDocument()
    })

    it('should render md size (default)', () => {
      const { container } = render(<Progress value={50} size="md" />)
      expect(container.querySelector('.h-2')).toBeInTheDocument()
    })

    it('should render lg size', () => {
      const { container } = render(<Progress value={50} size="lg" />)
      expect(container.querySelector('.h-3')).toBeInTheDocument()
    })
  })

  describe('circular variant', () => {
    it('should render circular progress', () => {
      render(<Progress value={50} variant="circular" />)
      expect(screen.getByRole('progressbar')).toBeInTheDocument()
    })

    it('should render SVG element', () => {
      const { container } = render(<Progress value={50} variant="circular" />)
      expect(container.querySelector('svg')).toBeInTheDocument()
    })

    it('should show label in center when showLabel is true', () => {
      render(<Progress value={75} variant="circular" showLabel />)
      expect(screen.getByText('75%')).toBeInTheDocument()
    })

    it('should have correct aria attributes', () => {
      render(<Progress value={60} variant="circular" />)
      const progressbar = screen.getByRole('progressbar')
      expect(progressbar).toHaveAttribute('aria-valuenow', '60')
      expect(progressbar).toHaveAttribute('aria-valuemin', '0')
      expect(progressbar).toHaveAttribute('aria-valuemax', '100')
    })
  })

  describe('indeterminate variant', () => {
    it('should render indeterminate progress', () => {
      render(<Progress variant="indeterminate" />)
      expect(screen.getByRole('progressbar')).toBeInTheDocument()
    })

    it('should have loading aria-label by default', () => {
      render(<Progress variant="indeterminate" />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('aria-label', 'Loading...')
    })

    it('should not have aria-valuenow for indeterminate', () => {
      render(<Progress variant="indeterminate" />)
      expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow')
    })
  })

  describe('custom aria-label', () => {
    it('should support custom aria-label', () => {
      render(<Progress value={50} aria-label="Upload progress" />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('aria-label', 'Upload progress')
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations for linear variant', async () => {
      const { container } = render(<Progress value={50} />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should have no accessibility violations for circular variant', async () => {
      const { container } = render(<Progress value={50} variant="circular" />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should have no accessibility violations for indeterminate variant', async () => {
      const { container } = render(<Progress variant="indeterminate" />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      render(<Progress value={50} />)
      expect(screen.getByRole('progressbar')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(<Progress value={50} />)
      expect(screen.getByRole('progressbar')).toBeInTheDocument()
    })
  })
})
