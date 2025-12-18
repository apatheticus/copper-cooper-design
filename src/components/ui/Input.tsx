/**
 * Input - Text input component with copper glow focus ring
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Input placeholder="Enter text..." />
 * <Input label="Email" type="email" required />
 * <Input error="Invalid input" helperText="Must be valid email" />
 */

import { forwardRef, useId } from 'react'

import { cn } from '@/lib/utils'

import type { FormFieldProps, ComponentSize } from '@/types'
import type { InputHTMLAttributes } from 'react'

export interface InputProps
  extends FormFieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Input size variant */
  size?: ComponentSize
  /** Left addon/icon */
  leftAddon?: React.ReactNode
  /** Right addon/icon */
  rightAddon?: React.ReactNode
}

const sizeStyles: Record<ComponentSize, string> = {
  xs: 'px-2 py-1 text-xs',
  sm: 'px-2.5 py-1.5 text-sm',
  md: 'px-3 py-2 text-sm',
  lg: 'px-4 py-2.5 text-base',
  xl: 'px-5 py-3 text-lg',
  '2xl': 'px-6 py-4 text-xl',
}

/**
 * Input component with copper glow focus ring and error states.
 * Supports labels, helper text, and addons.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    name,
    label,
    helperText,
    error,
    disabled = false,
    required = false,
    size = 'md',
    leftAddon,
    rightAddon,
    className,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
    ...props
  },
  ref
) {
  const generatedId = useId()
  const inputId = props.id ?? generatedId
  const helperId = `${inputId}-helper`
  const errorId = `${inputId}-error`

  const describedBy =
    [ariaDescribedby, error ? errorId : undefined, helperText ? helperId : undefined]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-fg">
          {label}
          {required && <span className="ml-1 text-error">*</span>}
        </label>
      )}
      <div className="relative">
        {leftAddon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle">
            {leftAddon}
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          name={name}
          disabled={disabled}
          required={required}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-describedby={describedBy}
          aria-invalid={!!error}
          className={cn(
            // Base styles
            'w-full rounded-lg border bg-overlay/5 text-fg placeholder-fg-subtle/70',
            'transition-all duration-200',
            // Focus styles with copper glow
            'focus:border-brand-copper focus:outline-none focus:ring-2 focus:ring-brand-copper/50',
            // Size styles
            sizeStyles[size],
            // Addon padding
            leftAddon ? 'pl-10' : undefined,
            rightAddon ? 'pr-10' : undefined,
            // State styles
            error
              ? 'border-error focus:border-error focus:ring-error/50'
              : 'border-border/10 hover:border-border/20',
            disabled && 'cursor-not-allowed opacity-50',
            className
          )}
          {...props}
        />
        {rightAddon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-subtle">
            {rightAddon}
          </div>
        )}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-error">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={helperId} className="mt-1.5 text-sm text-fg-muted">
          {helperText}
        </p>
      )}
    </div>
  )
})
