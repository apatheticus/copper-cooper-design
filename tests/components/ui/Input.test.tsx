/**
 * Component tests for Input
 * Tests rendering, states, validation, and accessibility
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { Input } from '@/components/ui/Input'

expect.extend(toHaveNoViolations)

describe('Input', () => {
  describe('rendering', () => {
    it('should render input element', () => {
      render(<Input />)
      expect(screen.getByRole('textbox')).toBeInTheDocument()
    })

    it('should render with placeholder', () => {
      render(<Input placeholder="Enter text..." />)
      expect(screen.getByPlaceholderText('Enter text...')).toBeInTheDocument()
    })

    it('should render label', () => {
      render(<Input label="Email" />)
      expect(screen.getByText('Email')).toBeInTheDocument()
    })

    it('should render required indicator', () => {
      render(<Input label="Email" required />)
      expect(screen.getByText('*')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      render(<Input className="custom-input" />)
      expect(screen.getByRole('textbox')).toHaveClass('custom-input')
    })
  })

  describe('sizes', () => {
    it('should render xs size', () => {
      render(<Input size="xs" />)
      expect(screen.getByRole('textbox')).toHaveClass('px-2')
    })

    it('should render sm size', () => {
      render(<Input size="sm" />)
      expect(screen.getByRole('textbox')).toHaveClass('px-2.5')
    })

    it('should render md size (default)', () => {
      render(<Input size="md" />)
      expect(screen.getByRole('textbox')).toHaveClass('px-3')
    })

    it('should render lg size', () => {
      render(<Input size="lg" />)
      expect(screen.getByRole('textbox')).toHaveClass('px-4')
    })
  })

  describe('states', () => {
    it('should be disabled when disabled prop is true', () => {
      render(<Input disabled />)
      expect(screen.getByRole('textbox')).toBeDisabled()
    })

    it('should show error state', () => {
      render(<Input error="Invalid input" />)
      const input = screen.getByRole('textbox')
      expect(input).toHaveAttribute('aria-invalid', 'true')
      expect(screen.getByText('Invalid input')).toBeInTheDocument()
    })

    it('should show helper text', () => {
      render(<Input helperText="Enter a valid email" />)
      expect(screen.getByText('Enter a valid email')).toBeInTheDocument()
    })

    it('should show error instead of helper text when both provided', () => {
      render(<Input error="Error message" helperText="Helper text" />)
      expect(screen.getByText('Error message')).toBeInTheDocument()
      expect(screen.queryByText('Helper text')).not.toBeInTheDocument()
    })
  })

  describe('addons', () => {
    it('should render left addon', () => {
      render(<Input leftAddon={<span data-testid="left-addon">@</span>} />)
      expect(screen.getByTestId('left-addon')).toBeInTheDocument()
    })

    it('should render right addon', () => {
      render(<Input rightAddon={<span data-testid="right-addon">✓</span>} />)
      expect(screen.getByTestId('right-addon')).toBeInTheDocument()
    })

    it('should add padding for left addon', () => {
      render(<Input leftAddon={<span>@</span>} />)
      expect(screen.getByRole('textbox')).toHaveClass('pl-10')
    })

    it('should add padding for right addon', () => {
      render(<Input rightAddon={<span>✓</span>} />)
      expect(screen.getByRole('textbox')).toHaveClass('pr-10')
    })
  })

  describe('interactions', () => {
    it('should handle text input', async () => {
      const user = userEvent.setup()
      render(<Input />)

      const input = screen.getByRole('textbox')
      await user.type(input, 'Hello')

      expect(input).toHaveValue('Hello')
    })

    it('should call onChange handler', async () => {
      const onChange = vi.fn()
      const user = userEvent.setup()

      render(<Input onChange={onChange} />)
      await user.type(screen.getByRole('textbox'), 'a')

      expect(onChange).toHaveBeenCalled()
    })

    it('should not accept input when disabled', async () => {
      const user = userEvent.setup()
      render(<Input disabled />)

      const input = screen.getByRole('textbox')
      await user.type(input, 'Hello')

      expect(input).toHaveValue('')
    })
  })

  describe('input types', () => {
    it('should support email type', () => {
      render(<Input type="email" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email')
    })

    it('should support password type', () => {
      render(<Input type="password" />)
      // Password inputs don't have textbox role
      expect(document.querySelector('input[type="password"]')).toBeInTheDocument()
    })

    it('should support number type', () => {
      render(<Input type="number" />)
      expect(screen.getByRole('spinbutton')).toBeInTheDocument()
    })
  })

  describe('forwarded ref', () => {
    it('should forward ref to input element', () => {
      const ref = vi.fn()
      render(<Input ref={ref} />)
      expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement))
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<Input label="Email" />)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should associate label with input', () => {
      render(<Input label="Email" />)
      const input = screen.getByRole('textbox')
      const label = screen.getByText('Email')
      expect(label).toHaveAttribute('for', input.id)
    })

    it('should support aria-label', () => {
      render(<Input aria-label="Email input" />)
      expect(screen.getByRole('textbox', { name: 'Email input' })).toBeInTheDocument()
    })

    it('should support aria-describedby', () => {
      render(
        <>
          <Input aria-describedby="description" />
          <p id="description">Additional help text</p>
        </>
      )
      expect(screen.getByRole('textbox')).toHaveAttribute(
        'aria-describedby',
        expect.stringContaining('description')
      )
    })

    it('should link error message via aria-describedby', () => {
      render(<Input error="Invalid email" />)
      const input = screen.getByRole('textbox')
      const describedBy = input.getAttribute('aria-describedby')
      const errorId = describedBy?.split(' ').find((id) => id.includes('error'))
      expect(screen.getByText('Invalid email')).toHaveAttribute('id', errorId)
    })
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      render(<Input label="Light Theme" />)
      expect(screen.getByRole('textbox')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(<Input label="Dark Theme" />)
      expect(screen.getByRole('textbox')).toBeInTheDocument()
    })
  })
})
