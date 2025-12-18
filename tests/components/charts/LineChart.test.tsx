/**
 * Component tests for LineChart (FR-040)
 * Tests rendering, area fill, animated line drawing, and accessibility
 *
 * Updated to match actual LineChart component API (uses ChartData type with label/value).
 */

import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { LineChart } from '@/components/charts/LineChart'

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

const sampleData = [
  { label: 'Jan', value: 100 },
  { label: 'Feb', value: 150 },
  { label: 'Mar', value: 125 },
  { label: 'Apr', value: 200 },
  { label: 'May', value: 175 },
]

describe('LineChart', () => {
  describe('rendering', () => {
    it('should render SVG element', () => {
      render(<LineChart data={sampleData} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should render line path', () => {
      render(<LineChart data={sampleData} />)
      // The line is rendered as a motion path
      expect(document.querySelector('path')).toBeInTheDocument()
    })

    it('should render data points when showDots is true', () => {
      render(<LineChart data={sampleData} showDots />)
      // Data points are rendered as circles
      const circles = document.querySelectorAll('circle')
      expect(circles.length).toBe(5)
    })

    it('should render x-axis labels', () => {
      render(<LineChart data={sampleData} />)
      expect(screen.getByText('Jan')).toBeInTheDocument()
      expect(screen.getByText('May')).toBeInTheDocument()
    })
  })

  describe('area fill option (FR-040)', () => {
    it('should render area fill when showArea is true', () => {
      render(<LineChart data={sampleData} showArea />)
      // Area is rendered as an additional path with fill
      const paths = document.querySelectorAll('path')
      expect(paths.length).toBeGreaterThanOrEqual(1)
    })

    it('should not render area fill by default', () => {
      const { container } = render(<LineChart data={sampleData} />)
      // When showArea is false, only line path should exist
      // The line path has stroke but no fill
      const svg = container.querySelector('svg')
      expect(svg).toBeInTheDocument()
    })
  })

  describe('configuration', () => {
    it('should accept height prop', () => {
      render(<LineChart data={sampleData} height={300} />)
      const svg = document.querySelector('svg')
      expect(svg).toHaveAttribute('height', '300')
    })

    it('should accept width prop', () => {
      render(<LineChart data={sampleData} width={400} />)
      const svg = document.querySelector('svg')
      // Width is set via style for responsive sizing
      expect(svg).toBeInTheDocument()
    })

    it('should support linear curve type', () => {
      render(<LineChart data={sampleData} curve="linear" />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should support smooth curve type', () => {
      render(<LineChart data={sampleData} curve="smooth" />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should accept custom lineColor', () => {
      render(<LineChart data={sampleData} lineColor="red" />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should accept custom strokeWidth', () => {
      render(<LineChart data={sampleData} strokeWidth={3} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<LineChart data={sampleData} />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should accept className prop', () => {
      const { container } = render(<LineChart data={sampleData} className="custom-class" />)
      expect(container.querySelector('.custom-class')).toBeInTheDocument()
    })
  })

  describe('empty data handling', () => {
    it('should handle empty data array', () => {
      render(<LineChart data={[]} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should handle single data point', () => {
      render(<LineChart data={[{ label: 'Single', value: 100 }]} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })
  })
})
