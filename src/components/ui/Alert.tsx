/**
 * Alert - Notification component with semantic variants
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Alert variant="success">Operation completed successfully!</Alert>
 * <Alert variant="error" dismissible onDismiss={handleDismiss}>
 *   Error occurred
 * </Alert>
 * <Alert variant="info" title="Information">
 *   Here is some helpful information.
 * </Alert>
 */

import { X, AlertCircle, CheckCircle, AlertTriangle, Info } from 'lucide-react'

import { cn } from '@/lib/utils'

import type { SemanticColor, BaseComponentProps, AccessibleProps } from '@/types'
import type { JSX } from 'react'

/** Alert semantic variants */
export type AlertVariant = SemanticColor

export interface AlertProps extends BaseComponentProps, AccessibleProps {
  /** Semantic variant */
  variant?: AlertVariant
  /** Optional title */
  title?: string
  /** Whether alert can be dismissed */
  dismissible?: boolean
  /** Dismiss callback */
  onDismiss?: () => void
  /** Show icon */
  showIcon?: boolean
}

const variantStyles: Record<AlertVariant, string> = {
  success: 'bg-success/10 border-success/30 text-success',
  warning: 'bg-warning/10 border-warning/30 text-warning',
  error: 'bg-error/10 border-error/30 text-error',
  info: 'bg-info/10 border-info/30 text-info',
}

const iconMap: Record<AlertVariant, typeof AlertCircle> = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
  info: Info,
}

/**
 * Alert component for displaying notifications and messages.
 * Supports semantic variants and optional dismissal.
 */
export function Alert({
  children,
  variant = 'info',
  title,
  dismissible = false,
  onDismiss,
  showIcon = true,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
}: AlertProps): JSX.Element {
  const Icon = iconMap[variant]

  return (
    <div
      role="alert"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      aria-describedby={ariaDescribedby}
      className={cn('relative flex gap-3 rounded-lg border p-4', variantStyles[variant], className)}
    >
      {showIcon && <Icon className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />}
      <div className="min-w-0 flex-1">
        {title && <h4 className="mb-1 font-semibold">{title}</h4>}
        <div className="text-sm opacity-90">{children}</div>
      </div>
      {dismissible && (
        <button
          type="button"
          onClick={onDismiss}
          className="flex-shrink-0 rounded p-1 transition-colors hover:bg-overlay/10"
          aria-label="Dismiss alert"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
