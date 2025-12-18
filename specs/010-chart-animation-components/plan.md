# Implementation Plan: Chart and Animation Components

**Branch**: `010-chart-animation-components` | **Date**: 2025-12-16 | **Spec**: [spec.md](spec.md)
**Input**: GitHub Issues #7 (AreaChart), #8 (ScaleIn), #9 (SlideIn)

## Summary

Implement three UI components to extend the Copper Cooper Design System:
1. **AreaChart** - SVG area chart with gradient fills, stacking support, tooltips with crosshairs, and pathLength animation
2. **ScaleIn** - Animation wrapper for scale-based entrance effects with spring physics
3. **SlideIn** - Animation wrapper for directional slide entrance effects

All components must follow existing patterns (LineChart, FadeIn), use shared motionVariants, and respect `prefers-reduced-motion`.

## Technical Context

**Language/Version**: TypeScript 5.x with strict mode enabled
**Primary Dependencies**: React 19, Framer Motion, Tailwind CSS v3
**Storage**: N/A (client-side components only)
**Testing**: Vitest with @testing-library/react, jest-axe for accessibility
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge)
**Project Type**: Single project (frontend SPA)
**Performance Goals**: 60fps animations, <100ms render time for 500 data points
**Constraints**: GPU-accelerated properties only (transform, opacity), <200ms animation duration default
**Scale/Scope**: Components used across dashboard pages, up to 500 data points per chart series

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Design System Fidelity | PASS | Will use chart color tokens (--chart-1 through --chart-5), design system gradients |
| II. Animation Standards | PASS | Framer Motion only, shared variants from motionVariants.ts, duration constants |
| III. Accessibility First | PASS | useReducedMotion hook, ARIA labels, keyboard support, WCAG 2.1 AA |
| IV. TypeScript Strictness | PASS | Strict mode, explicit prop interfaces, no `any` |
| V. Component Reusability | PASS | Self-contained, props-based config, JSDoc comments |
| VI. Theme Support | PASS | CSS variables for colors, both dark/light themes |
| VII. Performance | PASS | Transform/opacity only, GPU-accelerated, pathLength animation |

**Gate Result**: PASS - No constitution violations. Proceed to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/010-chart-animation-components/
├── plan.md              # This file
├── spec.md              # Feature specification
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (TypeScript interfaces)
└── checklists/          # Quality checklists
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── charts/
│   │   ├── AreaChart.tsx        # NEW: Issue #7
│   │   └── index.ts             # UPDATE: export AreaChart
│   └── animations/
│       ├── ScaleIn.tsx          # NEW: Issue #8
│       ├── SlideIn.tsx          # NEW: Issue #9
│       └── index.ts             # UPDATE: export ScaleIn, SlideIn
├── lib/
│   └── motionVariants.ts        # UPDATE: add scaleIn/slideIn variants
└── types/
    └── index.ts                 # UPDATE: add new prop interfaces

tests/
├── components/
│   ├── charts/
│   │   └── AreaChart.test.tsx   # EXISTS: unskip tests
│   └── animations/
│       ├── ScaleIn.test.tsx     # EXISTS: unskip tests
│       └── SlideIn.test.tsx     # EXISTS: unskip tests
```

**Structure Decision**: Single frontend project following existing src/components organization. Charts in `charts/`, animation wrappers in `animations/`.

## Complexity Tracking

No constitution violations detected. All components follow established patterns from LineChart and FadeIn.

## Implementation Approach

### AreaChart Strategy
- Extend LineChart pattern (SVG + Framer Motion pathLength)
- Add stacking logic for multi-series data
- Implement tooltip with crosshair overlay
- Support monotone, linear, step curve interpolation
- Add skeleton loading state component

### ScaleIn Strategy
- Follow FadeIn pattern structure
- Use `springs.default` for spring physics animation
- Support both "up" (0.95→1) and "down" (1.05→1) directions
- Optional opacity fade via `fadeIn` prop

### SlideIn Strategy
- Similar to FadeIn but focused on slide transforms only
- Four directions: left, right, up, down
- Configurable distance (default: 24px)
- Can be simpler than FadeIn since it's slide-focused

## Dependencies

| Component | Depends On | Notes |
|-----------|-----------|-------|
| AreaChart | motionVariants.ts, types/ChartData | Follows LineChart patterns |
| ScaleIn | motionVariants.ts | Uses springs.default |
| SlideIn | motionVariants.ts | Uses easings.glass |
| All | useReducedMotion hook | From Framer Motion |

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Stacked area performance with 500+ points | Low | Medium | Use memo, limit to 5 series max |
| Tooltip crosshair positioning | Medium | Low | Follow existing chart hover patterns |
| Spring physics feel inconsistent | Low | Low | Use existing springs.default config |

## Next Steps

1. Run `/speckit.tasks` to generate task breakdown
2. Implement in priority order: AreaChart (P1), ScaleIn (P2), SlideIn (P2)
3. Unskip existing TDD tests as components are implemented
4. Run accessibility audits before PR
