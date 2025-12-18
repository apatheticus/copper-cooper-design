/**
 * DonutChart - Animated donut chart with center content slot
 * Per Constitution Principle II: Animation Standards
 * Per research.md R2: SVG + Framer Motion
 *
 * @example
 * <DonutChart
 *   data={[{ label: 'A', value: 30 }, { label: 'B', value: 70 }]}
 *   size={200}
 * >
 *   <span className="text-2xl font-bold">75%</span>
 * </DonutChart>
 */

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, useMemo } from 'react'

import { easings } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { ChartData } from '@/types'
import type { JSX, ReactNode } from 'react'

export interface DonutChartProps {
  /** Chart data points */
  data: ChartData
  /** Chart size (width and height) */
  size?: number
  /** Ring thickness (percentage of radius) */
  thickness?: number
  /** Content to display in center */
  children?: ReactNode
  /** Show percentage labels on hover */
  showLabels?: boolean
  /** Show legend below chart */
  showLegend?: boolean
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
 * Calculate arc path for donut segment
 */
function describeArc(
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  startAngle: number,
  endAngle: number
): string {
  const outerStart = polarToCartesian(cx, cy, outerRadius, endAngle)
  const outerEnd = polarToCartesian(cx, cy, outerRadius, startAngle)
  const innerStart = polarToCartesian(cx, cy, innerRadius, endAngle)
  const innerEnd = polarToCartesian(cx, cy, innerRadius, startAngle)

  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1

  return [
    'M',
    outerStart.x,
    outerStart.y,
    'A',
    outerRadius,
    outerRadius,
    0,
    largeArcFlag,
    0,
    outerEnd.x,
    outerEnd.y,
    'L',
    innerEnd.x,
    innerEnd.y,
    'A',
    innerRadius,
    innerRadius,
    0,
    largeArcFlag,
    1,
    innerStart.x,
    innerStart.y,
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
 * DonutChart component with center content slot.
 * Perfect for displaying summary statistics in the center.
 */
export function DonutChart({
  data,
  size = 200,
  thickness = 0.3,
  children,
  showLabels = false,
  showLegend = false,
  className,
}: DonutChartProps): JSX.Element {
  const ref = useRef<SVGSVGElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const prefersReducedMotion = useReducedMotion()

  const cx = size / 2
  const cy = size / 2
  const outerRadius = size * 0.45
  const innerRadius = outerRadius * (1 - thickness)

  const segments = useMemo(() => {
    const total = data.reduce((sum, d) => sum + d.value, 0)
    let currentAngle = 0

    return data.map((point, index) => {
      const percentage = total > 0 ? (point.value / total) * 100 : 0
      const angle = (percentage / 100) * 360
      const startAngle = currentAngle
      const endAngle = currentAngle + angle
      currentAngle = endAngle

      return {
        ...point,
        path: describeArc(cx, cy, outerRadius, innerRadius, startAngle, endAngle),
        percentage,
        color: point.color ?? CHART_COLORS[index % CHART_COLORS.length],
        startAngle,
        endAngle,
      }
    })
  }, [data, cx, cy, outerRadius, innerRadius])

  return (
    <div className={cn('inline-flex flex-col items-center', className)}>
      {/* Chart container with relative positioning for center content */}
      <div className="relative">
        <svg
          ref={ref}
          width={size}
          height={size}
          className="overflow-visible"
          role="img"
          aria-label={`Donut chart with ${data.length} segments`}
        >
          <g>
            {segments.map((segment, index) => (
              <motion.path
                key={segment.label}
                d={segment.path}
                fill={segment.color}
                stroke="var(--background, #1D2429)"
                strokeWidth={2}
                initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                animate={
                  isInView
                    ? { scale: 1, opacity: 1 }
                    : { scale: prefersReducedMotion ? 1 : 0.8, opacity: prefersReducedMotion ? 1 : 0 }
                }
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: easings.glass,
                }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
              />
            ))}

            {/* Segment labels */}
            {showLabels &&
              segments.map((segment, index) => {
                const midAngle = segment.startAngle + (segment.endAngle - segment.startAngle) / 2
                const labelRadius = (outerRadius + innerRadius) / 2
                const pos = polarToCartesian(cx, cy, labelRadius, midAngle)

                return (
                  <motion.text
                    key={`label-${segment.label}`}
                    x={pos.x}
                    y={pos.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    fontSize={10}
                    fontWeight={500}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {segment.percentage.toFixed(0)}%
                  </motion.text>
                )
              })}
          </g>
        </svg>

        {/* Center content slot */}
        {children && (
          <div
            className="absolute flex items-center justify-center"
            style={{
              width: innerRadius * 2 * 0.8,
              height: innerRadius * 2 * 0.8,
              left: cx - innerRadius * 0.8,
              top: cy - innerRadius * 0.8,
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.5, duration: 0.3 }}
              className="text-center"
            >
              {children}
            </motion.div>
          </div>
        )}
      </div>

      {/* Legend */}
      {showLegend && (
        <motion.div
          className="mt-4 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ delay: 0.6, duration: 0.3 }}
        >
          {segments.map((segment, index) => (
            <motion.div
              key={segment.label}
              className="flex items-center gap-2 text-sm"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.6 + index * 0.05 }}
            >
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: segment.color }} />
              <span className="text-fg-muted">{segment.label}</span>
              <span className="text-fg-subtle">{segment.percentage.toFixed(0)}%</span>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )
}

export default DonutChart
