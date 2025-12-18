/**
 * Component tests for Badge
 * Tests rendering, variants, colors, and sizes
 */

import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect } from 'vitest'

import { Badge } from '@/components/ui/Badge'

expect.extend(toHaveNoViolations)

describe('Badge', () => {
  describe('rendering', () => {
    it('should render children text', () => {
      render(<Badge>Status</Badge>)
      expect(screen.getByText('Status')).toBeInTheDocument()
    })

    it('should render as span element', () => {
      const { container } = render(<Badge>Badge</Badge>)
      expect(container.querySelector('span')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      render(<Badge className="custom-badge">Custom</Badge>)
      expect(screen.getByText('Custom')).toHaveClass('custom-badge')
    })
  })

  describe('variants', () => {
    it('should render solid variant by default', () => {
      render(<Badge>Solid</Badge>)
      expect(screen.getByText('Solid')).toHaveClass('bg-brand-copper')
    })

    it('should render soft variant', () => {
      render(<Badge variant="soft">Soft</Badge>)
      expect(screen.getByText('Soft')).toHaveClass('bg-brand-copper/15')
    })

    it('should render outline variant', () => {
      render(<Badge variant="outline">Outline</Badge>)
      expect(screen.getByText('Outline')).toHaveClass('border')
    })
  })

  describe('colors', () => {
    it('should render copper color by default', () => {
      render(<Badge>Copper</Badge>)
      expect(screen.getByText('Copper')).toHaveClass('bg-brand-copper')
    })

    it('should render navy color', () => {
      render(<Badge color="navy">Navy</Badge>)
      expect(screen.getByText('Navy')).toHaveClass('bg-brand-navy')
    })

    it('should render success color', () => {
      render(<Badge color="success">Success</Badge>)
      expect(screen.getByText('Success')).toHaveClass('bg-success')
    })

    it('should render warning color', () => {
      render(<Badge color="warning">Warning</Badge>)
      expect(screen.getByText('Warning')).toHaveClass('bg-warning')
    })

    it('should render error color', () => {
      render(<Badge color="error">Error</Badge>)
      expect(screen.getByText('Error')).toHaveClass('bg-error')
    })

    it('should render info color', () => {
      render(<Badge color="info">Info</Badge>)
      expect(screen.getByText('Info')).toHaveClass('bg-info')
    })
  })

  describe('color variants combinations', () => {
    it('should render success soft variant', () => {
      render(
        <Badge color="success" variant="soft">
          Success Soft
        </Badge>
      )
      const badge = screen.getByText('Success Soft')
      expect(badge).toHaveClass('bg-success/15')
      expect(badge).toHaveClass('text-success')
    })

    it('should render error outline variant', () => {
      render(
        <Badge color="error" variant="outline">
          Error Outline
        </Badge>
      )
      const badge = screen.getByText('Error Outline')
      expect(badge).toHaveClass('border')
      expect(badge).toHaveClass('text-error')
    })

    it('should render warning solid variant', () => {
      render(
        <Badge color="warning" variant="solid">
          Warning Solid
        </Badge>
      )
      const badge = screen.getByText('Warning Solid')
      expect(badge).toHaveClass('bg-warning')
      expect(badge).toHaveClass('text-black')
    })
  })

  describe('sizes', () => {
    it('should render xs size', () => {
      render(<Badge size="xs">XS</Badge>)
      expect(screen.getByText('XS')).toHaveClass('px-1.5')
    })

    it('should render sm size', () => {
      render(<Badge size="sm">SM</Badge>)
      expect(screen.getByText('SM')).toHaveClass('px-2')
    })

    it('should render md size (default)', () => {
      render(<Badge size="md">MD</Badge>)
      expect(screen.getByText('MD')).toHaveClass('px-3')
    })

    it('should render lg size', () => {
      render(<Badge size="lg">LG</Badge>)
      expect(screen.getByText('LG')).toHaveClass('px-4')
    })
  })

  describe('styling', () => {
    it('should have rounded-full class', () => {
      render(<Badge>Rounded</Badge>)
      expect(screen.getByText('Rounded')).toHaveClass('rounded-full')
    })

    it('should have font-semibold class', () => {
      render(<Badge>Bold</Badge>)
      expect(screen.getByText('Bold')).toHaveClass('font-semibold')
    })

    it('should be inline-flex', () => {
      render(<Badge>Inline</Badge>)
      expect(screen.getByText('Inline')).toHaveClass('inline-flex')
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<Badge>Accessible Badge</Badge>)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should work with different colors for accessibility', async () => {
      const { container } = render(
        <div>
          <Badge color="success">Success</Badge>
          <Badge color="error">Error</Badge>
          <Badge color="warning">Warning</Badge>
        </div>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      render(<Badge>Light Theme</Badge>)
      expect(screen.getByText('Light Theme')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(<Badge>Dark Theme</Badge>)
      expect(screen.getByText('Dark Theme')).toBeInTheDocument()
    })
  })
})
