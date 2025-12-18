/**
 * Navbar - Navigation bar with glass effect and scroll-linked visibility
 * Per Constitution Principle I: Design System Fidelity
 *
 * @example
 * <Navbar>
 *   <NavbarBrand href="/">Logo</NavbarBrand>
 *   <NavbarNav>
 *     <NavbarLink href="/about">About</NavbarLink>
 *     <NavbarLink href="/contact">Contact</NavbarLink>
 *   </NavbarNav>
 *   <NavbarActions>
 *     <Button>Sign In</Button>
 *   </NavbarActions>
 * </Navbar>
 */

import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

import { Container } from './Container'

import type { JSX, ReactNode } from 'react'

export interface NavbarProps {
  /** Hide on scroll down, show on scroll up */
  hideOnScroll?: boolean
  /** Transparent background when at top */
  transparentOnTop?: boolean
  /** Children (NavbarBrand, NavbarNav, NavbarActions) */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

/**
 * Navbar component with glass effect and optional scroll behavior.
 */
export function Navbar({
  hideOnScroll = true,
  transparentOnTop = true,
  children,
  className,
}: NavbarProps): JSX.Element {
  const [isHidden, setIsHidden] = useState(false)
  const [isAtTop, setIsAtTop] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0

    if (hideOnScroll) {
      if (latest > previous && latest > 150) {
        setIsHidden(true)
        setIsMobileMenuOpen(false)
      } else {
        setIsHidden(false)
      }
    }

    setIsAtTop(latest < 10)
  })

  // Close mobile menu on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: isHidden ? -100 : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={cn(
        'fixed left-0 right-0 top-0 z-40',
        'transition-all duration-300',
        transparentOnTop && isAtTop
          ? 'bg-transparent'
          : 'border-b border-border/10 bg-surface/80 shadow-glass backdrop-blur-md',
        className
      )}
    >
      <Container size="wide">
        <nav aria-label="Main navigation" className="flex h-16 items-center justify-between gap-4">
          {children}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-lg p-2 text-fg transition-colors hover:bg-overlay/10 lg:hidden"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMobileMenuOpen ? 'auto' : 0,
            opacity: isMobileMenuOpen ? 1 : 0,
          }}
          className={cn('overflow-hidden lg:hidden', 'border-t border-border/10')}
        >
          <div className="space-y-2 py-4">
            {/* Mobile menu items - rendered via MobileNavContext */}
          </div>
        </motion.div>
      </Container>
    </motion.header>
  )
}

// Navbar Brand
export interface NavbarBrandProps {
  /** Link href */
  href?: string
  /** Brand content */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function NavbarBrand({ href = '/', children, className }: NavbarBrandProps): JSX.Element {
  return (
    <Link
      to={href}
      className={cn(
        'flex items-center gap-2 font-display text-xl font-bold text-fg',
        'transition-colors hover:text-accent-strong',
        className
      )}
    >
      {children}
    </Link>
  )
}

// Navbar Nav
export interface NavbarNavProps {
  /** Navigation items */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function NavbarNav({ children, className }: NavbarNavProps): JSX.Element {
  return <div className={cn('hidden items-center gap-1 lg:flex', className)}>{children}</div>
}

// Navbar Link
export interface NavbarLinkProps {
  /** Link href */
  href: string
  /** Active state */
  active?: boolean
  /** Link content */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function NavbarLink({
  href,
  active = false,
  children,
  className,
}: NavbarLinkProps): JSX.Element {
  // Hash-only links are in-page anchors; use a real <a> so the browser scrolls.
  if (href.startsWith('#')) {
    return (
      <a
        href={href}
        className={cn(
          'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
          active
            ? 'bg-accent/10 text-accent-strong'
            : 'text-fg-muted hover:bg-overlay/5 hover:text-fg',
          className
        )}
      >
        {children}
      </a>
    )
  }

  return (
    <Link
      to={href}
      className={cn(
        'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
        active
          ? 'bg-accent/10 text-accent-strong'
          : 'text-fg-muted hover:bg-overlay/5 hover:text-fg',
        className
      )}
    >
      {children}
    </Link>
  )
}

// Navbar Actions
export interface NavbarActionsProps {
  /** Action elements */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
}

export function NavbarActions({ children, className }: NavbarActionsProps): JSX.Element {
  return <div className={cn('hidden items-center gap-2 lg:flex', className)}>{children}</div>
}
