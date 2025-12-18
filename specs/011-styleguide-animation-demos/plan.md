# Implementation Plan: Styleguide Animation Demos

**Branch**: `011-styleguide-animation-demos` | **Date**: 2025-12-17 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/011-styleguide-animation-demos/spec.md`

## Summary

Add AreaChart examples to StyleGuidePage and DashboardPage, expand the animation components grid from 8 to 10 items (adding ScaleIn/SlideIn), and implement 9 live animation effect demonstrations. This is a UI-only feature modifying two existing page components with no new component creation required.

## Technical Context

**Language/Version**: TypeScript 5.x with React 19
**Primary Dependencies**: Framer Motion (animations), lucide-react (icons), existing @/components/* barrel exports
**Storage**: N/A (no data persistence)
**Testing**: Vitest with @testing-library/react, jest-axe for accessibility
**Target Platform**: Web (Vite dev server, production build)
**Project Type**: Single frontend application
**Performance Goals**: 60fps animations, no layout shifts
**Constraints**: All animations must respect prefers-reduced-motion, no external dependencies added
**Scale/Scope**: 2 page components modified, ~200-300 lines of additions

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Design System Fidelity | ✅ Pass | Using existing design tokens, sectionCard styling |
| II. Animation Standards | ✅ Pass | Using Framer Motion, existing animation components, motionVariants |
| III. Accessibility First | ✅ Pass | All demos use components with built-in reduced-motion support |
| IV. TypeScript Strictness | ✅ Pass | No new types needed, using existing component interfaces |
| V. Component Reusability | ✅ Pass | Reusing existing components, no new components created |
| VI. Theme Support | ✅ Pass | Existing components already support both themes |
| VII. Performance | ✅ Pass | Using GPU-accelerated transforms/opacity only |

**Gate Result**: PASS - No violations, proceed to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/011-styleguide-animation-demos/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output (minimal for UI-only feature)
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (created by /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── charts/          # AreaChart already exists (Feature 010)
│   └── animations/      # ScaleIn, SlideIn already exist (Feature 010)
└── pages/
    ├── StyleGuidePage.tsx  # Primary file to modify
    └── DashboardPage.tsx   # Secondary file to modify

tests/
└── (no new tests required - components already tested in Feature 010)
```

**Structure Decision**: Modifying existing page components only. No new source files created. This is a documentation/showcase feature.

## Complexity Tracking

> No violations - section not applicable.

---

## Phase 0: Research

### Research Questions

1. **AreaChart API**: What props does AreaChart accept? Need to construct appropriate sample data.
2. **ScaleIn/SlideIn API**: What are the prop interfaces for these components?
3. **Existing Animation Pattern**: How are other animation demos structured in StyleGuidePage?
4. **Grid Layout Pattern**: What Tailwind classes create 5-column responsive grids?

### Findings

#### AreaChart API (from Feature 010)

```typescript
interface AreaChartProps {
  data: { label: string; value: number }[]
  height?: number
  gradientColor?: string
  showDots?: boolean
  showArea?: boolean
  className?: string
}
```

#### ScaleIn API (from Feature 010)

```typescript
interface ScaleInProps {
  children: ReactNode
  direction?: 'up' | 'down'
  initialScale?: number
  duration?: number
  delay?: number
  fadeIn?: boolean
  triggerOnce?: boolean
  className?: string
}
```

#### SlideIn API (from Feature 010)

```typescript
interface SlideInProps {
  children: ReactNode
  direction?: 'left' | 'right' | 'up' | 'down'
  distance?: number
  duration?: number
  delay?: number
  triggerOnce?: boolean
  className?: string
}
```

#### 5-Column Grid Pattern

```css
grid-cols-2 md:grid-cols-4 lg:grid-cols-5
```

This provides: 2 columns on mobile, 4 on tablet, 5 on desktop.

---

## Phase 1: Design

### Data Model

This feature has no persistent data. Sample data for charts:

