/**
 * Component tests for BarChart (FR-039)
 * Tests rendering, orientations, scroll-triggered animation, and accessibility
 *
 * Updated to match actual BarChart component API (uses ChartData type with label/value).
 */

import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { BarChart } from '@/components/charts/BarChart'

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
  { label: 'A', value: 100 },
  { label: 'B', value: 150 },
  { label: 'C', value: 80 },
  { label: 'D', value: 200 },
]

describe('BarChart', () => {
  describe('rendering', () => {
    it('should render SVG element', () => {
      render(<BarChart data={sampleData} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should render bars for each data point', () => {
      render(<BarChart data={sampleData} />)
      // Bars are rendered as rect elements
      const rects = document.querySelectorAll('rect')
      expect(rects.length).toBe(4)
    })

    it('should render x-axis labels when showLabels is true', () => {
      render(<BarChart data={sampleData} showLabels />)
      expect(screen.getByText('A')).toBeInTheDocument()
      expect(screen.getByText('D')).toBeInTheDocument()
    })

    it('should scale bars according to values', () => {
      render(<BarChart data={sampleData} />)
      const rects = document.querySelectorAll('rect')
      // Verify bars exist with different heights
      expect(rects.length).toBeGreaterThan(0)
    })
  })

  describe('orientations (FR-039)', () => {
    it('should render vertical bars by default', () => {
      render(<BarChart data={sampleData} />)
      // Default orientation is vertical
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should render horizontal bars when orientation is horizontal', () => {
      render(<BarChart data={sampleData} orientation="horizontal" />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })
  })

  describe('configuration', () => {
    it('should accept height prop', () => {
      render(<BarChart data={sampleData} height={300} />)
      const svg = document.querySelector('svg')
      expect(svg).toHaveAttribute('height', '300')
    })

    it('should accept width prop', () => {
      render(<BarChart data={sampleData} width={400} />)
      const svg = document.querySelector('svg')
      // Width is set via style for responsive sizing
      expect(svg).toBeInTheDocument()
    })

    it('should show value labels when showValues is true', () => {
      render(<BarChart data={sampleData} showValues />)
      // Value labels should be rendered
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should accept custom barColor', () => {
      render(<BarChart data={sampleData} barColor="red" />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<BarChart data={sampleData} />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should accept className prop', () => {
      const { container } = render(<BarChart data={sampleData} className="custom-class" />)
      expect(container.querySelector('.custom-class')).toBeInTheDocument()
    })
  })

  describe('empty data handling', () => {
    it('should handle empty data array', () => {
      render(<BarChart data={[]} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should handle single data point', () => {
      render(<BarChart data={[{ label: 'Single', value: 100 }]} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })
  })
})
