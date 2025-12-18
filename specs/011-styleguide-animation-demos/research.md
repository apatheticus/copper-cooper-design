# Research: Styleguide Animation Demos

**Feature**: 011-styleguide-animation-demos
**Date**: 2025-12-17

## Research Questions

### 1. AreaChart Component API

**Decision**: Use existing AreaChart from Feature 010 with gradient fill demonstration.

**Rationale**: AreaChart was implemented in Feature 010 with full gradient support. The component accepts standard chart data format and has `gradientColor` prop for customization.

**API Reference**:

```typescript
interface AreaChartProps {
  data: { label: string; value: number }[]
  height?: number
  gradientColor?: string  // Custom gradient color
  showDots?: boolean
  showArea?: boolean      // Always true for AreaChart
  className?: string
}
```

**Alternatives Considered**: None - using existing implementation.

---

### 2. ScaleIn and SlideIn Component APIs

**Decision**: Use existing components from Feature 010 with default props for demos.

**Rationale**: Both components have sensible defaults and built-in reduced-motion support.

**ScaleIn API**:

```typescript
interface ScaleInProps {
  children: ReactNode
  direction?: 'up' | 'down'    // Default: 'up'
  initialScale?: number         // Default: 0.95
  duration?: number
  delay?: number
  fadeIn?: boolean              // Default: true
  triggerOnce?: boolean
  className?: string
}
```

**SlideIn API**:

```typescript
interface SlideInProps {
  children: ReactNode
  direction?: 'left' | 'right' | 'up' | 'down'  // Default: 'left'
  distance?: number              // Default: 24
  duration?: number
  delay?: number
  triggerOnce?: boolean
  className?: string
}
```

**Alternatives Considered**: None - using existing implementations.

---

### 3. Animation Demo Structure Pattern

**Decision**: Follow existing Continuous Animation Effects card pattern.

**Rationale**: Consistency with existing demos (Blob, Shimmer, Float, Pulse) ensures visual coherence.

**Pattern**:

```tsx
<div className={card}>
  <div className="mb-4 flex justify-center">
    {/* Animation wrapper with themed content */}
  </div>
  <p className="text-center text-sm text-fg-subtle">{demoName}</p>
</div>
```

**Existing Card Styling**:

```typescript
const card = 'rounded-2xl border border-border/10 bg-overlay/[0.04] backdrop-blur-md shadow-glass p-6'
```

**Alternatives Considered**:
- Separate section for new demos - rejected for consistency
- Inline demos without cards - rejected for visual separation

---

### 4. 5-Column Responsive Grid

**Decision**: Use `grid-cols-2 md:grid-cols-4 lg:grid-cols-5` for animation component list.

**Rationale**:
- 2 columns on mobile (sm) provides readable cards
- 4 columns on tablet (md) matches current pattern
- 5 columns on desktop (lg) accommodates 10 items in 2 rows

**Implementation**:

```tsx
<StaggerChildren className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
```

**Alternatives Considered**:
- 5 columns on md (too cramped)
- 3 columns on lg (3 rows of 3 + 1, uneven)

---

### 5. Themed Demo Content

**Decision**: Use themed content matching each component's typical use case per clarification.

**Rationale**: Per spec clarification, demos should show realistic usage patterns.

**Content Mapping**:

| Component | Themed Content |
|-----------|---------------|
| FadeIn | Welcome message with sparkle icon |
| ScrollReveal | Feature highlight mini-card |
| StaggerChildren | 4 colored indicator squares |
| TextReveal | "Innovation" headline text |
| MagneticButton | "Get Started" CTA button |
| GradientBorder | Premium feature card |
| ParallaxLayer | Layered geometric shapes |
| ScaleIn | Achievement badge with star |
| SlideIn | Toast-style notification |

**Alternatives Considered**:
- Generic placeholder boxes - rejected per clarification
- Code snippets alongside demos - rejected for simplicity

---

## Summary

All research questions resolved. No external dependencies or new patterns required. Implementation uses existing components and styling patterns from the codebase.