```typescript
// AreaChart sample data for StyleGuidePage
const areaChartData = [
  { label: 'Mon', value: 120 },
  { label: 'Tue', value: 145 },
  { label: 'Wed', value: 132 },
  { label: 'Thu', value: 178 },
  { label: 'Fri', value: 165 },
  { label: 'Sat', value: 198 },
  { label: 'Sun', value: 210 },
]

// AreaChart sample data for DashboardPage (page views)
const pageViewsData = [
  { label: 'Mon', value: 2100 },
  { label: 'Tue', value: 2450 },
  { label: 'Wed', value: 2200 },
  { label: 'Thu', value: 2800 },
  { label: 'Fri', value: 2650 },
  { label: 'Sat', value: 1900 },
  { label: 'Sun', value: 1750 },
]
```

### Component Modifications

#### StyleGuidePage.tsx Changes

1. **Import additions** (line ~25):
   ```typescript
   import { BarChart, LineChart, DonutChart, GaugeChart, PieChart, AreaChart } from '@/components/charts'
   import { ..., ScaleIn, SlideIn } from '@/components/animations'
   ```

2. **Sample data addition** (after lineChartData):
   ```typescript
   const areaChartData = [...]
   ```

3. **Charts section** (line ~1115): Add AreaChart as 8th item in 2-col grid

4. **Animation components grid** (line ~1484):
   - Change grid-cols-4 to grid-cols-5 on lg
   - Add 'ScaleIn' and 'SlideIn' to the array

5. **Animation demos section** (line ~1524): Add 9 new demo cards

#### DashboardPage.tsx Changes

1. **Import additions**: Add AreaChart
2. **Sample data**: Add pageViewsData array
3. **Charts row** (line ~270): Add AreaChart card alongside existing charts

### Animation Demo Specifications

Each demo card follows the existing pattern:

```tsx
<div className={card}>
  <div className="mb-4 flex justify-center">
    {/* Demo content */}
  </div>
  <p className="text-center text-sm text-fg-subtle">{demoName}</p>
</div>
```

| Demo | Content | Trigger |
|------|---------|---------|
| FadeIn | "Welcome" text with icon | On mount |
| ScrollReveal | Feature highlight card | In viewport |
| StaggerChildren | 4 colored squares | In viewport |
| TextReveal | "Innovation" headline | In viewport |
| MagneticButton | CTA button | Hover interaction |
| GradientBorder | Premium card | Continuous |
| ParallaxLayer | Layered shapes | Scroll |
| ScaleIn | Badge/icon | In viewport |
| SlideIn | Toast notification | In viewport |

### Contracts

No API contracts needed - this is a UI-only feature.

---

## Implementation Phases

### Phase 2: Implementation Tasks (Generated by /speckit.tasks)

1. **StyleGuidePage - Imports & Data**
   - Add AreaChart, ScaleIn, SlideIn imports
   - Add areaChartData sample data

2. **StyleGuidePage - Charts Section**
   - Add AreaChart card after Gauge Chart
   - Verify 2-col grid with 8 items displays correctly

3. **StyleGuidePage - Animation Grid**
   - Update grid classes to lg:grid-cols-5
   - Add ScaleIn and SlideIn to component array

4. **StyleGuidePage - Animation Demos**
   - Create 9 demo cards following the themed content pattern
   - Ensure each demo is self-contained

5. **DashboardPage - AreaChart**
   - Add AreaChart import
   - Add pageViewsData
   - Insert AreaChart card in charts row

6. **Testing & Verification**
   - Run typecheck, lint
   - Visual verification in browser
   - Test reduced-motion behavior
   - Test responsive breakpoints

---

## Post-Design Constitution Re-Check

| Principle | Status | Verification |
|-----------|--------|--------------|
| I. Design System Fidelity | ✅ Pass | Using existing sectionCard, card styling |
| II. Animation Standards | ✅ Pass | All demos use existing Framer Motion components |
| III. Accessibility First | ✅ Pass | Components already handle reduced-motion |
| IV. TypeScript Strictness | ✅ Pass | No new types, using existing interfaces |
| V. Component Reusability | ✅ Pass | No new components created |
| VI. Theme Support | ✅ Pass | Existing components support both themes |
| VII. Performance | ✅ Pass | No new heavy operations |

**Final Gate Result**: PASS - Proceed to task generation.
