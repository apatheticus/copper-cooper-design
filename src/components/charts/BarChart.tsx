/**
 * BarChart - Animated bar chart component
 * Per Constitution Principle II: Animation Standards
 * Per research.md R2: SVG + Framer Motion
 *
 * @example
 * <BarChart
 *   data={[{ label: 'Jan', value: 100 }, { label: 'Feb', value: 150 }]}
 *   height={300}
 * />
 */

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

import { easings, durations } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { ChartData } from '@/types'
import type { JSX } from 'react'

export interface BarChartProps {
  /** Chart data points */
  data: ChartData
  /** Chart width */
  width?: number | string
  /** Chart height */
  height?: number
  /** Bar orientation */
  orientation?: 'vertical' | 'horizontal'
  /** Show value labels on bars */
  showValues?: boolean
  /** Show axis labels */
  showLabels?: boolean
  /** Bar color (CSS color or Tailwind class reference) */
  barColor?: string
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
]

/**
 * BarChart component with animated bars on scroll.
 * Supports vertical and horizontal orientations.
 */
export function BarChart({
  data,
  width = '100%',
  height = 300,
  orientation = 'vertical',
  showValues = true,
  showLabels = true,
  barColor,
  className,
}: BarChartProps): JSX.Element {
  const ref = useRef<SVGSVGElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const prefersReducedMotion = useReducedMotion()

  const maxValue = Math.max(...data.map((d) => d.value), 1)
  const padding = { top: 20, right: 20, bottom: 40, left: 40 }
  const chartHeight = height - padding.top - padding.bottom
  const isVertical = orientation === 'vertical'

  // Use viewBox for proper scaling - internal coordinate system
  const viewBoxWidth = 400
  const chartInnerWidth = viewBoxWidth - padding.left - padding.right

  // Calculate bar dimensions in viewBox coordinates
  const barGap = 12
  const totalBars = data.length
  const barWidth = (chartInnerWidth - barGap * (totalBars + 1)) / totalBars

  return (
    <svg
      ref={ref}
      width={width}
      height={height}
      viewBox={`0 0 ${viewBoxWidth} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      className={cn(className)}
      role="img"
      aria-label={`Bar chart with ${data.length} data points`}
    >
      <g transform={`translate(${padding.left}, ${padding.top})`}>
        {/* Y-axis line */}
        <line x1={0} y1={0} x2={0} y2={chartHeight} stroke="currentColor" strokeOpacity={0.2} />
        {/* X-axis line */}
        <line
          x1={0}
          y1={chartHeight}
          x2={chartInnerWidth}
          y2={chartHeight}
          stroke="currentColor"
          strokeOpacity={0.2}
        />

        {data.map((point, index) => {
          const percentage = point.value / maxValue
          const color = barColor ?? point.color ?? CHART_COLORS[index % CHART_COLORS.length]

          if (isVertical) {
            const x = barGap + index * (barWidth + barGap)
            const barHeight = percentage * chartHeight

            return (
              <g key={point.label}>
                <motion.rect
                  x={x}
                  width={barWidth}
                  fill={color}
                  rx={4}
                  initial={
                    prefersReducedMotion
                      ? { y: chartHeight - barHeight, height: barHeight }
                      : { y: chartHeight, height: 0 }
                  }
                  animate={
                    isInView
                      ? { y: chartHeight - barHeight, height: barHeight }
                      : prefersReducedMotion
                        ? { y: chartHeight - barHeight, height: barHeight }
                        : { y: chartHeight, height: 0 }
                  }
                  transition={{
                    duration: durations.slower,
                    delay: index * 0.1,
                    ease: easings.glass,
                  }}
                />

                {/* Value label */}
                {showValues && (
                  <motion.text
                    x={x + barWidth / 2}
                    y={chartHeight - barHeight - 8}
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize={12}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {point.value}
                  </motion.text>
                )}

                {/* X-axis label */}
                {showLabels && (
                  <text
                    x={x + barWidth / 2}
                    y={chartHeight + 20}
                    textAnchor="middle"
                    fill="currentColor"
                    fillOpacity={0.7}
                    fontSize={11}
                  >
                    {point.label}
                  </text>
                )}
              </g>
            )
          }

          // Horizontal bars
          const y = barGap + index * (barWidth + barGap)
          const barWidthValue = percentage * chartInnerWidth

          return (
            <g key={point.label}>
              <motion.rect
                x={0}
                y={y}
                height={barWidth}
                fill={color}
                rx={4}
                initial={prefersReducedMotion ? { width: barWidthValue } : { width: 0 }}
                animate={
                  isInView
                    ? { width: barWidthValue }
                    : prefersReducedMotion
                      ? { width: barWidthValue }
                      : { width: 0 }
                }
                transition={{
                  duration: durations.slower,
                  delay: index * 0.1,
                  ease: easings.glass,
                }}
              />

              {/* Value label */}
              {showValues && (
                <motion.text
                  x={barWidthValue + 8}
                  y={y + barWidth / 2 + 4}
                  fill="currentColor"
                  fontSize={12}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  {point.value}
                </motion.text>
              )}

              {/* Y-axis label */}
              {showLabels && (
                <text
                  x={-8}
                  y={y + barWidth / 2 + 4}
                  textAnchor="end"
                  fill="currentColor"
                  fillOpacity={0.7}
                  fontSize={11}
                >
                  {point.label}
                </text>
              )}
            </g>
          )
        })}
      </g>
    </svg>
  )
}

export default BarChart
