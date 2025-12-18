/**
 * Sidebar - Navigation sidebar with sections and active state
 * Per Constitution Principle I: Design System Fidelity
 *
 * @example
 * <Sidebar>
 *   <SidebarSection title="Main">
 *     <SidebarItem href="/" icon={Home} active>Dashboard</SidebarItem>
 *     <SidebarItem href="/projects" icon={Folder}>Projects</SidebarItem>
 *   </SidebarSection>
 *   <SidebarSection title="Settings">
 *     <SidebarItem href="/settings" icon={Settings}>Settings</SidebarItem>
 *   </SidebarSection>
 * </Sidebar>
 */

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { createContext, useContext, useState } from 'react'
import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

import type { JSX, ReactNode, ElementType } from 'react'

// Sidebar Context
interface SidebarContextValue {
  collapsed: boolean
  toggleCollapsed: () => void
}

const SidebarContext = createContext<SidebarContextValue>({
  collapsed: false,
  toggleCollapsed: () => {},
})

// eslint-disable-next-line react-refresh/only-export-components
export function useSidebarContext(): SidebarContextValue {
  return useContext(SidebarContext)
}

// Sidebar Root
export interface SidebarProps {
  /** Collapsible behavior */
  collapsible?: boolean
  /** Default collapsed state */
  defaultCollapsed?: boolean
  /** Sidebar content */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function Sidebar({
  collapsible = true,
  defaultCollapsed = false,
  children,
  className,
}: SidebarProps): JSX.Element {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)

  const toggleCollapsed = (): void => {
    if (collapsible) {
      setCollapsed((prev) => !prev)
    }
  }

  return (
    <SidebarContext.Provider value={{ collapsed, toggleCollapsed }}>
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 64 : 256 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className={cn(
          'flex h-full flex-col',
          'bg-surface/50 backdrop-blur-sm',
          'border-r border-border/10',
          className
        )}
      >
        <div className="flex-1 overflow-y-auto py-4">{children}</div>

        {collapsible && (
          <div className="border-t border-border/10 p-2">
            <button
              type="button"
              onClick={toggleCollapsed}
              className={cn(
                'flex w-full items-center justify-center rounded-lg p-2',
                'text-fg-muted hover:bg-overlay/5 hover:text-fg',
                'transition-colors'
              )}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <ChevronRight className="h-5 w-5" />
              ) : (
                <ChevronLeft className="h-5 w-5" />
              )}
            </button>
          </div>
        )}
      </motion.aside>
    </SidebarContext.Provider>
  )
}

// Sidebar Section
export interface SidebarSectionProps {
  /** Section title (hidden when collapsed) */
  title?: string
  /** Section items */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function SidebarSection({ title, children, className }: SidebarSectionProps): JSX.Element {
  const { collapsed } = useSidebarContext()

  return (
    <div className={cn('mb-4', className)}>
      <AnimatePresence>
        {title && !collapsed && (
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-fg-subtle"
          >
            {title}
          </motion.h3>
        )}
      </AnimatePresence>
      <nav aria-label="Sidebar navigation" className="space-y-1 px-2">{children}</nav>
    </div>
  )
}

// Sidebar Item
export interface SidebarItemProps {
  /** Link href */
  href: string
  /** Item icon */
  icon?: ElementType
  /** Active state */
  active?: boolean
  /** Badge content */
  badge?: ReactNode
  /** Item label */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function SidebarItem({
  href,
  icon: Icon,
  active = false,
  badge,
  children,
  className,
}: SidebarItemProps): JSX.Element {
  const { collapsed } = useSidebarContext()

  return (
    <Link
      to={href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2',
        'text-sm font-medium transition-colors',
        active
          ? 'bg-accent/10 text-accent-strong'
          : 'text-fg-muted hover:bg-overlay/5 hover:text-fg',
        collapsed && 'justify-center px-2',
        className
      )}
      title={collapsed ? String(children) : undefined}
    >
      {Icon && <Icon className="h-5 w-5 flex-shrink-0" />}
      <AnimatePresence>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            className="flex-1 truncate"
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
      {badge && !collapsed && <span className="flex-shrink-0">{badge}</span>}
    </Link>
  )
}

// Sidebar Divider
export function SidebarDivider(): JSX.Element {
  return <div className="mx-2 my-2 h-px bg-border/10" />
}
