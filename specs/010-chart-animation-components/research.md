# Research: Chart and Animation Components

**Feature**: 010-chart-animation-components
**Date**: 2025-12-16
**Status**: Complete

## R1: Curve Interpolation Algorithms

**Decision**: Use D3-style curve algorithms adapted for SVG path generation

**Rationale**: The existing LineChart uses a Catmull-Rom to Bezier conversion for smooth curves. For AreaChart, we need three interpolation types:

1. **Monotone (default)**: Cubic Hermite spline that preserves monotonicity - prevents overshooting between data points. Best for continuous data visualization.

2. **Linear**: Direct point-to-point connections using SVG `L` commands. Best for showing raw data without smoothing.

3. **Step**: Horizontal then vertical lines (step-after pattern). Best for discrete/categorical data where values change at specific points.

**Alternatives Considered**:
- Cardinal splines: Rejected - can overshoot, less predictable
- Basis splines: Rejected - doesn't pass through data points

**Implementation**: Extend `generateLinePath` function from LineChart to support `'monotone' | 'linear' | 'step'` curve types.

## R2: SVG Gradient Fill for Area Charts

**Decision**: Use `<linearGradient>` with vertical orientation (y1="0" y2="1")

**Rationale**: LineChart already implements this pattern with gradient stops:
- Stop 1: `offset="0%"` with `stopOpacity={0.3}` (visible at top)
- Stop 2: `offset="100%"` with `stopOpacity={0.05}` (transparent at bottom)

**Implementation**:
- Create unique gradient ID per chart instance using `useId()` hook
- For stacked areas, generate multiple gradients with distinct colors from chart tokens (`--chart-1` through `--chart-5`)
- Area path closes to x-axis baseline using `L x,height L 0,height Z`

**Alternatives Considered**:
- Radial gradients: Rejected - not appropriate for area representation
- CSS gradients: Rejected - SVG fills require SVG gradients

## R3: Stacking Algorithm for Multi-Series Data

**Decision**: Cumulative stacking with baseline offset calculation

**Rationale**: Each area series stacks on top of the previous one. For N series:
- Series 1: y = baseline (x-axis)
- Series 2: y = Series 1 values
- Series N: y = sum of all previous series values

**Implementation**:
```typescript
// Pseudo-code for stacking
const stackedData = areas.reduce((acc, areaKey, index) => {
  const baseline = index === 0
    ? data.map(() => 0)
    : acc[index - 1].map(d => d.y1)

  return [...acc, data.map((d, i) => ({
    y0: baseline[i],
    y1: baseline[i] + d[areaKey]
  }))]
}, [])
```

**Constraints**:
- Maximum 5 series for visual clarity (SC-008)
- Each series needs distinct color from chart tokens
- Legend required for multi-series identification

## R4: Spring Physics for ScaleIn Animation

**Decision**: Use existing `springs.default` configuration from motionVariants.ts

**Rationale**: Constitution Principle II mandates using shared motion variants. The existing spring config provides natural motion:
```typescript
springs.default = { type: 'spring', stiffness: 100, damping: 15 }
```

**Scale Values**:
- Direction "up": `initialScale: 0.95` → `scale: 1` (grow into view)
- Direction "down": `initialScale: 1.05` → `scale: 1` (shrink into view)

**Implementation**: Use Framer Motion's `spring` transition type with the default config. Allow override via `duration` prop (converts to tween if specified).

**Alternatives Considered**:
- Custom spring per component: Rejected - violates consistency principle
- CSS spring animations: Rejected - Framer Motion is mandated

## R5: Animation Accessibility - Reduced Motion

**Decision**: Use Framer Motion's `useReducedMotion()` hook with conditional rendering

**Rationale**: Constitution Principle III requires all animations to check `prefers-reduced-motion`. The existing FadeIn pattern shows the approach:

```typescript
const prefersReducedMotion = useReducedMotion()

if (prefersReducedMotion) {
  return <div className={className}>{children}</div>
}
```

**Implementation for Each Component**:
- **AreaChart**: Set `pathLength: 1` immediately, skip staggered reveals
- **ScaleIn**: Return children wrapped in plain div, no scale transform
- **SlideIn**: Return children wrapped in plain div, no translate transform

**Test Verification**: All TDD test files include "prefers-reduced-motion compliance" test cases.

## R6: Tooltip with Crosshair Implementation

**Decision**: SVG overlay with mouse position tracking

**Rationale**: Tooltips need to:
1. Show vertical crosshair line at cursor X position
2. Highlight nearest data point with a circle
3. Display tooltip box with data values

**Implementation**:
- Track mouse position via `onMouseMove` event on SVG
- Calculate nearest data point using X coordinate mapping
- Render crosshair as `<line>` element with dashed stroke
- Render highlight as `<circle>` at data point position
- Render tooltip using existing Tooltip component or absolute positioned div

**Accessibility**: Crosshair should not interfere with screen readers. Use `aria-hidden="true"` on decorative elements.

## R7: Skeleton Loading State

**Decision**: Animated placeholder using CSS/Framer Motion pulse effect

**Rationale**: FR-022 requires skeleton placeholder while data loads. This provides visual continuity and reduces perceived loading time.

**Implementation**:
- Render SVG with same dimensions as chart
- Fill with animated gradient (shimmer effect) or pulsing opacity
- Transition to actual chart when data arrives

**Pattern Reference**: Follow common skeleton UI patterns - subtle animation, matching expected content dimensions.

## Summary

| Research Item | Decision | Confidence |
|--------------|----------|------------|
| R1: Curve Interpolation | D3-style algorithms (monotone, linear, step) | High |
| R2: SVG Gradients | linearGradient with vertical y1=0 y2=1 | High |
| R3: Stacking | Cumulative baseline offset | High |
| R4: Spring Physics | Use springs.default from motionVariants | High |
| R5: Reduced Motion | useReducedMotion hook, conditional render | High |
| R6: Tooltip/Crosshair | SVG overlay with mouse tracking | Medium |
| R7: Skeleton Loading | Animated placeholder matching dimensions | High |

All research items resolved. No NEEDS CLARIFICATION remaining. Ready for Phase 1.
