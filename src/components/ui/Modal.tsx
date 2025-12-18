/**
 * Modal - Dialog component with focus trap and backdrop blur
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Modal isOpen={isOpen} onClose={close}>
 *   <ModalHeader>Title</ModalHeader>
 *   <ModalBody>Content</ModalBody>
 *   <ModalFooter>
 *     <Button onClick={close}>Close</Button>
 *   </ModalFooter>
 * </Modal>
 */

import FocusTrap from 'focus-trap-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useCallback } from 'react'

import { modalBackdrop, modalContent } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { ModalProps, ModalSize, BaseComponentProps } from '@/types'
import type { JSX } from 'react'

const sizeStyles: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-full mx-4',
}

/**
 * Modal dialog component with backdrop blur, focus trap, and keyboard dismissal.
 */
export function Modal({
  children,
  isOpen,
  onClose,
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEsc = true,
  initialFocusRef,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
}: ModalProps): JSX.Element {
  // Handle ESC key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (closeOnEsc && e.key === 'Escape') {
        onClose()
      }
    },
    [closeOnEsc, onClose]
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKeyDown])

  return (
    <AnimatePresence>
      {isOpen && (
        <FocusTrap
          focusTrapOptions={{
            initialFocus: initialFocusRef?.current ?? undefined,
            allowOutsideClick: true,
          }}
        >
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              variants={modalBackdrop}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={closeOnOverlayClick ? onClose : undefined}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Modal Content */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={ariaLabel}
              aria-labelledby={ariaLabelledby}
              aria-describedby={ariaDescribedby}
              variants={modalContent}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={cn(
                'relative w-full rounded-xl',
                'bg-surface/95 backdrop-blur-md',
                'border border-border/10 text-fg shadow-glass-elevated',
                sizeStyles[size],
                className
              )}
            >
              {children}
            </motion.div>
          </div>
        </FocusTrap>
      )}
    </AnimatePresence>
  )
}

// Modal Header
export interface ModalHeaderProps extends BaseComponentProps {
  /** Show close button */
  showClose?: boolean
  /** Close handler */
  onClose?: () => void
}

export function ModalHeader({
  children,
  showClose = false,
  onClose,
  className,
}: ModalHeaderProps): JSX.Element {
  return (
    <div
      className={cn(
        'flex items-center justify-between px-6 py-4',
        'border-b border-border/10',
        className
      )}
    >
      <h2 className="text-lg font-semibold text-fg">{children}</h2>
      {showClose && onClose && (
        <button
          type="button"
          onClick={onClose}
          className="rounded p-1 text-fg-muted transition-colors hover:bg-overlay/10 hover:text-fg"
          aria-label="Close modal"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  )
}

// Modal Body
export function ModalBody({ children, className }: BaseComponentProps): JSX.Element {
  return <div className={cn('px-6 py-4 text-fg/80', className)}>{children}</div>
}

// Modal Footer
export interface ModalFooterProps extends BaseComponentProps {
  /** Horizontal alignment */
  align?: 'left' | 'center' | 'right' | 'between'
}

export function ModalFooter({
  children,
  align = 'right',
  className,
}: ModalFooterProps): JSX.Element {
  const alignStyles = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    between: 'justify-between',
  }

  return (
    <div
      className={cn(
        'flex items-center gap-3 px-6 py-4',
        'border-t border-border/10',
        alignStyles[align],
        className
      )}
    >
      {children}
    </div>
  )
}
