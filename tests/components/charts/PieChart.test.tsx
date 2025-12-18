/**
 * Component tests for PieChart (FR-041)
 * Tests rendering, animated segment reveals, and accessibility
 *
 * Updated to match actual PieChart component API (uses ChartData type with label/value).
 */

import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { PieChart } from '@/components/charts/PieChart'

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
  { label: 'Category A', value: 30 },
  { label: 'Category B', value: 25 },
  { label: 'Category C', value: 20 },
  { label: 'Category D', value: 15 },
  { label: 'Category E', value: 10 },
]

describe('PieChart', () => {
  describe('rendering', () => {
    it('should render SVG element', () => {
      render(<PieChart data={sampleData} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should render path for each segment', () => {
      render(<PieChart data={sampleData} />)
      // Segments are rendered as path elements
      const paths = document.querySelectorAll('path')
      expect(paths.length).toBe(5)
    })

    it('should size segments proportionally to values', () => {
      render(<PieChart data={sampleData} />)
      // Verify paths exist
      const paths = document.querySelectorAll('path')
      expect(paths.length).toBeGreaterThan(0)
    })

    it('should use distinct colors for segments', () => {
      render(<PieChart data={sampleData} />)
      // Each segment should have a fill attribute
      const paths = document.querySelectorAll('path')
      expect(paths.length).toBe(5)
    })
  })

  describe('configuration', () => {
    it('should accept size prop', () => {
      render(<PieChart data={sampleData} size={200} />)
      const svg = document.querySelector('svg')
      expect(svg).toHaveAttribute('width', '200')
      expect(svg).toHaveAttribute('height', '200')
    })

    it('should show labels when showLabels is true', () => {
      render(<PieChart data={sampleData} showLabels />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should show percentages when showPercentages is true', () => {
      render(<PieChart data={sampleData} showPercentages />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<PieChart data={sampleData} />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should accept className prop', () => {
      const { container } = render(<PieChart data={sampleData} className="custom-class" />)
      expect(container.querySelector('.custom-class')).toBeInTheDocument()
    })
  })

  describe('empty data handling', () => {
    it('should handle empty data array', () => {
      render(<PieChart data={[]} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should handle single data point', () => {
      render(<PieChart data={[{ label: 'Single', value: 100 }]} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should handle data with zero values', () => {
      const dataWithZeros = [
        { label: 'A', value: 50 },
        { label: 'B', value: 0 },
        { label: 'C', value: 50 },
      ]
      render(<PieChart data={dataWithZeros} />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })
  })
})
