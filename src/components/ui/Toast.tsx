/**
 * Toast - Notification toast component
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * // Use with toast state management
 * <ToastContainer position="bottom-right">
 *   <Toast variant="success" onClose={close}>
 *     Operation successful!
 *   </Toast>
 * </ToastContainer>
 */

import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react'
import { useEffect } from 'react'

import { cn } from '@/lib/utils'

import type { SemanticColor, BaseComponentProps, AccessibleProps } from '@/types'
import type { JSX, ReactNode } from 'react'

/** Toast position options */
export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

/** Toast variants */
export type ToastVariant = SemanticColor

export interface ToastProps extends BaseComponentProps, AccessibleProps {
  /** Semantic variant */
  variant?: ToastVariant
  /** Toast title */
  title?: string
  /** Auto-dismiss duration in ms (0 = no auto-dismiss) */
  duration?: number
  /** Close callback */
  onClose?: () => void
  /** Show close button */
  showClose?: boolean
}

const variantStyles: Record<ToastVariant, string> = {
  success: 'border-success/30 bg-success/10',
  warning: 'border-warning/30 bg-warning/10',
  error: 'border-error/30 bg-error/10',
  info: 'border-info/30 bg-info/10',
}

const variantIcons: Record<ToastVariant, typeof CheckCircle> = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
  info: Info,
}

const variantColors: Record<ToastVariant, string> = {
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
  info: 'text-info',
}

/**
 * Individual toast notification component.
 */
export function Toast({
  children,
  variant = 'info',
  title,
  duration = 5000,
  onClose,
  showClose = true,
  className,
  'aria-label': ariaLabel,
}: ToastProps): JSX.Element {
  const Icon = variantIcons[variant]

  useEffect(() => {
    if (duration > 0 && onClose) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  return (
    <motion.div
      role="alert"
      aria-label={ariaLabel}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'flex min-w-[300px] max-w-md gap-3 rounded-lg border p-4',
        'bg-surface/95 text-fg shadow-glass-elevated backdrop-blur-md',
        variantStyles[variant],
        className
      )}
    >
      <Icon className={cn('mt-0.5 h-5 w-5 flex-shrink-0', variantColors[variant])} />
      <div className="min-w-0 flex-1">
        {title && <p className={cn('mb-1 font-semibold', variantColors[variant])}>{title}</p>}
        <div className="text-sm text-fg/80">{children}</div>
      </div>
      {showClose && onClose && (
        <button
          type="button"
          onClick={onClose}
          className="flex-shrink-0 rounded p-1 text-fg-muted transition-colors hover:bg-overlay/10 hover:text-fg"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </motion.div>
  )
}

// Toast Container
export interface ToastContainerProps {
  /** Toast position */
  position?: ToastPosition
  /** Toast children */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

const positionStyles: Record<ToastPosition, string> = {
  'top-left': 'top-4 left-4 items-start',
  'top-center': 'top-4 left-1/2 -translate-x-1/2 items-center',
  'top-right': 'top-4 right-4 items-end',
  'bottom-left': 'bottom-4 left-4 items-start',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center',
  'bottom-right': 'bottom-4 right-4 items-end',
}

/**
 * Container for positioning toast notifications.
 */
export function ToastContainer({
  position = 'bottom-right',
  children,
  className,
}: ToastContainerProps): JSX.Element {
  return (
    <div
      className={cn(
        'pointer-events-none fixed z-50 flex flex-col gap-2',
        positionStyles[position],
        className
      )}
    >
      <AnimatePresence mode="popLayout">{children}</AnimatePresence>
    </div>
  )
}
