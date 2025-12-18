/**
 * Tabs - Tabbed interface component with animated indicator
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Tabs defaultValue="tab1">
 *   <TabList>
 *     <Tab value="tab1">Tab 1</Tab>
 *     <Tab value="tab2">Tab 2</Tab>
 *   </TabList>
 *   <TabPanel value="tab1">Content 1</TabPanel>
 *   <TabPanel value="tab2">Content 2</TabPanel>
 * </Tabs>
 */

import { motion } from 'framer-motion'
import { createContext, useContext, useState, useRef, useEffect } from 'react'

import { cn } from '@/lib/utils'

import type { JSX, ReactNode, KeyboardEvent } from 'react'

// Tabs Context
interface TabsContextValue {
  value: string
  onChange: (value: string) => void
  registerTab: (value: string, element: HTMLButtonElement | null) => void
  indicatorStyle: { left: number; width: number } | null
}

const TabsContext = createContext<TabsContextValue | null>(null)

function useTabsContext(): TabsContextValue {
  const context = useContext(TabsContext)
  if (!context) {
    throw new Error('Tab components must be used within a Tabs provider')
  }
  return context
}

// Tabs Root
export interface TabsProps {
  /** Default active tab value */
  defaultValue?: string
  /** Controlled value */
  value?: string
  /** Change handler */
  onChange?: (value: string) => void
  /** Children (TabList and TabPanels) */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function Tabs({
  defaultValue,
  value: controlledValue,
  onChange,
  children,
  className,
}: TabsProps): JSX.Element {
  const [internalValue, setInternalValue] = useState(defaultValue ?? '')
  const tabRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map())
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number } | null>(null)

  const value = controlledValue ?? internalValue

  const handleChange = (newValue: string): void => {
    if (controlledValue === undefined) {
      setInternalValue(newValue)
    }
    onChange?.(newValue)
  }

  const registerTab = (tabValue: string, element: HTMLButtonElement | null): void => {
    tabRefs.current.set(tabValue, element)
  }

  // Update indicator position
  useEffect(() => {
    const activeTab = tabRefs.current.get(value)
    if (activeTab) {
      const parent = activeTab.parentElement
      if (parent) {
        const parentRect = parent.getBoundingClientRect()
        const tabRect = activeTab.getBoundingClientRect()
        setIndicatorStyle({
          left: tabRect.left - parentRect.left,
          width: tabRect.width,
        })
      }
    }
  }, [value])

  return (
    <TabsContext.Provider value={{ value, onChange: handleChange, registerTab, indicatorStyle }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  )
}

// Tab List
export interface TabListProps {
  /** Tab buttons */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function TabList({ children, className }: TabListProps): JSX.Element {
  const { value, onChange, indicatorStyle } = useTabsContext()

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    const tabs = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')) as HTMLButtonElement[]
    const currentIndex = tabs.findIndex((tab) => tab.getAttribute('data-value') === value)

    let newIndex: number | null = null

    switch (e.key) {
      case 'ArrowLeft':
        newIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1
        break
      case 'ArrowRight':
        newIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0
        break
      case 'Home':
        newIndex = 0
        break
      case 'End':
        newIndex = tabs.length - 1
        break
    }

    if (newIndex !== null) {
      const tab = tabs[newIndex]
      if (tab) {
        const newValue = tab.getAttribute('data-value')
        if (newValue) {
          onChange(newValue)
          tab.focus()
        }
      }
    }
  }

  return (
    <div
      role="tablist"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={cn('relative flex gap-1 border-b border-border/10', className)}
    >
      {children}
      {indicatorStyle && (
        <motion.div
          layoutId="tab-indicator"
          className="absolute bottom-0 h-0.5 bg-brand-copper"
          initial={false}
          animate={{
            left: indicatorStyle.left,
            width: indicatorStyle.width,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}
    </div>
  )
}

// Tab Button
export interface TabProps {
  /** Tab value */
  value: string
  /** Disabled state */
  disabled?: boolean
  /** Tab content */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function Tab({ value, disabled = false, children, className }: TabProps): JSX.Element {
  const { value: selectedValue, onChange, registerTab } = useTabsContext()
  const isSelected = value === selectedValue
  const tabRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    registerTab(value, tabRef.current)
    return () => {
      registerTab(value, null)
    }
  }, [value, registerTab])

  return (
    <button
      ref={tabRef}
      role="tab"
      type="button"
      data-value={value}
      aria-selected={isSelected}
      aria-controls={`panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      disabled={disabled}
      onClick={() => onChange(value)}
      className={cn(
        'px-4 py-2 text-sm font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-copper focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
        isSelected ? 'text-brand-copper' : 'text-fg-muted hover:text-fg',
        disabled && 'cursor-not-allowed opacity-50',
        className
      )}
    >
      {children}
    </button>
  )
}

// Tab Panel
export interface TabPanelProps {
  /** Panel value (matches Tab value) */
  value: string
  /** Panel content */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function TabPanel({ value, children, className }: TabPanelProps): JSX.Element | null {
  const { value: selectedValue } = useTabsContext()
  const isSelected = value === selectedValue

  if (!isSelected) return null

  return (
    <motion.div
      role="tabpanel"
      id={`panel-${value}`}
      aria-labelledby={`tab-${value}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn('py-4', className)}
    >
      {children}
    </motion.div>
  )
}
