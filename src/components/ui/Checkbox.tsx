/**
 * Checkbox - Selection control component
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Checkbox label="Accept terms" checked={checked} onChange={setChecked} />
 * <Checkbox label="Subscribe" helperText="Receive updates" />
 * <Checkbox indeterminate label="Select all" />
 */

import { Check, Minus } from 'lucide-react'
import { forwardRef, useId, useEffect, useRef } from 'react'

import { cn } from '@/lib/utils'

import type { FormFieldProps } from '@/types'
import type { InputHTMLAttributes } from 'react'

export interface CheckboxProps
  extends FormFieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Indeterminate state */
  indeterminate?: boolean
  /** Size variant */
  size?: 'sm' | 'md' | 'lg'
}

const sizeStyles = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
}

const iconSizes = {
  sm: 'h-3 w-3',
  md: 'h-3.5 w-3.5',
  lg: 'h-4 w-4',
}

/**
 * Checkbox component with accessibility support.
 * Supports labels, helper text, error states, and indeterminate state.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    name,
    label,
    helperText,
    error,
    disabled = false,
    required = false,
    indeterminate = false,
    size = 'md',
    className,
    checked,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
    ...props
  },
  forwardedRef
) {
  const generatedId = useId()
  const checkboxId = props.id ?? generatedId
  const helperId = `${checkboxId}-helper`
  const errorId = `${checkboxId}-error`
  const internalRef = useRef<HTMLInputElement>(null)

  // Handle indeterminate state
  useEffect(() => {
    const ref = (forwardedRef as React.RefObject<HTMLInputElement>) ?? internalRef
    if (ref.current) {
      ref.current.indeterminate = indeterminate
    }
  }, [indeterminate, forwardedRef])

  const describedBy =
    [ariaDescribedby, error ? errorId : undefined, helperText ? helperId : undefined]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div className="flex items-start">
      <div className="relative flex items-center">
        <input
          ref={forwardedRef ?? internalRef}
          type="checkbox"
          id={checkboxId}
          name={name}
          checked={checked}
          disabled={disabled}
          required={required}
          aria-label={ariaLabel ?? (label ? undefined : 'Checkbox')}
          aria-labelledby={ariaLabelledby}
          aria-describedby={describedBy}
          aria-invalid={!!error}
          className={cn(
            'peer cursor-pointer appearance-none rounded border bg-overlay/5',
            'transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-brand-copper/50 focus:ring-offset-2 focus:ring-offset-surface',
            'checked:border-brand-copper checked:bg-brand-copper',
            sizeStyles[size],
            error ? 'border-error' : 'border-border/20 hover:border-border/40',
            disabled && 'cursor-not-allowed opacity-50',
            className
          )}
          {...props}
        />
        <span
          className={cn(
            'pointer-events-none absolute inset-0 flex items-center justify-center text-white',
            'opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-100',
            'transition-opacity duration-200'
          )}
        >
          {indeterminate ? (
            <Minus className={iconSizes[size]} aria-hidden="true" />
          ) : (
            <Check className={iconSizes[size]} aria-hidden="true" />
          )}
        </span>
      </div>
      {(label || helperText || error) && (
        <div className="ml-3">
          {label && (
            <label
              htmlFor={checkboxId}
              className={cn(
                'cursor-pointer text-sm font-medium text-fg',
                disabled && 'cursor-not-allowed opacity-50'
              )}
            >
              {label}
              {required && <span className="ml-1 text-error">*</span>}
            </label>
          )}
          {error && (
            <p id={errorId} className="mt-0.5 text-xs text-error">
              {error}
            </p>
          )}
          {helperText && !error && (
            <p id={helperId} className="mt-0.5 text-xs text-fg-muted">
              {helperText}
            </p>
          )}
        </div>
      )}
    </div>
  )
})
