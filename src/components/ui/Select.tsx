/**
 * Select - Dropdown select component with keyboard navigation
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Select
 *   options={[
 *     { value: '1', label: 'Option 1' },
 *     { value: '2', label: 'Option 2' },
 *   ]}
 *   value={selected}
 *   onChange={setSelected}
 * />
 */

import { ChevronDown } from 'lucide-react'
import { forwardRef, useId } from 'react'

import { cn } from '@/lib/utils'

import type { FormFieldProps, SelectOption, ComponentSize } from '@/types'
import type { SelectHTMLAttributes } from 'react'

export interface SelectProps
  extends FormFieldProps, Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /** Select options */
  options: SelectOption[]
  /** Placeholder text */
  placeholder?: string
  /** Size variant */
  size?: ComponentSize
}

const sizeStyles: Record<ComponentSize, string> = {
  xs: 'px-2 py-1 text-xs pr-7',
  sm: 'px-2.5 py-1.5 text-sm pr-8',
  md: 'px-3 py-2 text-sm pr-9',
  lg: 'px-4 py-2.5 text-base pr-10',
  xl: 'px-5 py-3 text-lg pr-11',
  '2xl': 'px-6 py-4 text-xl pr-12',
}

/**
 * Select component with native dropdown and keyboard navigation.
 * Supports labels, helper text, and error states.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    name,
    label,
    helperText,
    error,
    disabled = false,
    required = false,
    options,
    placeholder,
    size = 'md',
    className,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
    ...props
  },
  ref
) {
  const generatedId = useId()
  const selectId = props.id ?? generatedId
  const helperId = `${selectId}-helper`
  const errorId = `${selectId}-error`

  const describedBy =
    [ariaDescribedby, error ? errorId : undefined, helperText ? helperId : undefined]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="mb-1.5 block text-sm font-medium text-fg">
          {label}
          {required && <span className="ml-1 text-error">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          name={name}
          disabled={disabled}
          required={required}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-describedby={describedBy}
          aria-invalid={!!error}
          className={cn(
            // Base styles
            'w-full appearance-none rounded-lg border bg-overlay/5 text-fg',
            'cursor-pointer transition-all duration-200',
            // Focus styles with copper glow
            'focus:border-brand-copper focus:outline-none focus:ring-2 focus:ring-brand-copper/50',
            // Size styles
            sizeStyles[size],
            // State styles
            error
              ? 'border-error focus:border-error focus:ring-error/50'
              : 'border-border/10 hover:border-border/20',
            disabled && 'cursor-not-allowed opacity-50',
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
              className="bg-surface text-fg"
            >
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-subtle"
          aria-hidden="true"
        />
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
