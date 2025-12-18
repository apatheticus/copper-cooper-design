# Data Model: Styleguide Animation Demos

**Feature**: 011-styleguide-animation-demos
**Date**: 2025-12-17

## Overview

This feature has no persistent data model. It is a UI-only feature that modifies existing page components to showcase existing chart and animation components.

## Sample Data Structures

### Chart Data

All charts use the standard chart data format:

```typescript
interface ChartDataPoint {
  label: string
  value: number
}

type ChartData = ChartDataPoint[]
```

### AreaChart Sample Data (StyleGuidePage)

```typescript
const areaChartData: ChartData = [
  { label: 'Mon', value: 120 },
  { label: 'Tue', value: 145 },
  { label: 'Wed', value: 132 },
  { label: 'Thu', value: 178 },
  { label: 'Fri', value: 165 },
  { label: 'Sat', value: 198 },
  { label: 'Sun', value: 210 },
]
```

### AreaChart Sample Data (DashboardPage)

```typescript
const pageViewsData: ChartData = [
  { label: 'Mon', value: 2100 },
  { label: 'Tue', value: 2450 },
  { label: 'Wed', value: 2200 },
  { label: 'Thu', value: 2800 },
  { label: 'Fri', value: 2650 },
  { label: 'Sat', value: 1900 },
  { label: 'Sun', value: 1750 },
]
```

## Entities

No new entities. All components used are existing:

- **AreaChart** - from `@/components/charts`
- **ScaleIn** - from `@/components/animations`
- **SlideIn** - from `@/components/animations`

## State Management

No new state management. Page components use existing React state patterns:

- `useState` for local UI state (modals, toggles)
- No new context providers required
- No external state management

## API Contracts

No API contracts - this feature has no backend interactions.
