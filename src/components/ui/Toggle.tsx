/**
 * Toggle - Switch component for boolean values
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Toggle checked={enabled} onChange={setEnabled} />
 * <Toggle label="Enable notifications" />
 * <Toggle size="lg" label="Dark mode" helperText="Toggle dark mode" />
 */

import { forwardRef, useId } from 'react'

import { cn } from '@/lib/utils'

import type { FormFieldProps } from '@/types'
import type { InputHTMLAttributes } from 'react'

export interface ToggleProps
  extends FormFieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Toggle on/off state */
  checked?: boolean
  /** Change handler */
  onCheckedChange?: (checked: boolean) => void
  /** Size variant */
  size?: 'sm' | 'md' | 'lg'
}

const sizeConfig = {
  sm: {
    track: 'h-5 w-9',
    thumb: 'h-4 w-4',
    translate: 'translate-x-4',
  },
  md: {
    track: 'h-6 w-11',
    thumb: 'h-5 w-5',
    translate: 'translate-x-5',
  },
  lg: {
    track: 'h-7 w-14',
    thumb: 'h-6 w-6',
    translate: 'translate-x-7',
  },
}

/**
 * Toggle switch component for boolean states.
 * Supports labels, helper text, and error states.
 */
export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(function Toggle(
  {
    name,
    label,
    helperText,
    error,
    disabled = false,
    required = false,
    checked,
    onCheckedChange,
    size = 'md',
    className,
    onChange,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
    ...props
  },
  ref
) {
  const generatedId = useId()
  const toggleId = props.id ?? generatedId
  const helperId = `${toggleId}-helper`
  const errorId = `${toggleId}-error`
  const config = sizeConfig[size]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    onChange?.(e)
    onCheckedChange?.(e.target.checked)
  }

  const describedBy =
    [ariaDescribedby, error ? errorId : undefined, helperText ? helperId : undefined]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div className="flex items-start">
      <div className="relative flex items-center">
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          id={toggleId}
          name={name}
          checked={checked}
          disabled={disabled}
          required={required}
          onChange={handleChange}
          aria-label={ariaLabel ?? (label ? undefined : 'Toggle')}
          aria-labelledby={ariaLabelledby}
          aria-describedby={describedBy}
          aria-invalid={!!error}
          className="peer sr-only"
          {...props}
        />
        <label
          htmlFor={toggleId}
          aria-label={ariaLabel ?? (label ? `Toggle ${label}` : 'Toggle switch')}
          className={cn(
            'relative inline-flex cursor-pointer items-center rounded-full',
            'transition-colors duration-200',
            'bg-overlay/10 peer-checked:bg-brand-copper',
            'focus-within:ring-2 focus-within:ring-brand-copper/50 focus-within:ring-offset-2 focus-within:ring-offset-surface',
            error && 'ring-1 ring-error',
            disabled && 'cursor-not-allowed opacity-50',
            config.track,
            className
          )}
        >
          <span
            className={cn(
              'absolute left-0.5 rounded-full bg-white shadow-sm',
              'transition-transform duration-200',
              'peer-checked:translate-x-full',
              config.thumb,
              checked && config.translate
            )}
          />
        </label>
      </div>
      {(label || helperText || error) && (
        <div className="ml-3">
          {label && (
            <label
              htmlFor={toggleId}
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
