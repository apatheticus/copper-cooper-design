/**
 * StatCard - Statistics display card with trend indicator
 * Per Constitution Principle II: Animation Standards (Framer Motion)
 * Per Constitution Principle V: Component Reusability
 *
 * Combines a statistic value with optional trend indicator and sparkline.
 * Supports animated counter for numeric values.
 *
 * @example
 * <StatCard
 *   title="Revenue"
 *   value="$12,450"
 *   trend={{ value: 12.5, direction: 'up' }}
 *   sparklineData={[100, 120, 115, 140, 160]}
 * />
 * <StatCard title="Users" value={1234} animateValue />
 */

import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Sparkline } from '@/components/charts/Sparkline'
import { easings } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX, ReactNode } from 'react'

export interface StatCardTrend {
  /** Trend percentage or absolute value */
  value: number
  /** Trend direction */
  direction: 'up' | 'down' | 'neutral'
  /** Label for trend (e.g., "vs last month") */
  label?: string
}

export interface StatCardProps {
  /** Stat title/label */
  title: string
  /** Main value to display */
  value: string | number
  /** Trend indicator */
  trend?: StatCardTrend
  /** Sparkline data points */
  sparklineData?: number[]
  /** Icon to display */
  icon?: ReactNode
  /** Format trend value (default: adds % suffix) */
  formatTrend?: (value: number) => string
  /** Card variant */
  variant?: 'default' | 'elevated'
  /** Additional CSS classes */
  className?: string
  /** Animate the value with a counting effect */
  animateValue?: boolean
  /** Duration for value animation in seconds */
  animationDuration?: number
  /** Prefix for value (e.g., "$") */
  valuePrefix?: string
  /** Suffix for value (e.g., "%") */
  valueSuffix?: string
}

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
} as const

const trendIconColors = {
  up: 'text-success-600',
  down: 'text-error-600',
  neutral: 'text-fg-subtle',
} as const

/**
 * AnimatedCounter - Framer Motion animated counting number
 */
function AnimatedCounter({
  value,
  duration = 1.5,
  prefix = '',
  suffix = '',
  reducedMotion = false,
}: {
  value: number
  duration?: number
  prefix?: string
  suffix?: string
  reducedMotion?: boolean
}): JSX.Element {
  const spring = useSpring(0, { duration: duration * 1000 })
  const display = useTransform(spring, (current) => Math.round(current).toLocaleString())
  const [displayValue, setDisplayValue] = useState('0')

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(value.toLocaleString())
      return
    }
    spring.set(value)
    const unsubscribe = display.on('change', (latest) => {
      setDisplayValue(latest)
    })
    return () => unsubscribe()
  }, [value, spring, display, reducedMotion])

  return (
    <span>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  )
}

/**
 * StatCard component for displaying statistics with trends.
 * Integrates with Sparkline for inline visualization.
 * Supports animated counter for numeric values.
 */
export function StatCard({
  title,
  value,
  trend,
  sparklineData,
  icon,
  formatTrend = (v) => `${Math.abs(v).toFixed(1)}%`,
  variant = 'default',
  className,
  animateValue = false,
  animationDuration = 1.5,
  valuePrefix = '',
  valueSuffix = '',
}: StatCardProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion()

  const TrendIcon = trend ? trendIcons[trend.direction] : null

  const sparklineColor = trend
    ? trend.direction === 'up'
      ? 'var(--success-500, #10B981)'
      : trend.direction === 'down'
        ? 'var(--error-500, #EF4444)'
        : 'var(--slate-400, #9CA3AF)'
    : 'var(--chart-1, #694425)'

  return (
    <motion.div
      className={cn(
        'rounded-xl p-5',
        variant === 'default' && 'border border-border/10 bg-overlay/5',
        variant === 'elevated' && 'bg-overlay/8 shadow-glass-elevated',
        className
      )}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: easings.glass }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          {/* Title */}
          <p className="mb-1 text-sm font-medium text-fg-muted">{title}</p>

          {/* Value */}
          <p className="truncate text-2xl font-bold text-fg">
            {animateValue && typeof value === 'number' ? (
              <AnimatedCounter
                value={value}
                duration={animationDuration}
                prefix={valuePrefix}
                suffix={valueSuffix}
                reducedMotion={prefersReducedMotion ?? false}
              />
            ) : (
              <>
                {valuePrefix}
                {value}
                {valueSuffix}
              </>
            )}
          </p>
        </div>

        {/* Icon */}
        {icon && (
          <div className="flex-shrink-0 rounded-lg bg-brand-copper/10 p-2 text-brand-copper">
            {icon}
          </div>
        )}
      </div>

      {/* Footer with trend and sparkline */}
      {(trend ?? sparklineData) && (
        <div className="mt-4 flex items-center justify-between gap-4">
          {/* Trend indicator */}
          {trend && (
            <div className="flex items-center gap-1">
              {TrendIcon && <TrendIcon size={16} className={trendIconColors[trend.direction]} />}
              <span className="text-sm font-medium text-fg">{formatTrend(trend.value)}</span>
              {trend.label && <span className="ml-1 text-xs text-fg-subtle">{trend.label}</span>}
            </div>
          )}

          {/* Sparkline */}
          {sparklineData && sparklineData.length > 0 && (
            <div className="flex-shrink-0">
              <Sparkline
                data={sparklineData}
                width={80}
                height={24}
                color={sparklineColor}
                showArea
                showEndDot={false}
              />
            </div>
          )}
        </div>
      )}
    </motion.div>
  )
}

export default StatCard
