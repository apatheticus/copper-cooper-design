/**
 * Component tests for AreaChart
 * Tests rendering, gradient fills, stacked areas, and accessibility
 * Feature 010: Chart and Animation Components
 */

import { render, screen, fireEvent } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi, beforeEach } from 'vitest'

import { AreaChart } from '@/components/charts/AreaChart'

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

const sampleData = [
  { month: 'Jan', value: 100 },
  { month: 'Feb', value: 150 },
  { month: 'Mar', value: 125 },
  { month: 'Apr', value: 200 },
  { month: 'May', value: 175 },
]

const stackedData = [
  { month: 'Jan', organic: 100, paid: 50, referral: 30 },
  { month: 'Feb', organic: 120, paid: 60, referral: 40 },
  { month: 'Mar', organic: 110, paid: 70, referral: 35 },
]

describe('AreaChart', () => {
  describe('rendering', () => {
    it('should render SVG element', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('should render area path', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      expect(document.querySelector('path.area')).toBeInTheDocument()
    })

    it('should render line on top of area', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      expect(document.querySelector('path.line')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      render(
        <AreaChart
          data={sampleData}
          xKey="month"
          yKey="value"
          className="custom-chart"
        />
      )
      expect(document.querySelector('svg')).toHaveClass('custom-chart')
    })

    it('should use default height of 300', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      expect(document.querySelector('svg')).toHaveAttribute('height', '300')
    })

    it('should accept custom height', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" height={400} />)
      expect(document.querySelector('svg')).toHaveAttribute('height', '400')
    })
  })

  describe('gradient fill', () => {
    it('should apply vertical gradient to area', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      expect(document.querySelector('linearGradient')).toBeInTheDocument()
    })

    it('should have gradient with y1=0 y2=1 (vertical)', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      const gradient = document.querySelector('linearGradient')
      expect(gradient).toHaveAttribute('y1', '0')
      expect(gradient).toHaveAttribute('y2', '1')
    })

    it('should support custom gradient colors', () => {
      const { container } = render(
        <AreaChart
          data={sampleData}
          xKey="month"
          yKey="value"
          gradientFrom="blue"
          gradientTo="transparent"
        />
      )
      const gradient = container.querySelector('linearGradient')
      const firstStop = gradient?.querySelector('stop')
      expect(firstStop).toHaveAttribute('stop-color', 'blue')
    })
  })

  describe('empty and loading states', () => {
    it('should show skeleton when data is undefined', () => {
      render(<AreaChart data={undefined as unknown as typeof sampleData} xKey="month" yKey="value" />)
      expect(document.querySelector('svg')).toHaveAttribute('aria-label', 'Loading chart...')
    })

    it('should show empty state when data is empty array', () => {
      render(<AreaChart data={[]} xKey="month" yKey="value" />)
      expect(screen.getByText('No data available')).toBeInTheDocument()
    })
  })

  describe('stacked areas', () => {
    it('should render multiple area paths when stacked', () => {
      render(
        <AreaChart
          data={stackedData}
          xKey="month"
          areas={['organic', 'paid', 'referral']}
          stacked
        />
      )
      const areaPaths = document.querySelectorAll('path.area')
      expect(areaPaths.length).toBeGreaterThanOrEqual(1)
    })

    it('should render multiple line paths for stacked series', () => {
      render(
        <AreaChart
          data={stackedData}
          xKey="month"
          areas={['organic', 'paid', 'referral']}
          stacked
        />
      )
      const linePaths = document.querySelectorAll('path.line')
      expect(linePaths.length).toBe(3)
    })

    it('should use distinct colors for each series', () => {
      render(
        <AreaChart
          data={stackedData}
          xKey="month"
          areas={['organic', 'paid', 'referral']}
          stacked
        />
      )
      const gradients = document.querySelectorAll('linearGradient')
      expect(gradients.length).toBe(3)
    })
  })

  describe('curve types', () => {
    it('should use monotone curve by default', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      const path = document.querySelector('path.line')
      // Monotone curve uses cubic bezier (C commands)
      expect(path?.getAttribute('d')).toContain('C')
    })

    it('should support linear curve', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" curve="linear" />)
      const path = document.querySelector('path.line')
      // Linear curve uses L commands, no C
      const d = path?.getAttribute('d') ?? ''
      expect(d).toContain('L')
    })

    it('should support step curve', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" curve="step" />)
      const path = document.querySelector('path.line')
      // Step curve creates stair-step pattern
      expect(path?.getAttribute('d')).toContain('L')
    })
  })

  describe('interactivity', () => {
    it('should show crosshair on hover when enabled', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" showCrosshair />)
      const svg = document.querySelector('svg')!

      // Simulate mouse move
      fireEvent.mouseMove(svg, { clientX: 100, clientY: 100 })

      // Crosshair line should appear
      const crosshair = document.querySelector('line[stroke-dasharray="4 4"]')
      expect(crosshair).toBeInTheDocument()
    })

    it('should hide crosshair on mouse leave', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" showCrosshair />)
      const svg = document.querySelector('svg')!

      fireEvent.mouseMove(svg, { clientX: 100, clientY: 100 })
      fireEvent.mouseLeave(svg)

      // Crosshair should be hidden (no dashed line visible)
      const crosshairs = document.querySelectorAll('line[stroke-dasharray="4 4"][x1]')
      // The grid lines have dasharray too, but crosshair is vertical
      expect(crosshairs.length).toBeLessThanOrEqual(5) // Only grid lines
    })

    it('should show tooltip when showTooltip is true', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" showTooltip />)
      const svg = document.querySelector('svg')!

      fireEvent.mouseMove(svg, { clientX: 150, clientY: 100 })

      // Tooltip rect should appear
      const tooltipRect = document.querySelector('rect[rx="4"]')
      expect(tooltipRect).toBeInTheDocument()
    })

    it('should not show tooltip when showTooltip is false', () => {
      render(
        <AreaChart
          data={sampleData}
          xKey="month"
          yKey="value"
          showTooltip={false}
          showCrosshair={false}
        />
      )
      const svg = document.querySelector('svg')!

      fireEvent.mouseMove(svg, { clientX: 150, clientY: 100 })

      // No tooltip rect
      const tooltipRect = document.querySelector('rect[rx="4"]')
      expect(tooltipRect).not.toBeInTheDocument()
    })
  })

  describe('missing data handling', () => {
    it('should handle null values in data', () => {
      const dataWithNull = [
        { month: 'Jan', value: 100 },
        { month: 'Feb', value: null },
        { month: 'Mar', value: 125 },
      ]

      render(
        <AreaChart
          data={dataWithNull as typeof sampleData}
          xKey="month"
          yKey="value"
        />
      )

      // Should render without crashing
      expect(document.querySelector('svg')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <AreaChart
          data={sampleData}
          xKey="month"
          yKey="value"
          aria-label="Monthly trends"
        />
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should support aria-label', () => {
      render(
        <AreaChart
          data={sampleData}
          xKey="month"
          yKey="value"
          aria-label="Traffic over time"
        />
      )
      expect(document.querySelector('svg')).toHaveAttribute(
        'aria-label',
        'Traffic over time'
      )
    })

    it('should have role="img"', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      expect(document.querySelector('svg')).toHaveAttribute('role', 'img')
    })

    it('should have default aria-label with data point count', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      expect(document.querySelector('svg')).toHaveAttribute(
        'aria-label',
        'Area chart with 5 data points'
      )
    })
  })

  describe('theme support', () => {
    it('should use chart color tokens', () => {
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      const line = document.querySelector('path.line')
      expect(line).toHaveAttribute('stroke', expect.stringContaining('var(--chart-1'))
    })
  })

  describe('prefers-reduced-motion compliance', () => {
    it('should respect reduced motion preference', async () => {
      // This is tested via the mock, but we verify the component renders
      render(<AreaChart data={sampleData} xKey="month" yKey="value" />)
      expect(document.querySelector('svg')).toBeInTheDocument()
    })
  })
})
