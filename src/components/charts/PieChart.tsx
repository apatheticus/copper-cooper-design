/**
 * PieChart - Animated pie chart component
 * Per Constitution Principle II: Animation Standards
 * Per research.md R2: SVG + Framer Motion
 *
 * @example
 * <PieChart
 *   data={[{ label: 'A', value: 30 }, { label: 'B', value: 70 }]}
 *   size={200}
 * />
 */

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, useMemo } from 'react'

import { easings } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { ChartData } from '@/types'
import type { JSX } from 'react'

export interface PieChartProps {
  /** Chart data points */
  data: ChartData
  /** Chart size (width and height) */
  size?: number
  /** Show labels on segments */
  showLabels?: boolean
  /** Show percentage values */
  showPercentages?: boolean
  /** Additional CSS classes */
  className?: string
}

const CHART_COLORS = [
  'var(--chart-1, #694425)',
  'var(--chart-2, #263643)',
  'var(--chart-3, #8B5A2B)',
  'var(--chart-4, #314A5C)',
  'var(--chart-5, #C9A07D)',
  'var(--chart-6, #4A6B7C)',
  'var(--chart-7, #D9BB9B)',
  'var(--chart-8, #6B8A9A)',
]

/**
 * Calculate pie segment path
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

  return [
    'M',
    cx,
    cy,
    'L',
    start.x,
    start.y,
    'A',
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
    'Z',
  ].join(' ')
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
 * PieChart component with animated segment reveals.
 * Each segment animates in sequentially.
 */
export function PieChart({
  data,
  size = 200,
  showLabels = true,
  showPercentages = true,
  className,
}: PieChartProps): JSX.Element {
  const ref = useRef<SVGSVGElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const prefersReducedMotion = useReducedMotion()

  const cx = size / 2
  const cy = size / 2
  const radius = size * 0.4

  const segments = useMemo(() => {
    const total = data.reduce((sum, d) => sum + d.value, 0)
    let currentAngle = 0

    return data.map((point, index) => {
      const percentage = total > 0 ? (point.value / total) * 100 : 0
      const angle = (percentage / 100) * 360
      const startAngle = currentAngle
      const endAngle = currentAngle + angle
      currentAngle = endAngle

      // Calculate label position (middle of arc)
      const midAngle = startAngle + angle / 2
      const labelRadius = radius * 0.7
      const labelPos = polarToCartesian(cx, cy, labelRadius, midAngle)

      return {
        ...point,
        path: describeArc(cx, cy, radius, startAngle, endAngle),
        percentage,
        color: point.color ?? CHART_COLORS[index % CHART_COLORS.length],
        labelX: labelPos.x,
        labelY: labelPos.y,
        startAngle,
        endAngle,
      }
    })
  }, [data, cx, cy, radius])

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      className={cn('overflow-visible', className)}
      role="img"
      aria-label={`Pie chart with ${data.length} segments`}
    >
      <g>
        {segments.map((segment, index) => (
          <motion.path
            key={segment.label}
            d={segment.path}
            fill={segment.color}
            stroke="var(--background, #1D2429)"
            strokeWidth={2}
            initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            animate={
              isInView
                ? { scale: 1, opacity: 1 }
                : { scale: prefersReducedMotion ? 1 : 0, opacity: prefersReducedMotion ? 1 : 0 }
            }
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              ease: easings.glass,
            }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
        ))}

        {/* Labels */}
        {showLabels &&
          segments.map((segment, index) => (
            <motion.g
              key={`label-${segment.label}`}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <text
                x={segment.labelX}
                y={segment.labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize={11}
                fontWeight={500}
              >
                {showPercentages ? `${segment.percentage.toFixed(0)}%` : segment.label}
              </text>
            </motion.g>
          ))}
      </g>

      {/* Legend */}
      <g transform={`translate(${size + 16}, 20)`}>
        {segments.map((segment, index) => (
          <g key={`legend-${segment.label}`} transform={`translate(0, ${index * 24})`}>
            <rect width={12} height={12} fill={segment.color} rx={2} />
            <text x={20} y={10} fill="currentColor" fontSize={12}>
              {segment.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  )
}

export default PieChart
