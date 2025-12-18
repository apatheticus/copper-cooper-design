/**
 * GaugeChart - Animated gauge/meter component
 * Per Constitution Principle II: Animation Standards
 * Per research.md R2: SVG + Framer Motion
 *
 * @example
 * <GaugeChart value={75} max={100} label="Progress" />
 */

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

import { easings } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX, ReactNode } from 'react'

export interface GaugeChartProps {
  /** Current value */
  value: number
  /** Maximum value */
  max?: number
  /** Minimum value */
  min?: number
  /** Chart size */
  size?: number
  /** Gauge arc angle (180 = half circle, 270 = three quarters) */
  arcAngle?: number
  /** Show value in center */
  showValue?: boolean
  /** Label text below value */
  label?: string
  /** Value format function */
  formatValue?: (value: number) => string
  /** Color based on value thresholds */
  color?: string
  /** Track/background color */
  trackColor?: string
  /** Center content override */
  children?: ReactNode
  /** Additional CSS classes */
  className?: string
}

/**
 * Calculate arc path for gauge
 */
function describeArc(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, radius, endAngle)
  const end = polarToCartesian(cx, cy, radius, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1

  return ['M', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y].join(' ')
}

function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleInDegrees: number
): { x: number; y: number } {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  }
}

/**
 * GaugeChart component with animated fill.
 * Perfect for displaying progress or metrics.
 */
export function GaugeChart({
  value,
  max = 100,
  min = 0,
  size = 200,
  arcAngle = 240,
  showValue = true,
  label,
  formatValue = (v) => `${Math.round(v)}`,
  color = 'var(--chart-1, #694425)',
  trackColor = 'currentColor',
  children,
  className,
}: GaugeChartProps): JSX.Element {
  const ref = useRef<SVGSVGElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const prefersReducedMotion = useReducedMotion()

  const cx = size / 2
  const cy = size / 2
  const radius = size * 0.38
  const strokeWidth = size * 0.08

  // Calculate angles
  const startAngle = -arcAngle / 2
  const endAngle = arcAngle / 2
  const totalAngle = arcAngle

  // Calculate value angle
  const normalizedValue = Math.max(min, Math.min(max, value))
  const percentage = (normalizedValue - min) / (max - min)
  const valueAngle = startAngle + percentage * totalAngle

  // Calculate path lengths for animation
  const trackPath = describeArc(cx, cy, radius, startAngle, endAngle)

  // Approximate path length for stroke-dasharray animation
  const circumference = 2 * Math.PI * radius * (totalAngle / 360)
  const valueLength = circumference * percentage

  return (
    <div className={cn('relative inline-block', className)}>
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="meter"
        aria-label={`Gauge showing ${formatValue(value)} of ${max}`}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
      >
        <g transform={`translate(0, ${size * 0.1})`}>
          {/* Track (background arc) */}
          <path
            d={trackPath}
            fill="none"
            stroke={trackColor}
            strokeOpacity={0.15}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Value arc */}
          <motion.path
            d={trackPath}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={
              prefersReducedMotion
                ? { strokeDashoffset: circumference - valueLength }
                : { strokeDashoffset: circumference }
            }
            animate={
              isInView
                ? { strokeDashoffset: circumference - valueLength }
                : prefersReducedMotion
                  ? { strokeDashoffset: circumference - valueLength }
                  : { strokeDashoffset: circumference }
            }
            transition={{
              duration: 1,
              ease: easings.glass,
            }}
          />

          {/* Value indicator dot */}
          <motion.circle
            r={strokeWidth / 2 + 2}
            fill={color}
            initial={
              prefersReducedMotion
                ? {
                    cx: polarToCartesian(cx, cy, radius, valueAngle).x,
                    cy: polarToCartesian(cx, cy, radius, valueAngle).y,
                    opacity: 1,
                  }
                : {
                    cx: polarToCartesian(cx, cy, radius, startAngle).x,
                    cy: polarToCartesian(cx, cy, radius, startAngle).y,
                    opacity: 0,
                  }
            }
            animate={
              isInView
                ? {
                    cx: polarToCartesian(cx, cy, radius, valueAngle).x,
                    cy: polarToCartesian(cx, cy, radius, valueAngle).y,
                    opacity: 1,
                  }
                : prefersReducedMotion
                  ? {
                      cx: polarToCartesian(cx, cy, radius, valueAngle).x,
                      cy: polarToCartesian(cx, cy, radius, valueAngle).y,
                      opacity: 1,
                    }
                  : undefined
            }
            transition={{
              duration: 1,
              ease: easings.glass,
            }}
          />
        </g>

        {/* Center content inside SVG */}
        <foreignObject
          x={cx - radius * 0.6}
          y={cy - radius * 0.2}
          width={radius * 1.2}
          height={radius * 0.8}
        >
          <div className="flex h-full w-full items-center justify-center">
            {children ?? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="text-center"
              >
                {showValue && (
                  <span className="block text-2xl font-bold" style={{ color }}>
                    {formatValue(value)}
                  </span>
                )}
                {label && <span className="block text-sm text-current opacity-70">{label}</span>}
              </motion.div>
            )}
          </div>
        </foreignObject>
      </svg>
    </div>
  )
}

export default GaugeChart
