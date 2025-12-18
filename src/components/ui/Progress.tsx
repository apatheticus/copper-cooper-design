/**
 * Progress - Progress indicator component
 * Per Constitution Principle I: Design System Fidelity
 *
 * @example
 * <Progress value={75} />
 * <Progress value={50} variant="circular" />
 * <Progress variant="indeterminate" />
 */

import { cn } from '@/lib/utils'

import type { ComponentSize } from '@/types'
import type { JSX } from 'react'

/** Progress visual variants */
export type ProgressVariant = 'linear' | 'circular' | 'indeterminate'

export interface ProgressProps {
  /** Progress value (0-100) */
  value?: number
  /** Visual variant */
  variant?: ProgressVariant
  /** Size variant */
  size?: ComponentSize
  /** Show value label */
  showLabel?: boolean
  /** Additional CSS classes */
  className?: string
  /** Accessible label */
  'aria-label'?: string
}

const linearSizes: Record<ComponentSize, string> = {
  xs: 'h-1',
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
  xl: 'h-4',
  '2xl': 'h-5',
}

const circularSizes: Record<ComponentSize, { size: number; strokeWidth: number }> = {
  xs: { size: 24, strokeWidth: 2 },
  sm: { size: 32, strokeWidth: 3 },
  md: { size: 48, strokeWidth: 4 },
  lg: { size: 64, strokeWidth: 5 },
  xl: { size: 80, strokeWidth: 6 },
  '2xl': { size: 96, strokeWidth: 7 },
}

/**
 * Progress indicator component with linear, circular, and indeterminate variants.
 */
export function Progress({
  value = 0,
  variant = 'linear',
  size = 'md',
  showLabel = false,
  className,
  'aria-label': ariaLabel,
}: ProgressProps): JSX.Element {
  const clampedValue = Math.min(100, Math.max(0, value))

  // Linear Progress
  if (variant === 'linear') {
    return (
      <div className={cn('w-full', className)}>
        <div
          role="progressbar"
          aria-valuenow={clampedValue}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={ariaLabel ?? `Progress: ${clampedValue}%`}
          className={cn('w-full overflow-hidden rounded-full bg-overlay/10', linearSizes[size])}
        >
          <div
            className="h-full rounded-full bg-brand-copper transition-all duration-300 ease-out"
            style={{ width: `${clampedValue}%` }}
          />
        </div>
        {showLabel && <div className="mt-1 text-right text-xs text-fg-muted">{clampedValue}%</div>}
      </div>
    )
  }

  // Circular Progress
  if (variant === 'circular') {
    const { size: svgSize, strokeWidth } = circularSizes[size]
    const radius = (svgSize - strokeWidth) / 2
    const circumference = radius * 2 * Math.PI
    const offset = circumference - (clampedValue / 100) * circumference

    return (
      <div
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel ?? `Progress: ${clampedValue}%`}
        className={cn('relative inline-flex', className)}
      >
        <svg width={svgSize} height={svgSize} className="-rotate-90">
          {/* Background circle */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-border/20"
          />
          {/* Progress circle */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="text-brand-copper transition-all duration-300 ease-out"
          />
        </svg>
        {showLabel && (
          <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-fg">
            {clampedValue}%
          </div>
        )}
      </div>
    )
  }

  // Indeterminate Progress
  return (
    <div
      role="progressbar"
      aria-label={ariaLabel ?? 'Loading...'}
      className={cn('w-full', className)}
    >
      <div className={cn('w-full overflow-hidden rounded-full bg-overlay/10', linearSizes[size])}>
        <div
          className={cn(
            'h-full rounded-full bg-brand-copper',
            'animate-[progress-indeterminate_1.5s_ease-in-out_infinite]'
          )}
          style={{
            width: '40%',
            animation: 'progress-indeterminate 1.5s ease-in-out infinite',
          }}
        />
      </div>
      <style>{`
        @keyframes progress-indeterminate {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(150%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  )
}
