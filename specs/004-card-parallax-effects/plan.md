# Implementation Plan: Card Parallax Effects

**Branch**: `004-card-parallax-effects` | **Date**: 2025-12-12 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/004-card-parallax-effects/spec.md`
**Skill Guidance**: `animation-designer` Claude Skill (per Constitution II. Animation Standards)

## Summary

Add subtle scroll-based parallax effects to cards in five specific StyleGuidePage sections (Type System, Spacing & Layout, Progress & Loading, Gradient Borders, Continuous Animations) using Framer Motion's scroll animation pattern. The implementation follows the animation-designer skill's parallax guidance and must respect prefers-reduced-motion accessibility settings while maintaining 60fps performance.

## Skill-Informed Architecture

> **Constitution II. Animation Standards**: "Claude Skills for motion animations should govern decisions relating to animation performance, UX guidelines, and component patterns across all feature specs."

The following decisions are directly informed by the **animation-designer** Claude Skill:

### Parallax Implementation Pattern

**Skill Reference**: "Scroll Animations → Parallax Effect"

```typescript
// animation-designer recommended pattern
import { motion, useScroll, useTransform } from 'framer-motion'

const { scrollY } = useScroll()
const y = useTransform(scrollY, [0, 500], [0, 150])
```

**Decision**: Use `useScroll` + `useTransform` hooks (not CSS-based parallax)
**Rationale**: Skill explicitly recommends this Framer Motion pattern for scroll-linked parallax

### Performance Constraints

**Skill Reference**: "Animation Best Practices → Performance"

```typescript
// ✅ Good: Animate transform and opacity (GPU accelerated)
<motion.div animate={{ x: 100, opacity: 0.5 }} />

// ❌ Bad: Animate width, height (triggers layout)
<motion.div animate={{ width: '100%', height: '200px' }} />
```

**Decision**: Use ONLY `transform` (via `y` style prop) for parallax movement
**Rationale**: Skill specifies transform/opacity are GPU-accelerated; layout properties cause jank

### Duration Guidelines

**Skill Reference**: "Animation Best Practices → Duration"

```typescript
// Too fast: < 100ms (feels abrupt)
// Too slow: > 500ms (feels sluggish)
// ✅ Sweet spot: 200-400ms for most UI animations
```

**Decision**: Parallax is continuous (no discrete duration), but any transition smoothing follows 200-400ms range
**Rationale**: Skill defines the perceptual sweet spot for animation timing

### Accessibility Pattern

**Skill Reference**: "Animation Best Practices → Reduce Motion (Accessibility)"

```typescript
import { useReducedMotion } from 'framer-motion'

const shouldReduceMotion = useReducedMotion()

// Disable animation when prefers-reduced-motion is enabled
transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
```

**Decision**: Use Framer Motion's `useReducedMotion` hook to completely disable parallax
**Rationale**: Skill provides exact accessibility pattern; aligns with Constitution III

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode)
**Primary Dependencies**: React 19, Framer Motion (`useScroll`, `useTransform`, `useReducedMotion`)
**Storage**: N/A (client-side visual effect only)
**Testing**: Manual visual testing per skill patterns
**Target Platform**: Web (all modern browsers, desktop and mobile)
**Project Type**: Single React application
**Performance Goals**: 60fps scrolling (per skill: transform-only animation)
**Constraints**: <5KB bundle size increase, transform-only properties
**Scale/Scope**: 5 sections in StyleGuidePage, approximately 15-20 cards total

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Skill Alignment |
|-----------|--------|-----------------|
| I. Design System Fidelity | PASS | Uses existing design system components |
| **II. Animation Standards** | **PASS** | **animation-designer skill governs all motion decisions** |
| III. Accessibility First | PASS | Skill's `useReducedMotion` pattern applied |
| IV. TypeScript Strictness | PASS | All code uses TypeScript with proper typing |
| V. Component Reusability | PASS | Uses existing ParallaxLayer from animations |
| VI. Theme Support | PASS | Parallax is theme-agnostic (visual layer only) |
| VII. Performance | PASS | Skill mandates transform-only (GPU accelerated) |

**Gate Result**: PASS - All principles satisfied with skill governance. Proceed to Phase 0.

## Skill-Informed Technical Decisions

| Decision | Choice | Skill Source | Why Skill Was Followed |
|----------|--------|--------------|------------------------|
| **Animation Library** | Framer Motion | Skill: "Framer Motion Basics" | Constitution II mandates Framer Motion; skill provides patterns |
| **Scroll Hook** | `useScroll` + `useTransform` | Skill: "Parallax Effect" example | Skill shows exact implementation pattern |
| **Animated Property** | `y` transform only | Skill: "Performance → Good example" | Transform is GPU-accelerated per skill |
| **Accessibility** | `useReducedMotion` | Skill: "Reduce Motion (Accessibility)" | Skill provides exact accessibility hook |
| **Easing** | None (scroll-linked) | Skill: "Easing" section | Parallax follows scroll 1:1, no easing needed |
| **Speed Factor** | 0.15 (15px movement) | Skill: offset pattern `[0, 500], [0, 150]` | Subtle ratio prevents disorientation |

## Project Structure

### Documentation (this feature)

```text
specs/004-card-parallax-effects/
├── plan.md              # This file (skill-informed)
├── research.md          # Phase 0 output (skill references)
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output (skill patterns)
├── contracts/           # Phase 1 output (component contract)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── components/
│   └── animations/
│       └── ParallaxLayer.tsx    # Existing component (uses skill patterns)
├── pages/
│   └── StyleGuidePage.tsx        # Target file for modifications
└── lib/
    └── motionVariants.ts         # Shared motion configuration
