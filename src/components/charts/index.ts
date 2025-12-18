/**
 * Chart Components - Barrel Export
 * Per Constitution Principle V: Component Reusability
 * Per research.md R2: SVG + Framer Motion charts
 *
 * @example
 * import { BarChart, LineChart, PieChart, Sparkline } from '@/components/charts'
 */

export { BarChart } from './BarChart'
export type { BarChartProps } from './BarChart'

export { LineChart } from './LineChart'
export type { LineChartProps } from './LineChart'

export { PieChart } from './PieChart'
export type { PieChartProps } from './PieChart'

export { DonutChart } from './DonutChart'
export type { DonutChartProps } from './DonutChart'

export { GaugeChart } from './GaugeChart'
export type { GaugeChartProps } from './GaugeChart'

export { Sparkline } from './Sparkline'
export type { SparklineProps } from './Sparkline'

export { AreaChart } from './AreaChart'
export type { AreaChartProps } from '@/types'
