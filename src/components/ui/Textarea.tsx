/**
 * Textarea - Multi-line text input component
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Textarea placeholder="Enter description..." />
 * <Textarea label="Message" rows={5} required />
 * <Textarea error="Required field" resize="vertical" />
 */

import { forwardRef, useId } from 'react'

import { cn } from '@/lib/utils'

import type { FormFieldProps } from '@/types'
import type { TextareaHTMLAttributes } from 'react'

/** Resize behavior options */
export type ResizeOption = 'none' | 'vertical' | 'horizontal' | 'both'

export interface TextareaProps
  extends FormFieldProps, Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'children'> {
  /** Resize behavior */
  resize?: ResizeOption
}

const resizeStyles: Record<ResizeOption, string> = {
  none: 'resize-none',
  vertical: 'resize-y',
  horizontal: 'resize-x',
  both: 'resize',
}

/**
 * Textarea component with consistent styling and accessibility support.
 * Supports labels, helper text, and error states.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    name,
    label,
    helperText,
    error,
    disabled = false,
    required = false,
    resize = 'vertical',
    rows = 4,
    className,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
    ...props
  },
  ref
) {
  const generatedId = useId()
  const textareaId = props.id ?? generatedId
  const helperId = `${textareaId}-helper`
  const errorId = `${textareaId}-error`

  const describedBy =
    [ariaDescribedby, error ? errorId : undefined, helperText ? helperId : undefined]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={textareaId} className="mb-1.5 block text-sm font-medium text-fg">
          {label}
          {required && <span className="ml-1 text-error">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        name={name}
        rows={rows}
        disabled={disabled}
        required={required}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        aria-describedby={describedBy}
        aria-invalid={!!error}
        className={cn(
          // Base styles
          'w-full rounded-lg border bg-overlay/5 text-fg placeholder-fg-subtle/70',
          'px-3 py-2 text-sm',
          'transition-all duration-200',
          // Focus styles with copper glow
          'focus:border-brand-copper focus:outline-none focus:ring-2 focus:ring-brand-copper/50',
          // Resize behavior
          resizeStyles[resize],
          // State styles
          error
            ? 'border-error focus:border-error focus:ring-error/50'
            : 'border-border/10 hover:border-border/20',
          disabled && 'cursor-not-allowed opacity-50',
          className
        )}
        {...props}
      />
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
