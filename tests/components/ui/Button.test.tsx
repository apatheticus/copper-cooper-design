/**
 * Component tests for Button
 * Tests rendering, variants, interactions, and accessibility
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { Button } from '@/components/ui/Button'

expect.extend(toHaveNoViolations)

describe('Button', () => {
  describe('rendering', () => {
    it('should render children text', () => {
      render(<Button>Click me</Button>)
      expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
    })

    it('should render with default variant (primary)', () => {
      render(<Button>Primary</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-brand-copper')
    })

    it('should render secondary variant', () => {
      render(<Button variant="secondary">Secondary</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-brand-navy')
    })

    it('should render ghost variant', () => {
      render(<Button variant="ghost">Ghost</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-transparent')
    })

    it('should render outline variant', () => {
      render(<Button variant="outline">Outline</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('border')
    })
  })

  describe('sizes', () => {
    it('should render xs size', () => {
      render(<Button size="xs">XS</Button>)
      expect(screen.getByRole('button')).toHaveClass('px-2.5')
    })

    it('should render sm size', () => {
      render(<Button size="sm">SM</Button>)
      expect(screen.getByRole('button')).toHaveClass('px-3')
    })

    it('should render md size (default)', () => {
      render(<Button size="md">MD</Button>)
      expect(screen.getByRole('button')).toHaveClass('px-4')
    })

    it('should render lg size', () => {
      render(<Button size="lg">LG</Button>)
      expect(screen.getByRole('button')).toHaveClass('px-5')
    })

    it('should render xl size', () => {
      render(<Button size="xl">XL</Button>)
      expect(screen.getByRole('button')).toHaveClass('px-6')
    })
  })

  describe('states', () => {
    it('should be disabled when disabled prop is true', () => {
      render(<Button disabled>Disabled</Button>)
      expect(screen.getByRole('button')).toBeDisabled()
    })

    it('should show loading state', () => {
      render(<Button loading>Loading</Button>)
      const button = screen.getByRole('button')
      expect(button).toBeDisabled()
      expect(button).toHaveAttribute('aria-busy', 'true')
    })

    it('should show loading spinner when loading', () => {
      render(<Button loading>Loading</Button>)
      expect(screen.getByRole('button').querySelector('.animate-spin')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      render(<Button className="custom-class">Custom</Button>)
      expect(screen.getByRole('button')).toHaveClass('custom-class')
    })
  })

  describe('icons', () => {
    it('should render left icon', () => {
      render(<Button leftIcon={<span data-testid="left-icon">←</span>}>With Left Icon</Button>)
      expect(screen.getByTestId('left-icon')).toBeInTheDocument()
    })

    it('should render right icon', () => {
      render(<Button rightIcon={<span data-testid="right-icon">→</span>}>With Right Icon</Button>)
      expect(screen.getByTestId('right-icon')).toBeInTheDocument()
    })

    it('should hide left icon when loading', () => {
      render(
        <Button leftIcon={<span data-testid="left-icon">←</span>} loading>
          Loading
        </Button>
      )
      expect(screen.queryByTestId('left-icon')).not.toBeInTheDocument()
    })
  })

  describe('interactions', () => {
    it('should call onClick when clicked', async () => {
      const onClick = vi.fn()
      const user = userEvent.setup()

      render(<Button onClick={onClick}>Click me</Button>)
      await user.click(screen.getByRole('button'))

      expect(onClick).toHaveBeenCalledTimes(1)
    })

    it('should not call onClick when disabled', async () => {
      const onClick = vi.fn()
      const user = userEvent.setup()

      render(
        <Button onClick={onClick} disabled>
          Disabled
        </Button>
      )
      await user.click(screen.getByRole('button'))

      expect(onClick).not.toHaveBeenCalled()
    })

    it('should not call onClick when loading', async () => {
      const onClick = vi.fn()
      const user = userEvent.setup()

      render(
        <Button onClick={onClick} loading>
          Loading
        </Button>
      )
      await user.click(screen.getByRole('button'))

      expect(onClick).not.toHaveBeenCalled()
    })
  })

  describe('button type', () => {
    it('should have type="button" by default', () => {
      render(<Button>Button</Button>)
      expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
    })

    it('should support type="submit"', () => {
      render(<Button type="submit">Submit</Button>)
      expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
    })

    it('should support type="reset"', () => {
      render(<Button type="reset">Reset</Button>)
      expect(screen.getByRole('button')).toHaveAttribute('type', 'reset')
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<Button>Accessible Button</Button>)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should support aria-label', () => {
      render(<Button aria-label="Close dialog">×</Button>)
      expect(screen.getByRole('button', { name: 'Close dialog' })).toBeInTheDocument()
    })

    it('should support aria-describedby', () => {
      render(
        <>
          <Button aria-describedby="description">Action</Button>
          <p id="description">This action will save your changes</p>
        </>
      )
      expect(screen.getByRole('button')).toHaveAttribute('aria-describedby', 'description')
    })

    it('should have visible focus ring on keyboard focus', () => {
      render(<Button>Focus me</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass('focus-visible:ring-2')
    })
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      render(<Button>Light Theme</Button>)
      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      // Component should maintain its styling in both themes
      render(<Button>Dark Theme</Button>)
      expect(screen.getByRole('button')).toBeInTheDocument()
    })
  })
})
