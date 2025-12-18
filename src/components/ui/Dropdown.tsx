/**
 * Dropdown - Menu dropdown component with keyboard navigation
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Dropdown>
 *   <DropdownTrigger>
 *     <Button>Open Menu</Button>
 *   </DropdownTrigger>
 *   <DropdownMenu>
 *     <DropdownItem onClick={handleEdit}>Edit</DropdownItem>
 *     <DropdownItem onClick={handleDelete}>Delete</DropdownItem>
 *   </DropdownMenu>
 * </Dropdown>
 */

import { motion, AnimatePresence } from 'framer-motion'
import { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react'

import { cn } from '@/lib/utils'

import type { JSX, ReactNode, ReactElement, KeyboardEvent } from 'react'

// Dropdown Context
interface DropdownContextValue {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
  triggerRef: React.RefObject<HTMLButtonElement | null>
  menuRef: React.RefObject<HTMLDivElement | null>
}

const DropdownContext = createContext<DropdownContextValue | null>(null)

function useDropdownContext(): DropdownContextValue {
  const context = useContext(DropdownContext)
  if (!context) {
    throw new Error('Dropdown components must be used within a Dropdown provider')
  }
  return context
}

// Dropdown Root
export interface DropdownProps {
  /** Children (Trigger and Menu) */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function Dropdown({ children, className }: DropdownProps): JSX.Element {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((prev) => !prev), [])

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent): void => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        close()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, close])

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: globalThis.KeyboardEvent): void => {
      if (e.key === 'Escape') {
        close()
        triggerRef.current?.focus()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, close])

  return (
    <DropdownContext.Provider value={{ isOpen, open, close, toggle, triggerRef, menuRef }}>
      <div className={cn('relative inline-block', className)}>{children}</div>
    </DropdownContext.Provider>
  )
}

// Dropdown Trigger
export interface DropdownTriggerProps {
  /** Trigger element */
  children: ReactElement
  /** Additional CSS classes */
  className?: string
}

export function DropdownTrigger({ children, className }: DropdownTriggerProps): JSX.Element {
  const { isOpen, toggle, triggerRef } = useDropdownContext()

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>): void => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <button
      ref={triggerRef}
      type="button"
      aria-haspopup="menu"
      aria-expanded={isOpen}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      className={cn('inline-flex items-center', className)}
    >
      {children}
    </button>
  )
}

// Dropdown Menu
export interface DropdownMenuProps {
  /** Menu items */
  children: ReactNode
  /** Menu alignment */
  align?: 'left' | 'right'
  /** Additional CSS classes */
  className?: string
}

export function DropdownMenu({
  children,
  align = 'left',
  className,
}: DropdownMenuProps): JSX.Element {
  const { isOpen, close, menuRef } = useDropdownContext()
  const itemsRef = useRef<HTMLButtonElement[]>([])
  const [focusedIndex, setFocusedIndex] = useState(-1)

  const registerItem = (index: number, element: HTMLButtonElement | null): void => {
    if (element) {
      itemsRef.current[index] = element
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    const items = itemsRef.current.filter(Boolean)

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setFocusedIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0))
        break
      case 'ArrowUp':
        e.preventDefault()
        setFocusedIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1))
        break
      case 'Home':
        e.preventDefault()
        setFocusedIndex(0)
        break
      case 'End':
        e.preventDefault()
        setFocusedIndex(items.length - 1)
        break
    }
  }

  useEffect(() => {
    if (focusedIndex >= 0 && itemsRef.current[focusedIndex]) {
      itemsRef.current[focusedIndex].focus()
    }
  }, [focusedIndex])

  useEffect(() => {
    if (isOpen) {
      setFocusedIndex(0)
    } else {
      setFocusedIndex(-1)
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          role="menu"
          initial={{ opacity: 0, y: -8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          onKeyDown={handleKeyDown}
          className={cn(
            'absolute z-50 mt-1 min-w-[160px] rounded-lg py-1',
            'bg-surface/95 text-fg backdrop-blur-md',
            'border border-border/10 shadow-glass-elevated',
            align === 'left' ? 'left-0' : 'right-0',
            className
          )}
        >
          <DropdownItemsContext.Provider value={{ registerItem, close }}>
            {children}
          </DropdownItemsContext.Provider>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Items Context for registration
interface DropdownItemsContextValue {
  registerItem: (index: number, element: HTMLButtonElement | null) => void
  close: () => void
}

const DropdownItemsContext = createContext<DropdownItemsContextValue | null>(null)

let itemIndex = 0

// Dropdown Item
export interface DropdownItemProps {
  /** Click handler */
  onClick?: () => void
  /** Disabled state */
  disabled?: boolean
  /** Destructive styling */
  destructive?: boolean
  /** Item content */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function DropdownItem({
  onClick,
  disabled = false,
  destructive = false,
  children,
  className,
}: DropdownItemProps): JSX.Element {
  const context = useContext(DropdownItemsContext)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const indexRef = useRef(itemIndex++)

  useEffect(() => {
    const index = indexRef.current
    context?.registerItem(index, buttonRef.current)
    return () => {
      context?.registerItem(index, null)
    }
  }, [context])

  const handleClick = (): void => {
    if (!disabled) {
      onClick?.()
      context?.close()
    }
  }

  return (
    <button
      ref={buttonRef}
      role="menuitem"
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        'w-full px-3 py-2 text-left text-sm',
        'focus:bg-overlay/10 focus:outline-none',
        'transition-colors',
        destructive ? 'text-error hover:bg-error/10' : 'text-fg hover:bg-overlay/10',
        disabled && 'cursor-not-allowed opacity-50',
        className
      )}
    >
      {children}
    </button>
  )
}

// Dropdown Separator
export function DropdownSeparator(): JSX.Element {
  return <div className="my-1 h-px bg-border/10" role="separator" />
}
