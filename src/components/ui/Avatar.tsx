/**
 * Avatar - User avatar component with status indicators
 * Per Constitution Principle I: Design System Fidelity
 *
 * @example
 * <Avatar src="/avatar.jpg" alt="John Doe" />
 * <Avatar name="John Doe" status="online" />
 * <Avatar.Group>
 *   <Avatar src="/a1.jpg" />
 *   <Avatar src="/a2.jpg" />
 *   <Avatar src="/a3.jpg" />
 * </Avatar.Group>
 */

import { cn } from '@/lib/utils'

import type { ComponentSize } from '@/types'
import type { JSX, ReactNode, ImgHTMLAttributes } from 'react'

/** Avatar status indicators */
export type AvatarStatus = 'online' | 'offline' | 'away' | 'busy'

export interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'size'> {
  /** Image source URL */
  src?: string
  /** Alt text for image */
  alt?: string
  /** Fallback name for initials */
  name?: string
  /** Size variant */
  size?: ComponentSize
  /** Status indicator */
  status?: AvatarStatus
  /** Additional CSS classes */
  className?: string
}

const sizeStyles: Record<ComponentSize, string> = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
  '2xl': 'h-20 w-20 text-xl',
}

const statusSizes: Record<ComponentSize, string> = {
  xs: 'h-1.5 w-1.5 ring-1',
  sm: 'h-2 w-2 ring-1',
  md: 'h-2.5 w-2.5 ring-2',
  lg: 'h-3 w-3 ring-2',
  xl: 'h-4 w-4 ring-2',
  '2xl': 'h-5 w-5 ring-2',
}

const statusColors: Record<AvatarStatus, string> = {
  online: 'bg-success',
  offline: 'bg-border/30',
  away: 'bg-warning',
  busy: 'bg-error',
}

/**
 * Get initials from a name string
 */
function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

/**
 * Avatar component with image, initials fallback, and status indicators.
 */
export function Avatar({
  src,
  alt,
  name,
  size = 'md',
  status,
  className,
  ...props
}: AvatarProps): JSX.Element {
  const showImage = !!src
  const initials = name ? getInitials(name) : '?'

  return (
    <div className={cn('relative inline-block', className)}>
      <div
        className={cn(
          'flex items-center justify-center rounded-full font-semibold',
          'border border-border/10 bg-accent/15 text-accent-strong',
          sizeStyles[size]
        )}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt ?? name ?? 'Avatar'}
            className="h-full w-full rounded-full object-cover"
            {...props}
          />
        ) : (
          <span>{initials}</span>
        )}
      </div>
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full ring-surface',
            statusColors[status],
            statusSizes[size]
          )}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  )
}

// Avatar Group Component
export interface AvatarGroupProps {
  /** Avatar children */
  children: ReactNode
  /** Maximum avatars to show */
  max?: number
  /** Size variant for all avatars */
  size?: ComponentSize
  /** Additional CSS classes */
  className?: string
}

const groupOffsets: Record<ComponentSize, string> = {
  xs: '-space-x-1.5',
  sm: '-space-x-2',
  md: '-space-x-2.5',
  lg: '-space-x-3',
  xl: '-space-x-4',
  '2xl': '-space-x-5',
}

/**
 * Avatar group for displaying multiple avatars with overlap.
 */
export function AvatarGroup({
  children,
  max = 5,
  size = 'md',
  className,
}: AvatarGroupProps): JSX.Element {
  const avatars = Array.isArray(children) ? children : [children]
  const visibleAvatars = avatars.slice(0, max)
  const remaining = avatars.length - max

  return (
    <div className={cn('flex items-center', groupOffsets[size], className)}>
      {visibleAvatars}
      {remaining > 0 && (
        <div
          className={cn(
            'flex items-center justify-center rounded-full font-semibold',
            'border border-border/20 bg-overlay/10 text-fg',
            sizeStyles[size]
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  )
}

// Attach Group to Avatar
Avatar.Group = AvatarGroup
