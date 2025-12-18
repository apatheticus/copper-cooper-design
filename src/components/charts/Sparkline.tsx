/**
 * Sparkline - Inline mini chart component
 * Per Constitution Principle II: Animation Standards
 * Per research.md R2: SVG + Framer Motion
 *
 * @example
 * <Sparkline data={[10, 25, 15, 30, 20]} />
 *
 * @example
 * // With area fill
 * <Sparkline data={[10, 25, 15, 30, 20]} showArea color="var(--success-500)" />
 */

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, useMemo } from 'react'

import { easings } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX } from 'react'

export interface SparklineProps {
  /** Array of numeric values */
  data: number[]
  /** Chart width */
  width?: number
  /** Chart height */
  height?: number
  /** Line color */
  color?: string
  /** Show area fill below line */
  showArea?: boolean
  /** Line stroke width */
  strokeWidth?: number
  /** Show end point dot */
  showEndDot?: boolean
  /** Curve type */
  curve?: 'linear' | 'smooth'
  /** Additional CSS classes */
  className?: string
}

/**
 * Generate SVG path for sparkline
 */
function generatePath(points: { x: number; y: number }[], curve: 'linear' | 'smooth'): string {
  if (points.length === 0) return ''

  if (curve === 'linear') {
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  }

  // Catmull-Rom to Bezier for smooth curves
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
 * Sparkline component for inline data visualization.
 * Compact and suitable for use within text or cards.
 */
export function Sparkline({
  data,
  width = 100,
  height = 32,
  color = 'var(--chart-1, #694425)',
  showArea = false,
  strokeWidth = 1.5,
  showEndDot = true,
  curve = 'smooth',
  className,
}: SparklineProps): JSX.Element {
  const ref = useRef<SVGSVGElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.5 })
  const prefersReducedMotion = useReducedMotion()

  const padding = 4

  const { points, linePath, areaPath } = useMemo(() => {
    if (data.length === 0) {
      return { points: [], linePath: '', areaPath: '' }
    }

    const minValue = Math.min(...data)
    const maxValue = Math.max(...data)
    const range = maxValue - minValue || 1

    const chartWidth = width - padding * 2
    const chartHeight = height - padding * 2

    const pts = data.map((value, index) => ({
      x: padding + (index / Math.max(data.length - 1, 1)) * chartWidth,
      y: padding + chartHeight - ((value - minValue) / range) * chartHeight,
      value,
    }))

    const line = generatePath(pts, curve)
    const lastPoint = pts[pts.length - 1]
    const firstPoint = pts[0]
    const area =
      pts.length > 0 && lastPoint && firstPoint
        ? `${line} L ${lastPoint.x} ${height - padding} L ${firstPoint.x} ${height - padding} Z`
        : ''

    return { points: pts, linePath: line, areaPath: area }
  }, [data, width, height, padding, curve])

  const lastPoint = points[points.length - 1]

  return (
    <svg
      ref={ref}
      width={width}
      height={height}
      className={cn('inline-block align-middle', className)}
      role="img"
      aria-label={`Sparkline chart with ${data.length} data points`}
    >
      <defs>
        <linearGradient id={`sparkline-gradient-${width}-${height}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0.05} />
        </linearGradient>
      </defs>

      {/* Area fill */}
      {showArea && (
        <motion.path
          d={areaPath}
          fill={`url(#sparkline-gradient-${width}-${height})`}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
      )}

      {/* Line */}
      <motion.path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        animate={isInView ? { pathLength: 1 } : { pathLength: prefersReducedMotion ? 1 : 0 }}
        transition={{
          duration: 0.8,
          ease: easings.glass,
        }}
      />

      {/* End point dot */}
      {showEndDot && lastPoint && (
        <motion.circle
          cx={lastPoint.x}
          cy={lastPoint.y}
          r={3}
          fill={color}
          initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{
            delay: 0.6,
            duration: 0.2,
            ease: easings.glass,
          }}
        />
      )}
    </svg>
  )
}

export default Sparkline
