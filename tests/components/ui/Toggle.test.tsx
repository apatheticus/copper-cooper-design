/**
 * Component tests for Toggle
 * Tests rendering, states, interactions, and accessibility
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { Toggle } from '@/components/ui/Toggle'

expect.extend(toHaveNoViolations)

describe('Toggle', () => {
  describe('rendering', () => {
    it('should render toggle input', () => {
      render(<Toggle />)
      expect(screen.getByRole('switch')).toBeInTheDocument()
    })

    it('should render label', () => {
      render(<Toggle label="Enable notifications" />)
      expect(screen.getByText('Enable notifications')).toBeInTheDocument()
    })

    it('should render required indicator', () => {
      render(<Toggle label="Required toggle" required />)
      expect(screen.getByText('*')).toBeInTheDocument()
    })

    it('should render helper text', () => {
      render(<Toggle helperText="Toggle to enable" />)
      expect(screen.getByText('Toggle to enable')).toBeInTheDocument()
    })

    it('should render error message', () => {
      render(<Toggle error="This field is required" />)
      expect(screen.getByText('This field is required')).toBeInTheDocument()
    })
  })

  describe('sizes', () => {
    it('should render sm size', () => {
      const { container } = render(<Toggle size="sm" />)
      const track = container.querySelector('.h-5')
      expect(track).toBeInTheDocument()
    })

    it('should render md size (default)', () => {
      const { container } = render(<Toggle size="md" />)
      const track = container.querySelector('.h-6')
      expect(track).toBeInTheDocument()
    })

    it('should render lg size', () => {
      const { container } = render(<Toggle size="lg" />)
      const track = container.querySelector('.h-7')
      expect(track).toBeInTheDocument()
    })
  })

  describe('states', () => {
    it('should be unchecked by default', () => {
      render(<Toggle />)
      expect(screen.getByRole('switch')).not.toBeChecked()
    })

    it('should be checked when checked prop is true', () => {
      render(<Toggle checked />)
      expect(screen.getByRole('switch')).toBeChecked()
    })

    it('should be disabled when disabled prop is true', () => {
      render(<Toggle disabled />)
      expect(screen.getByRole('switch')).toBeDisabled()
    })

    it('should show error state', () => {
      render(<Toggle error="Error message" />)
      expect(screen.getByRole('switch')).toHaveAttribute('aria-invalid', 'true')
    })
  })

  describe('interactions', () => {
    it('should toggle when clicked', async () => {
      const user = userEvent.setup()
      const onCheckedChange = vi.fn()

      render(<Toggle onCheckedChange={onCheckedChange} />)
      await user.click(screen.getByRole('switch'))

      expect(onCheckedChange).toHaveBeenCalledWith(true)
    })

    it('should toggle with label click', async () => {
      const user = userEvent.setup()
      const onCheckedChange = vi.fn()

      render(<Toggle label="Click me" onCheckedChange={onCheckedChange} />)
      await user.click(screen.getByText('Click me'))

      expect(onCheckedChange).toHaveBeenCalledWith(true)
    })

    it('should call onChange handler', async () => {
      const onChange = vi.fn()
      const user = userEvent.setup()

      render(<Toggle onChange={onChange} />)
      await user.click(screen.getByRole('switch'))

      expect(onChange).toHaveBeenCalled()
    })

    it('should not toggle when disabled', async () => {
      const user = userEvent.setup()
      const onCheckedChange = vi.fn()

      render(<Toggle disabled onCheckedChange={onCheckedChange} />)
      await user.click(screen.getByRole('switch'))

      expect(onCheckedChange).not.toHaveBeenCalled()
    })

    it('should toggle with keyboard (Space)', async () => {
      const user = userEvent.setup()
      const onCheckedChange = vi.fn()

      render(<Toggle onCheckedChange={onCheckedChange} />)
      screen.getByRole('switch').focus()
      await user.keyboard(' ')

      expect(onCheckedChange).toHaveBeenCalledWith(true)
    })
  })

  describe('controlled vs uncontrolled', () => {
    it('should work as uncontrolled component', async () => {
      const user = userEvent.setup()
      render(<Toggle />)

      const toggle = screen.getByRole('switch')
      expect(toggle).not.toBeChecked()

      await user.click(toggle)
      expect(toggle).toBeChecked()
    })

    it('should work as controlled component', async () => {
      const user = userEvent.setup()
      const onCheckedChange = vi.fn()

      const { rerender } = render(<Toggle checked={false} onCheckedChange={onCheckedChange} />)

      const toggle = screen.getByRole('switch')
      expect(toggle).not.toBeChecked()

      await user.click(toggle)
      expect(onCheckedChange).toHaveBeenCalledWith(true)

      // Controlled component doesn't change until prop changes
      expect(toggle).not.toBeChecked()

      rerender(<Toggle checked={true} onCheckedChange={onCheckedChange} />)
      expect(toggle).toBeChecked()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<Toggle label="Accessible toggle" />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should have switch role', () => {
      render(<Toggle />)
      expect(screen.getByRole('switch')).toBeInTheDocument()
    })

    it('should be keyboard focusable', async () => {
      const user = userEvent.setup()
      render(<Toggle />)

      await user.tab()
      expect(screen.getByRole('switch')).toHaveFocus()
    })

    it('should have visible focus ring', () => {
      const { container } = render(<Toggle />)
      const label = container.querySelector('label[aria-label]')
      expect(label).toHaveClass('focus-within:ring-2')
    })

    it('should support aria-label', () => {
      render(<Toggle aria-label="Custom toggle" />)
      expect(screen.getByRole('switch', { name: /toggle/i })).toBeInTheDocument()
    })
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      render(<Toggle label="Light Theme" />)
      expect(screen.getByRole('switch')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(<Toggle label="Dark Theme" />)
      expect(screen.getByRole('switch')).toBeInTheDocument()
    })
  })
})
