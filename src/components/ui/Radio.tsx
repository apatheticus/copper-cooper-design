/**
 * Radio - Radio button selection component
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <RadioGroup name="color" value={selected} onChange={setSelected}>
 *   <Radio value="red" label="Red" />
 *   <Radio value="blue" label="Blue" />
 *   <Radio value="green" label="Green" />
 * </RadioGroup>
 */

import { forwardRef, useId, createContext, useContext } from 'react'

import { cn } from '@/lib/utils'

import type { FormFieldProps } from '@/types'
import type { InputHTMLAttributes, ReactNode, JSX } from 'react'

// Radio Group Context
interface RadioGroupContextValue {
  name?: string
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
}

const RadioGroupContext = createContext<RadioGroupContextValue>({})

// Radio Group Component
export interface RadioGroupProps {
  /** Group name for form submission */
  name: string
  /** Currently selected value */
  value?: string
  /** Change handler */
  onChange?: (value: string) => void
  /** Disable all radios */
  disabled?: boolean
  /** Layout direction */
  direction?: 'horizontal' | 'vertical'
  /** Radio items */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function RadioGroup({
  name,
  value,
  onChange,
  disabled = false,
  direction = 'vertical',
  children,
  className,
}: RadioGroupProps): JSX.Element {
  return (
    <RadioGroupContext.Provider value={{ name, value, onChange, disabled }}>
      <div
        role="radiogroup"
        className={cn(
          'flex',
          direction === 'vertical' ? 'flex-col gap-2' : 'flex-row flex-wrap gap-4',
          className
        )}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  )
}

// Radio Component
export interface RadioProps
  extends FormFieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Radio value */
  value: string
  /** Size variant */
  size?: 'sm' | 'md' | 'lg'
}

const sizeStyles = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
}

const dotSizes = {
  sm: 'h-1.5 w-1.5',
  md: 'h-2 w-2',
  lg: 'h-2.5 w-2.5',
}

/**
 * Radio component with accessibility support.
 * Use within RadioGroup for proper group behavior.
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  {
    name: propName,
    value,
    label,
    helperText,
    error,
    disabled: propDisabled,
    required = false,
    size = 'md',
    className,
    checked: propChecked,
    onChange: propOnChange,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
    ...props
  },
  ref
) {
  const generatedId = useId()
  const radioId = props.id ?? generatedId
  const helperId = `${radioId}-helper`
  const errorId = `${radioId}-error`

  const group = useContext(RadioGroupContext)
  const name = propName ?? group.name
  const disabled = propDisabled ?? group.disabled ?? false
  const checked = propChecked ?? (group.value ? group.value === value : undefined)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (propOnChange) {
      propOnChange(e)
    }
    if (group.onChange && e.target.checked) {
      group.onChange(value)
    }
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
          type="radio"
          id={radioId}
          name={name}
          value={value}
          checked={checked}
          disabled={disabled}
          required={required}
          onChange={handleChange}
          aria-label={ariaLabel ?? (label ? undefined : 'Radio option')}
          aria-labelledby={ariaLabelledby}
          aria-describedby={describedBy}
          className={cn(
            'peer cursor-pointer appearance-none rounded-full border bg-overlay/5',
            'transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-brand-copper/50 focus:ring-offset-2 focus:ring-offset-surface',
            'checked:border-brand-copper',
            sizeStyles[size],
            error ? 'border-error' : 'border-border/20 hover:border-border/40',
            disabled && 'cursor-not-allowed opacity-50',
            className
          )}
          {...props}
        />
        <span
          className={cn(
            'pointer-events-none absolute inset-0 flex items-center justify-center',
            'opacity-0 peer-checked:opacity-100',
            'transition-opacity duration-200'
          )}
        >
          <span className={cn('rounded-full bg-brand-copper', dotSizes[size])} />
        </span>
      </div>
      {(label || helperText || error) && (
        <div className="ml-3">
          {label && (
            <label
              htmlFor={radioId}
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
