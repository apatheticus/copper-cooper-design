# Component Usage Contract: Card Parallax Effects

**Feature**: 004-card-parallax-effects
**Date**: 2025-12-12

## Overview

This feature has no API contracts (no backend, no external services). This document defines the component usage contract for applying ParallaxLayer to StyleGuidePage cards.

## ParallaxLayer Usage Contract

### Import

```typescript
import { ParallaxLayer } from '@/components/animations'
```

### Required Props for This Feature

```typescript
<ParallaxLayer speed={0.15}>
  {/* Card content */}
</ParallaxLayer>
```

### Props Contract

| Prop | Type | Required | Value for This Feature | Description |
|------|------|----------|------------------------|-------------|
| `children` | `ReactNode` | Yes | Card JSX | Content to receive parallax effect |
| `speed` | `number` | No | `0.15` | Movement factor (0.1-0.3 per FR-009) |
| `axis` | `'y' \| 'x' \| 'both'` | No | `'y'` (default) | Direction of parallax movement |
| `className` | `string` | No | Optional | Additional CSS classes if needed |

## Usage Pattern

### Before (Current)

```tsx
<div className="grid grid-cols-3 gap-6">
  <Card>Content A</Card>
  <Card>Content B</Card>
  <Card>Content C</Card>
</div>
```

### After (With Parallax)

```tsx
<div className="grid grid-cols-3 gap-6">
  <ParallaxLayer speed={0.15}>
    <Card>Content A</Card>
  </ParallaxLayer>
  <ParallaxLayer speed={0.15}>
    <Card>Content B</Card>
  </ParallaxLayer>
  <ParallaxLayer speed={0.15}>
    <Card>Content C</Card>
  </ParallaxLayer>
</div>
```

## Behavioral Contract

### Normal Operation

1. ParallaxLayer renders a wrapper `<div>` with `overflow: hidden`
2. Inner `<motion.div>` receives Y transform based on scroll progress
3. Transform range: `-15px` to `+15px` (at speed=0.15)

### Reduced Motion Mode

1. ParallaxLayer detects `prefers-reduced-motion` via `useReducedMotion()`
2. When enabled: renders plain `<div>` without motion wrapper
3. Children render normally with no transform applied

### Edge Cases

| Scenario | Expected Behavior |
|----------|-------------------|
| Card at page top on load | Parallax position based on current scroll |
| Fast scrolling | Transform catches up smoothly (no jumps) |
| Window resize | Parallax recalculates on next scroll event |
| JS disabled | Cards render without parallax (graceful degradation) |

## Success Verification

| Criterion | Test Method |
|-----------|-------------|
| Parallax visible | Scroll page, observe card movement |
| Reduced motion respected | Enable OS setting, verify no movement |
| No layout shift | Cards stay within section boundaries |
| Interactions work | Click buttons/links on parallax cards |
