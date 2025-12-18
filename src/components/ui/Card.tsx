/**
 * Card - Content container component with variants
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle V: Component Reusability
 *
 * @example
 * <Card>
 *   <CardHeader title="Card Title" subtitle="Subtitle" />
 *   <CardBody>Content here</CardBody>
 *   <CardFooter>
 *     <Button>Action</Button>
 *   </CardFooter>
 * </Card>
 *
 * <Card variant="elevated">Elevated card</Card>
 * <Card variant="interactive" onClick={handleClick}>Clickable card</Card>
 */

import { cn } from '@/lib/utils'

import type {
  CardProps,
  CardHeaderProps,
  CardBodyProps,
  CardFooterProps,
  CardVariant,
  ComponentSize,
} from '@/types'
import type { JSX } from 'react'

const paddingStyles: Record<ComponentSize, string> = {
  xs: 'p-2',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
  xl: 'p-8',
  '2xl': 'p-10',
}

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-overlay/5 backdrop-blur-sm border border-border/10 shadow-glass',
  elevated: 'bg-overlay/8 backdrop-blur-md border border-border/15 shadow-glass-elevated',
  interactive:
    'bg-overlay/5 backdrop-blur-sm border border-border/10 shadow-glass ' +
    'cursor-pointer hover:bg-overlay/8 hover:border-border/20 hover:shadow-glass-elevated ' +
    'transition-all duration-200 active:scale-[0.99]',
}

export interface CardInteractiveProps extends CardProps {
  /** Click handler for interactive variant */
  onClick?: () => void
}

/**
 * Card container component implementing the Liquid Glass aesthetic.
 * Use with CardHeader, CardBody, and CardFooter for structured content.
 */
export function Card({
  children,
  variant = 'default',
  padding = 'md',
  className,
  onClick,
}: CardInteractiveProps): JSX.Element {
  const Component = variant === 'interactive' ? 'button' : 'div'

  return (
    <Component
      onClick={variant === 'interactive' ? onClick : undefined}
      className={cn(
        'w-full rounded-xl text-left',
        variantStyles[variant],
        paddingStyles[padding],
        className
      )}
    >
      {children}
    </Component>
  )
}

/**
 * Card header section with optional title, subtitle, and action.
 */
export function CardHeader({
  children,
  title,
  subtitle,
  action,
  className,
}: CardHeaderProps): JSX.Element {
  return (
    <div className={cn('mb-4 flex items-start justify-between gap-4', className)}>
      <div className="min-w-0 flex-1">
        {title && <h3 className="truncate text-lg font-semibold text-fg">{title}</h3>}
        {subtitle && <p className="mt-0.5 text-sm text-fg-muted">{subtitle}</p>}
        {children}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  )
}

/**
 * Card body section for main content.
 */
export function CardBody({ children, className }: CardBodyProps): JSX.Element {
  return <div className={cn('text-fg/80', className)}>{children}</div>
}

/**
 * Card footer section for actions.
 */
export function CardFooter({ children, align = 'right', className }: CardFooterProps): JSX.Element {
  const alignStyles = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    between: 'justify-between',
  }

  return (
    <div
      className={cn(
        'mt-4 flex items-center gap-3 border-t border-border/10 pt-4',
        alignStyles[align],
        className
      )}
    >
      {children}
    </div>
  )
}
