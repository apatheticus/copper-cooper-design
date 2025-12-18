# Research: Card Parallax Effects

**Feature**: 004-card-parallax-effects
**Date**: 2025-12-12
**Status**: Complete
**Skill Governance**: animation-designer Claude Skill (per Constitution II. Animation Standards)

## Research Summary

This feature leverages existing components that already implement the animation-designer skill's recommended patterns. Research validates skill compliance and identifies optimal configuration.

> **Constitution II. Animation Standards**: "Claude Skills for motion animations should govern decisions relating to animation performance, UX guidelines, and component patterns across all feature specs."

## R1: ParallaxLayer Component Analysis (Skill Validation)

### Decision

Use the existing `ParallaxLayer` component from `src/components/animations/ParallaxLayer.tsx` without modification.

### Skill Compliance Check

| Skill Requirement | ParallaxLayer Implementation | Status |
|-------------------|------------------------------|--------|
| **Parallax Pattern** (`useScroll` + `useTransform`) | Uses `useScroll({ target, offset })` and `useTransform` | ✅ Compliant |
| **Performance** (transform-only) | Applies `y` transform via `style={{ y }}` | ✅ Compliant |
| **Accessibility** (`useReducedMotion`) | Checks `useReducedMotion()` and bypasses animation | ✅ Compliant |
| **Easing** (none for scroll-linked) | Direct scroll-to-transform mapping | ✅ Compliant |

### Skill Pattern Match

**animation-designer Skill Reference** (Scroll Animations → Parallax Effect):

```typescript
// Skill-recommended pattern
const { scrollY } = useScroll()
const y = useTransform(scrollY, [0, 500], [0, 150])
```

**ParallaxLayer Implementation** (lines 51-60):

```typescript
// Existing component follows skill pattern
const { scrollYProgress } = useScroll({
  target: ref,
  offset: ['start end', 'end start'],
})
const yTransform = useTransform(scrollYProgress, [0, 1], [-offset, offset])
```

**Assessment**: ParallaxLayer correctly implements the skill's recommended pattern with per-element targeting.

### Component Interface

```typescript
interface ParallaxLayerProps {
  children: ReactNode
  speed?: number        // Default: 0.5, we'll use 0.15
  axis?: 'y' | 'x' | 'both'  // Default: 'y'
  className?: string
}
```

### Alternatives Considered (Skill-Informed Rejection)

| Alternative | Skill-Based Rejection Reason |
|-------------|------------------------------|
| Create new parallax wrapper | Skill pattern already implemented in ParallaxLayer |
| Use raw Framer Motion hooks | ParallaxLayer encapsulates skill pattern correctly |
| CSS-only parallax | **Violates skill**: "Framer Motion is the ONLY permitted animation library" |

## R2: Optimal Parallax Speed (Skill-Informed)

### Decision

Use `speed={0.15}` for all target cards.

### Skill Reference

**animation-designer** (Parallax Effect example):

```typescript
const y = useTransform(scrollY, [0, 500], [0, 150])
// Ratio: 150/500 = 0.3 (30% of scroll distance)
```

### Rationale

- Skill example uses ~0.3 ratio for dramatic effect
- FR-009 specifies range of 0.1 to 0.3
- We use 0.15 (half of skill example) for **subtle** card effect
- Prevents disorientation while maintaining visual interest

### Speed Calibration

| Speed | Movement | Skill Assessment |
|-------|----------|------------------|
| 0.1 | 10px | Below perceptual threshold |
| **0.15** | **15px** | **Optimal: noticeable but not distracting** |
| 0.2 | 20px | Approaching skill example intensity |
| 0.3 | 30px | Matches skill example (too aggressive for cards) |

## R3: Target Section Card Identification

### Decision

Apply ParallaxLayer to grid children within each target section.

### Skill Pattern Application

**animation-designer** (Scroll-Triggered Animation):

```typescript
// Skill shows wrapper pattern for scroll-linked animation
<motion.div ref={ref} style={{ opacity, y }}>
  {children}
</motion.div>
```

**Application**: Each card wrapped individually creates layered depth effect.

### Card Count Estimate

| Section | Estimated Cards |
|---------|-----------------|
| Type System | 3 (font families) |
| Spacing & Layout | 8-12 (tokens, shadows, radii) |
| Progress & Loading | 4-6 (progress variants) |
| Gradient Borders | 3-4 (border demos) |
| Continuous Animations | 4-6 (animation demos) |
| **Total** | **~22-31 cards** |

## R4: Performance Considerations (Skill-Governed)

### Decision

No additional optimization needed - ParallaxLayer follows skill performance guidelines.

### Skill Performance Rules Applied

**animation-designer** (Animation Best Practices → Performance):

```typescript
// ✅ Good: Animate transform and opacity (GPU accelerated)
<motion.div animate={{ x: 100, opacity: 0.5 }} />

// ❌ Bad: Animate width, height (triggers layout)
<motion.div animate={{ width: '100%', height: '200px' }} />
```

### ParallaxLayer Compliance

| Skill Rule | Implementation | Status |
|------------|----------------|--------|
| Transform-only | `style={{ y: yTransform }}` | ✅ GPU accelerated |
| No layout properties | No width/height/top/left animation | ✅ No layout thrashing |
| Overflow handling | `overflow-hidden` on wrapper | ✅ Content contained |

### Performance Budget

- 20-30 parallax elements well within acceptable range
- Each `useScroll` optimized by Framer Motion internally
- SC-003 (60fps on mid-range devices) achievable per skill guidelines

## R5: Accessibility Verification (Skill Pattern)

### Decision

No additional accessibility work required - ParallaxLayer implements skill pattern.

### Skill Accessibility Pattern

**animation-designer** (Reduce Motion - Accessibility):

```typescript
import { useReducedMotion } from 'framer-motion'

const shouldReduceMotion = useReducedMotion()

// Disable animation when prefers-reduced-motion is enabled
transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
```

### ParallaxLayer Implementation (lines 62-69)

```typescript
const prefersReducedMotion = useReducedMotion()

if (prefersReducedMotion) {
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
```

**Assessment**: Component correctly implements skill's accessibility pattern by completely bypassing animation when `prefers-reduced-motion` is enabled.

## Conclusion

All research items resolved with **full skill compliance**. The existing ParallaxLayer component correctly implements all animation-designer skill patterns for:

- Parallax implementation (`useScroll` + `useTransform`)
- Performance (transform-only animation)
- Accessibility (`useReducedMotion` bypass)

### Summary Table

| Research Item | Decision | Skill Compliance | Confidence |
|---------------|----------|------------------|------------|
| R1: Component Selection | Use existing ParallaxLayer | ✅ Full | High |
| R2: Speed Value | 0.15 (15px movement) | ✅ Within skill ratio | High |
| R3: Wrapping Strategy | Individual cards within grids | ✅ Follows skill wrapper pattern | High |
| R4: Performance | No optimization needed | ✅ Transform-only per skill | High |
| R5: Accessibility | Built-in support sufficient | ✅ Skill pattern implemented | High |

### Skill Governance Documentation

This research document validates that all implementation decisions align with the **animation-designer** Claude Skill as required by Constitution II. Animation Standards.
