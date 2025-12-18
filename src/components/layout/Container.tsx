/**
 * Container - Responsive max-width layout wrapper
 * Per Constitution Principle V: Component Reusability
 *
 * @example
 * <Container>
 *   <h1>Page content</h1>
 * </Container>
 *
 * <Container size="narrow" padding="lg">
 *   <article>Article content</article>
 * </Container>
 */

import { cn } from '@/lib/utils'

import type { ReactNode, JSX } from 'react'

/** Container size variants */
export type ContainerSize = 'narrow' | 'default' | 'wide' | 'full'

/** Container padding variants */
export type ContainerPadding = 'none' | 'sm' | 'md' | 'lg'

export interface ContainerProps {
  /** Child content */
  children: ReactNode
  /** Maximum width variant */
  size?: ContainerSize
  /** Horizontal padding */
  padding?: ContainerPadding
  /** Center content horizontally */
  centered?: boolean
  /** Additional CSS classes */
  className?: string
  /** HTML element to render as */
  as?: 'div' | 'section' | 'article' | 'main'
}

const sizeStyles: Record<ContainerSize, string> = {
  narrow: 'max-w-2xl',
  default: 'max-w-5xl',
  wide: 'max-w-7xl',
  full: 'max-w-full',
}

const paddingStyles: Record<ContainerPadding, string> = {
  none: 'px-0',
  sm: 'px-4',
  md: 'px-6 md:px-8',
  lg: 'px-6 md:px-12 lg:px-16',
}

/**
 * Responsive container component for consistent page layouts.
 * Provides max-width constraints and responsive padding.
 */
export function Container({
  children,
  size = 'default',
  padding = 'md',
  centered = true,
  className,
  as: Component = 'div',
}: ContainerProps): JSX.Element {
  return (
    <Component
      className={cn(
        'w-full',
        sizeStyles[size],
        paddingStyles[padding],
        centered && 'mx-auto',
        className
      )}
    >
      {children}
    </Component>
  )
}