```

**Structure Decision**: Single project structure. Modifications target `src/pages/StyleGuidePage.tsx` only, leveraging existing `ParallaxLayer` which already implements the skill's parallax pattern.

## Complexity Tracking

No violations to justify. This feature:

- Uses skill-recommended Framer Motion patterns exclusively
- Leverages existing ParallaxLayer (already skill-compliant)
- Modifies a single file (StyleGuidePage.tsx)
- Requires no new abstractions beyond skill patterns

## Implementation Approach (Skill-Guided)

### Technical Strategy

Following the animation-designer skill's "Parallax Effect" pattern:

1. **Verify ParallaxLayer**: Confirm existing component uses `useScroll` + `useTransform` per skill
2. **Wrap Target Cards**: Apply `<ParallaxLayer speed={0.15}>` to cards in 5 sections
3. **Verify Accessibility**: Confirm `useReducedMotion` integration per skill accessibility pattern
4. **Test Performance**: Validate transform-only animation maintains 60fps per skill guidelines

### Skill Pattern Reference

From animation-designer "Scroll Animations → Parallax Effect":

```typescript
import { motion, useScroll, useTransform } from 'framer-motion'

export function ParallaxSection() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  return (
    <div className="relative h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        {/* Content */}
      </motion.div>
    </div>
  )
}
```

**Adaptation for Card Parallax**: Use `scrollYProgress` with `target` ref for per-element parallax (already in ParallaxLayer).

### Key Decisions (All Skill-Informed)

| Decision | Choice | Skill Justification |
|----------|--------|---------------------|
| Parallax Speed | `0.15` | Skill example uses ratio ~0.3 (150/500); we use 0.15 for subtlety |
| Wrapper Approach | Individual cards | Creates layered depth; skill shows wrapper pattern |
| Component | Existing ParallaxLayer | Already implements skill's parallax pattern |
| Property | `y` transform | Skill: "✅ Good: Animate transform" |

## Risk Assessment (Skill-Mitigated)

| Risk | Likelihood | Impact | Skill Mitigation |
|------|------------|--------|------------------|
| Layout jank | Very Low | Medium | Skill mandates transform-only (GPU accelerated) |
| Motion sickness | Low | High | Skill provides `useReducedMotion` pattern |
| Performance degradation | Very Low | Medium | Skill confirms transform doesn't trigger layout |

## Validation Checklist (Skill-Aligned)

- [ ] Parallax uses `useScroll` + `useTransform` (per skill pattern)
- [ ] Only `transform`/`opacity` animated (per skill performance)
- [ ] `useReducedMotion` disables all parallax (per skill accessibility)
- [ ] 60fps maintained during scroll (per skill/Constitution VII)
- [ ] No layout-triggering properties animated (per skill "❌ Bad" examples)
