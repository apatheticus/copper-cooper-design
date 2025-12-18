/**
 * LineChart - Animated line chart component
 * Per Constitution Principle II: Animation Standards
 * Per research.md R2: SVG + Framer Motion with pathLength animation
 *
 * @example
 * <LineChart
 *   data={[{ label: 'Jan', value: 100 }, { label: 'Feb', value: 150 }]}
 *   height={300}
 *   showArea
 * />
 */

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, useMemo } from 'react'

import { easings } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { ChartData } from '@/types'
import type { JSX } from 'react'

export interface LineChartProps {
  /** Chart data points */
  data: ChartData
  /** Chart width */
  width?: number | string
  /** Chart height */
  height?: number
  /** Show area fill below line */
  showArea?: boolean
  /** Show data point dots */
  showDots?: boolean
  /** Show value labels */
  showValues?: boolean
  /** Line color */
  lineColor?: string
  /** Area fill color (defaults to lineColor with opacity) */
  areaColor?: string
  /** Line stroke width */
  strokeWidth?: number
  /** Curve type */
  curve?: 'linear' | 'smooth'
  /** Additional CSS classes */
  className?: string
}

/**
 * Generate SVG path for line chart
 */
function generateLinePath(points: { x: number; y: number }[], curve: 'linear' | 'smooth'): string {
  if (points.length === 0) return ''

  if (curve === 'linear') {
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  }

  // Catmull-Rom to Bezier conversion for smooth curves
  let path = `M ${points[0]?.x ?? 0} ${points[0]?.y ?? 0}`

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[Math.min(points.length - 1, i + 2)]

    if (!p0 || !p1 || !p2 || !p3) continue

    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6

    path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`
  }

  return path
}

/**
 * LineChart component with animated line drawing effect.
 * Uses pathLength animation for smooth reveal.
 */
export function LineChart({
  data,
  width = '100%',
  height = 300,
  showArea = false,
  showDots = true,
  showValues = false,
  lineColor = 'var(--chart-1, #694425)',
  areaColor,
  strokeWidth = 2,
  curve = 'smooth',
  className,
}: LineChartProps): JSX.Element {
  const ref = useRef<SVGSVGElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const prefersReducedMotion = useReducedMotion()

  const padding = { top: 20, right: 20, bottom: 40, left: 50 }
  const chartHeight = height - padding.top - padding.bottom
  const chartWidth = typeof width === 'number' ? width - padding.left - padding.right : 300

  const { points, linePath, areaPath } = useMemo(() => {
    const max = Math.max(...data.map((d) => d.value), 1)
    const pts = data.map((point, index) => ({
      x: (index / Math.max(data.length - 1, 1)) * chartWidth,
      y: chartHeight - (point.value / max) * chartHeight,
      value: point.value,
      label: point.label,
    }))

    const line = generateLinePath(pts, curve)
    const area =
      pts.length > 0
        ? `${line} L ${pts[pts.length - 1]?.x ?? 0} ${chartHeight} L ${pts[0]?.x ?? 0} ${chartHeight} Z`
        : ''

    return { points: pts, linePath: line, areaPath: area }
  }, [data, chartWidth, chartHeight, curve])

  return (
    <svg
      ref={ref}
      width={width}
      height={height}
      className={cn('overflow-visible', className)}
      role="img"
      aria-label={`Line chart with ${data.length} data points`}
    >
      <defs>
        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={areaColor ?? lineColor} stopOpacity={0.3} />
          <stop offset="100%" stopColor={areaColor ?? lineColor} stopOpacity={0.05} />
        </linearGradient>
      </defs>

      <g transform={`translate(${padding.left}, ${padding.top})`}>
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((percent) => (
          <line
            key={percent}
            x1={0}
            y1={(percent / 100) * chartHeight}
            x2={chartWidth}
            y2={(percent / 100) * chartHeight}
            stroke="currentColor"
            strokeOpacity={0.1}
            strokeDasharray="4 4"
          />
        ))}

        {/* Area fill */}
        {showArea && (
          <motion.path
            d={areaPath}
            fill="url(#areaGradient)"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          />
        )}

        {/* Line */}
        <motion.path
          d={linePath}
          fill="none"
          stroke={lineColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: prefersReducedMotion ? 1 : 0 }}
          transition={{
            duration: 1.5,
            ease: easings.glass,
          }}
        />

        {/* Data points */}
        {showDots &&
          points.map((point, index) => (
            <motion.circle
              key={point.label}
              cx={point.x}
              cy={point.y}
              r={4}
              fill={lineColor}
              stroke="var(--background, #1D2429)"
              strokeWidth={2}
              initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{
                delay: (index / points.length) * 1.5 + 0.2,
                duration: 0.3,
                ease: easings.glass,
              }}
            />
          ))}

        {/* Value labels */}
        {showValues &&
          points.map((point, index) => (
            <motion.text
              key={`value-${point.label}`}
              x={point.x}
              y={point.y - 12}
              textAnchor="middle"
              fill="currentColor"
              fontSize={11}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: (index / points.length) * 1.5 + 0.5 }}
            >
              {point.value}
            </motion.text>
          ))}

        {/* X-axis labels */}
        {points.map((point) => (
          <text
            key={`label-${point.label}`}
            x={point.x}
            y={chartHeight + 20}
            textAnchor="middle"
            fill="currentColor"
            fillOpacity={0.7}
            fontSize={11}
          >
            {point.label}
          </text>
        ))}
      </g>
    </svg>
  )
}

export default LineChart
