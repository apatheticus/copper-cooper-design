# Data Model: Chart and Animation Components

**Feature**: 010-chart-animation-components
**Date**: 2025-12-16

## Entities

### ChartDataPoint

A single data point in a chart series.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| label | string | Yes | X-axis label (e.g., "Jan", "Week 1") |
| value | number | Yes | Y-axis numeric value |
| [key: string] | number | No | Additional series values for stacked charts |

**Validation Rules**:
- `label` must be non-empty string
- `value` must be finite number (not NaN, not Infinity)
- Additional keys must have numeric values

### ChartData

Array of ChartDataPoint for chart rendering.

```typescript
type ChartData = ChartDataPoint[]
```

**Constraints**:
- Maximum 500 data points per series (SC-009)
- Maximum 5 series for stacked charts (SC-008)
- Empty array displays empty state message

### AreaChartConfig

Configuration for AreaChart component.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| data | ChartData | required | Chart data points |
| xKey | string | required | Key for x-axis values |
| yKey | string | 'value' | Key for single-series y-values |
| areas | string[] | undefined | Keys for stacked area series |
| stacked | boolean | false | Enable stacking mode |
| curve | CurveType | 'monotone' | Curve interpolation type |
| gradientFrom | string | '--chart-1' | Top gradient color |
| gradientTo | string | 'transparent' | Bottom gradient color |
| showTooltip | boolean | true | Enable tooltip on hover |
| showCrosshair | boolean | true | Show vertical crosshair line |
| aria-label | string | undefined | Accessibility label |

### CurveType

Enumeration of supported curve interpolation types.

```typescript
type CurveType = 'monotone' | 'linear' | 'step'
```

| Value | Description |
|-------|-------------|
| monotone | Smooth curves preserving monotonicity (default) |
| linear | Direct point-to-point connections |
| step | Stepped lines for discrete data |

### ScaleDirection

Direction for ScaleIn animation.

```typescript
type ScaleDirection = 'up' | 'down'
```

| Value | Initial Scale | Final Scale | Use Case |
|-------|---------------|-------------|----------|
| up | 0.95 | 1.0 | Content grows into view (default) |
| down | 1.05 | 1.0 | Content shrinks into view |

### AnimationDirection

Direction for SlideIn animation.

```typescript
type AnimationDirection = 'left' | 'right' | 'up' | 'down'
```

| Value | Initial Offset | Description |
|-------|---------------|-------------|
| left | x: -distance | Slides in from left (default) |
| right | x: +distance | Slides in from right |
| up | y: +distance | Slides in from below |
| down | y: -distance | Slides in from above |

### AnimationConfig

Shared configuration for animation wrappers.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| duration | number | 0.2 (200ms) | Animation duration in seconds |
| delay | number | 0 | Delay before animation starts |
| className | string | undefined | CSS classes to apply |
| triggerOnce | boolean | false | Only animate once when entering view |

## State Transitions

### AreaChart Loading States

```
[Initial] → [Loading] → [Rendered] → [Interactive]
                ↓
           [Empty State]
```

| State | Condition | Display |
|-------|-----------|---------|
| Loading | data is undefined/null | Skeleton placeholder |
| Empty | data is empty array | Empty state message |
| Rendered | data has points | Chart with animation |
| Interactive | hover/focus detected | Tooltip + crosshair visible |

### Animation Wrapper States

```
[Hidden] → [Animating] → [Visible]
```

| State | Reduced Motion OFF | Reduced Motion ON |
|-------|-------------------|-------------------|
| Hidden | Scale/translate + opacity 0 | N/A |
| Animating | Spring/easing transition | N/A |
| Visible | Scale 1, translate 0, opacity 1 | Immediate visible |

## Relationships

```
ChartData (1) ←→ (1) AreaChart
    │
    └── ChartDataPoint (1..500)
           │
           └── Series Values (1..5) [for stacked]

AnimationConfig (1) ←→ (1) ScaleIn | SlideIn
```

## Data Flow

### AreaChart Data Flow

1. **Input**: `data: ChartData` prop received
2. **Validation**: Check for empty/null, enforce limits
3. **Processing**: Calculate scales, generate paths, create gradients
4. **Rendering**: SVG with animated paths
5. **Interaction**: Mouse events trigger tooltip/crosshair updates

### Animation Wrapper Data Flow

1. **Input**: `children: ReactNode` + config props
2. **Check**: Query `prefers-reduced-motion`
3. **Decision**: Skip animation if reduced motion preferred
4. **Render**: Framer Motion wrapper with variants
5. **Trigger**: Animation starts when element enters viewport
