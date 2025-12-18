/**
 * AreaChart - Animated area chart component with gradient fills
 * Per Constitution Principle II: Animation Standards
 * Per Feature 010: Chart and Animation Components
 *
 * @example
 * <AreaChart
 *   data={[{ month: 'Jan', revenue: 100 }, { month: 'Feb', revenue: 150 }]}
 *   xKey="month"
 *   yKey="revenue"
 *   aria-label="Monthly revenue trends"
 * />
 */

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, useMemo, useState, useId, useCallback } from 'react'

import { easings, durations } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { AreaChartProps, CurveType } from '@/types'
import type { JSX } from 'react'

/** Chart color tokens for multi-series */
const CHART_COLORS = [
  'var(--chart-1, #694425)',
  'var(--chart-2, #2563eb)',
  'var(--chart-3, #16a34a)',
  'var(--chart-4, #dc2626)',
  'var(--chart-5, #9333ea)',
]

/** Maximum series for stacked charts */
const MAX_SERIES = 5

/** Maximum data points per series */
const MAX_DATA_POINTS = 500

/**
 * Generate SVG path for area chart based on curve type
 */
function generateCurvePath(
  points: { x: number; y: number; value: number | null }[],
  curve: CurveType
): string {
  // Filter out null values and get valid segments
  const validPoints = points.filter((p) => p.value !== null)
  if (validPoints.length === 0) return ''

  if (curve === 'linear') {
    return validPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  }

  if (curve === 'step') {
    let path = `M ${validPoints[0]?.x ?? 0} ${validPoints[0]?.y ?? 0}`
    for (let i = 1; i < validPoints.length; i++) {
      const prev = validPoints[i - 1]
      const curr = validPoints[i]
      if (prev && curr) {
        // Step-after: horizontal then vertical
        path += ` L ${curr.x} ${prev.y} L ${curr.x} ${curr.y}`
      }
    }
    return path
  }

  // Monotone (default): Catmull-Rom to Bezier conversion
  let path = `M ${validPoints[0]?.x ?? 0} ${validPoints[0]?.y ?? 0}`

  for (let i = 0; i < validPoints.length - 1; i++) {
    const p0 = validPoints[Math.max(0, i - 1)]
    const p1 = validPoints[i]
    const p2 = validPoints[i + 1]
    const p3 = validPoints[Math.min(validPoints.length - 1, i + 2)]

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
 * Generate path segments with gaps for null values
 */
function generatePathWithGaps(
  points: { x: number; y: number; value: number | null }[],
  curve: CurveType
): string[] {
  const segments: { x: number; y: number; value: number | null }[][] = []
  let currentSegment: { x: number; y: number; value: number | null }[] = []

  for (const point of points) {
    if (point.value === null) {
      if (currentSegment.length > 0) {
        segments.push(currentSegment)
        currentSegment = []
      }
    } else {
      currentSegment.push(point)
    }
  }

  if (currentSegment.length > 0) {
    segments.push(currentSegment)
  }

  return segments.map((segment) => generateCurvePath(segment, curve))
}

/**
 * Create closed area path from line path
 */
function createAreaPath(
  linePath: string,
  points: { x: number; y: number; value: number | null }[],
  chartHeight: number
): string {
  const validPoints = points.filter((p) => p.value !== null)
  if (validPoints.length === 0 || !linePath) return ''

  const firstPoint = validPoints[0]
  const lastPoint = validPoints[validPoints.length - 1]

  if (!firstPoint || !lastPoint) return ''

  return `${linePath} L ${lastPoint.x} ${chartHeight} L ${firstPoint.x} ${chartHeight} Z`
}

/**
 * Skeleton loading component
 */
function AreaChartSkeleton({
  width,
  height,
  className,
}: {
  width: number | string
  height: number
  className?: string
}): JSX.Element {
  return (
    <svg
      width={width}
      height={height}
      className={cn('overflow-visible', className)}
      role="img"
      aria-label="Loading chart..."
    >
      <defs>
        <linearGradient id="skeletonGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="currentColor" stopOpacity={0.1}>
            <animate
              attributeName="offset"
              values="-1; 1"
              dur="1.5s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="50%" stopColor="currentColor" stopOpacity={0.2}>
            <animate
              attributeName="offset"
              values="-0.5; 1.5"
              dur="1.5s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="100%" stopColor="currentColor" stopOpacity={0.1}>
            <animate
              attributeName="offset"
              values="0; 2"
              dur="1.5s"
              repeatCount="indefinite"
            />
          </stop>
        </linearGradient>
      </defs>
      <rect
        x="50"
        y="20"
        width={typeof width === 'number' ? width - 70 : '80%'}
        height={height - 60}
        fill="url(#skeletonGradient)"
        rx="4"
      />
    </svg>
  )
}

/**
 * Empty state component
 */
function AreaChartEmpty({
  width,
  height,
  className,
}: {
  width: number | string
  height: number
  className?: string
}): JSX.Element {
  return (
    <svg
      width={width}
      height={height}
      className={cn('overflow-visible', className)}
      role="img"
      aria-label="No data available"
    >
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="currentColor"
        fillOpacity={0.5}
        fontSize={14}
      >
        No data available
      </text>
    </svg>
  )
}

/**
 * AreaChart component with gradient fills, stacking, and animations.
 * Respects prefers-reduced-motion accessibility preference.
 */
export function AreaChart({
  data,
  xKey,
  yKey = 'value',
  areas,
  stacked = false,
  curve = 'monotone',
  width = '100%',
  height = 300,
  gradientFrom,
  gradientTo = 'transparent',
  showTooltip = true,
  showCrosshair = true,
  className,
  'aria-label': ariaLabel,
}: AreaChartProps): JSX.Element {
  // All hooks must be called unconditionally at the top
  const ref = useRef<SVGSVGElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const prefersReducedMotion = useReducedMotion()
  const gradientId = useId()

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mouseX, setMouseX] = useState<number | null>(null)

  const padding = { top: 20, right: 20, bottom: 40, left: 50 }
  const chartHeight = height - padding.top - padding.bottom
  const chartWidth = typeof width === 'number' ? width - padding.left - padding.right : 300

  // Normalize data for hooks - use empty array if data is undefined/null
  const safeData = data ?? []
  const limitedData = safeData.slice(0, MAX_DATA_POINTS)

  // Calculate data for rendering - always called
  const { allSeries, xLabels } = useMemo(() => {
    if (limitedData.length === 0) {
      return { allSeries: [], xLabels: [] }
    }

    const seriesKeys = areas?.slice(0, MAX_SERIES) ?? [yKey]

    // Find max value across all series
    let max = 0
    for (const point of limitedData) {
      if (stacked && areas) {
        // For stacked, sum all series values
        let sum = 0
        for (const key of seriesKeys) {
          const val = point[key]
          if (typeof val === 'number' && !isNaN(val)) {
            sum += val
          }
        }
        max = Math.max(max, sum)
      } else {
        // For single series or non-stacked
        for (const key of seriesKeys) {
          const val = point[key]
          if (typeof val === 'number' && !isNaN(val)) {
            max = Math.max(max, val)
          }
        }
      }
    }

    // Build series data with stacking
    const series: {
      key: string
      color: string
      points: { x: number; y: number; y0: number; value: number | null }[]
    }[] = []

    const baselines: number[] = new Array(limitedData.length).fill(0)

    for (let seriesIndex = 0; seriesIndex < seriesKeys.length; seriesIndex++) {
      const key = seriesKeys[seriesIndex]
      if (!key) continue

      const color = CHART_COLORS[seriesIndex % CHART_COLORS.length] ?? CHART_COLORS[0]
      const points: { x: number; y: number; y0: number; value: number | null }[] = []

      for (let i = 0; i < limitedData.length; i++) {
        const point = limitedData[i]
        if (!point) continue

        const rawValue = point[key]
        const value =
          typeof rawValue === 'number' && !isNaN(rawValue) && rawValue !== null
            ? rawValue
            : null

        const x = (i / Math.max(limitedData.length - 1, 1)) * chartWidth
        const baseline = stacked ? baselines[i] ?? 0 : 0
        const y0 = chartHeight - (baseline / Math.max(max, 1)) * chartHeight
        const y =
          value !== null
            ? chartHeight - ((baseline + value) / Math.max(max, 1)) * chartHeight
            : chartHeight

        points.push({ x, y, y0, value })

        if (stacked && value !== null) {
          baselines[i] = (baselines[i] ?? 0) + value
        }
      }

      series.push({ key, color: color ?? CHART_COLORS[0]!, points })
    }

    const labels = limitedData.map((point) => {
      const label = point[xKey]
      return typeof label === 'string' ? label : String(label ?? '')
    })

    return { allSeries: series, xLabels: labels }
  }, [limitedData, yKey, areas, stacked, chartWidth, chartHeight, xKey])

  // Handle mouse movement for tooltip - always called
  const handleMouseMove = useCallback(
    (event: React.MouseEvent<SVGSVGElement>) => {
      if (!showTooltip && !showCrosshair) return
      if (limitedData.length === 0) return

      const svg = ref.current
      if (!svg) return

      const rect = svg.getBoundingClientRect()
      const x = event.clientX - rect.left - padding.left

      // Find nearest data point
      const dataIndex = Math.round((x / chartWidth) * (limitedData.length - 1))
      const clampedIndex = Math.max(0, Math.min(limitedData.length - 1, dataIndex))

      setHoveredIndex(clampedIndex)
      setMouseX(x)
    },
    [showTooltip, showCrosshair, chartWidth, limitedData.length, padding.left]
  )

  const handleMouseLeave = useCallback(() => {
    setHoveredIndex(null)
    setMouseX(null)
  }, [])

  // Get hovered point data for tooltip - always called
  const hoveredData = useMemo(() => {
    if (hoveredIndex === null || limitedData.length === 0) return null

    const point = limitedData[hoveredIndex]
    if (!point) return null

    const label = xLabels[hoveredIndex] ?? ''
    const values: { key: string; value: number | null; color: string }[] = []

    for (const series of allSeries) {
      const seriesPoint = series.points[hoveredIndex]
      values.push({
        key: series.key,
        value: seriesPoint?.value ?? null,
        color: series.color,
      })
    }

    const x = (hoveredIndex / Math.max(limitedData.length - 1, 1)) * chartWidth

    return { label, values, x }
  }, [hoveredIndex, limitedData, xLabels, allSeries, chartWidth])

  // Handle loading state (data is undefined/null)
  if (!data) {
    return <AreaChartSkeleton width={width} height={height} className={className} />
  }

  // Handle empty data state
  if (data.length === 0) {
    return <AreaChartEmpty width={width} height={height} className={className} />
  }

  return (
    <svg
      ref={ref}
      width={width}
      height={height}
      className={cn('overflow-visible', className)}
      role="img"
      aria-label={ariaLabel ?? `Area chart with ${limitedData.length} data points`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <defs>
        {/* Generate gradients for each series */}
        {allSeries.map((series, index) => (
          <linearGradient
            key={`${gradientId}-${series.key}`}
            id={`${gradientId}-gradient-${index}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor={gradientFrom ?? series.color}
              stopOpacity={0.3}
            />
            <stop
              offset="100%"
              stopColor={gradientTo}
              stopOpacity={0.05}
            />
          </linearGradient>
        ))}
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

        {/* Render areas (in reverse order for proper stacking) */}
        {[...allSeries].reverse().map((series, reverseIndex) => {
          const index = allSeries.length - 1 - reverseIndex
          const pathSegments = generatePathWithGaps(series.points, curve)

          return pathSegments.map((linePath, segmentIndex) => {
            // Get segment points for area path
            const segmentPoints = series.points.filter((p) => p.value !== null)
            const areaPath = createAreaPath(linePath, segmentPoints, chartHeight)

            return (
              <motion.path
                key={`area-${series.key}-${segmentIndex}`}
                d={areaPath}
                fill={`url(#${gradientId}-gradient-${index})`}
                className="area"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={
                  isInView
                    ? { opacity: 1 }
                    : { opacity: prefersReducedMotion ? 1 : 0 }
                }
                transition={{ duration: durations.slow, delay: 0.5 }}
              />
            )
          })
        })}

        {/* Render lines on top of areas */}
        {allSeries.map((series) => {
          const pathSegments = generatePathWithGaps(series.points, curve)

          return pathSegments.map((linePath, segmentIndex) => (
            <motion.path
              key={`line-${series.key}-${segmentIndex}`}
              d={linePath}
              fill="none"
              stroke={series.color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="line"
              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={
                isInView
                  ? { pathLength: 1 }
                  : { pathLength: prefersReducedMotion ? 1 : 0 }
              }
              transition={{
                duration: 1.5,
                ease: easings.glass,
              }}
            />
          ))
        })}

        {/* Crosshair line */}
        {showCrosshair && hoveredData && mouseX !== null && (
          <line
            x1={hoveredData.x}
            y1={0}
            x2={hoveredData.x}
            y2={chartHeight}
            stroke="currentColor"
            strokeOpacity={0.3}
            strokeDasharray="4 4"
            aria-hidden="true"
          />
        )}

        {/* Data point highlights on hover */}
        {hoveredData &&
          allSeries.map((series) => {
            const point = series.points[hoveredIndex!]
            if (!point || point.value === null) return null

            return (
              <circle
                key={`highlight-${series.key}`}
                cx={point.x}
                cy={point.y}
                r={5}
                fill={series.color}
                stroke="var(--background, #1D2429)"
                strokeWidth={2}
                aria-hidden="true"
              />
            )
          })}

        {/* X-axis labels */}
        {xLabels.map((label, index) => {
          const x = (index / Math.max(limitedData.length - 1, 1)) * chartWidth
          // Only show every nth label if too many
          const showLabel =
            limitedData.length <= 10 ||
            index === 0 ||
            index === limitedData.length - 1 ||
            index % Math.ceil(limitedData.length / 8) === 0

          if (!showLabel) return null

          return (
            <text
              key={`label-${index}`}
              x={x}
              y={chartHeight + 20}
              textAnchor="middle"
              fill="currentColor"
              fillOpacity={0.7}
              fontSize={11}
            >
              {label}
            </text>
          )
        })}

        {/* Tooltip */}
        {showTooltip && hoveredData && (
          <g
            transform={`translate(${hoveredData.x + 10}, 10)`}
            aria-hidden="true"
          >
            <rect
              x={0}
              y={0}
              width={120}
              height={20 + hoveredData.values.length * 18}
              rx={4}
              fill="var(--background, #1D2429)"
              stroke="currentColor"
              strokeOpacity={0.2}
            />
            <text x={8} y={16} fill="currentColor" fontSize={11} fontWeight={600}>
              {hoveredData.label}
            </text>
            {hoveredData.values.map((v, i) => (
              <g key={v.key} transform={`translate(8, ${32 + i * 18})`}>
                <circle cx={4} cy={-4} r={4} fill={v.color} />
                <text x={14} y={0} fill="currentColor" fontSize={10} fillOpacity={0.8}>
                  {v.key}: {v.value !== null ? v.value.toLocaleString() : 'N/A'}
                </text>
              </g>
            ))}
          </g>
        )}
      </g>
    </svg>
  )
}

export default AreaChart
