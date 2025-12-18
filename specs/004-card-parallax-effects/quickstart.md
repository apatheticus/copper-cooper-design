# Quickstart: Card Parallax Effects

**Feature**: 004-card-parallax-effects
**Estimated Time**: 1-2 hours
**Difficulty**: Low
**Skill Governance**: animation-designer Claude Skill (per Constitution II. Animation Standards)

## Skill Pattern Reference

> **Constitution II. Animation Standards**: "Claude Skills for motion animations should govern decisions relating to animation performance, UX guidelines, and component patterns across all feature specs."

This implementation follows the **animation-designer** skill's recommended patterns:

| Skill Pattern | Application | Source |
|---------------|-------------|--------|
| Parallax Effect | `useScroll` + `useTransform` hooks | Skill: "Scroll Animations → Parallax Effect" |
| Performance | Transform-only animation (GPU accelerated) | Skill: "Animation Best Practices → Performance" |
| Accessibility | `useReducedMotion` bypass | Skill: "Animation Best Practices → Reduce Motion" |
| Easing | None (scroll-linked follows scroll 1:1) | Skill: "Easing" section |

## Prerequisites

- [ ] Feature branch `004-card-parallax-effects` checked out
- [ ] `npm install` completed
- [ ] Dev server running (`npm run dev`)
- [ ] Familiar with StyleGuidePage.tsx structure

## Implementation Steps

### Step 1: Add ParallaxLayer Import

In `src/pages/StyleGuidePage.tsx`, add the import:

```typescript
import { ParallaxLayer } from '@/components/animations'
```

### Step 2: Identify Target Sections

Locate these five sections in StyleGuidePage.tsx:

| Section | Approximate Line | Search Pattern |
|---------|------------------|----------------|
| Type System | ~425 | `id="typography"` or "Type System" heading |
| Spacing & Layout | ~470 | `id="spacing"` or "Spacing & Layout" heading |
| Progress & Loading | ~1084 | `id="loading"` or "Progress & Loading" heading |
| Gradient Borders | ~1181 | `id="borders"` or "Gradient Borders" heading |
| Continuous Animations | ~1248 | `id="animations"` (within borders section) or "Continuous Animations" heading |

### Step 3: Wrap Cards with ParallaxLayer

For each card in the target sections, wrap with ParallaxLayer:

```tsx
// Before
<div className="bg-white/5 rounded-xl p-6">
  {/* Card content */}
</div>

// After
<ParallaxLayer speed={0.15}>
  <div className="bg-white/5 rounded-xl p-6">
    {/* Card content */}
  </div>
</ParallaxLayer>
```

### Step 4: Test Each Section

After wrapping each section:

1. Scroll through the section slowly
2. Verify cards move slightly relative to background
3. Verify cards don't clip or overflow

### Step 5: Test Accessibility

1. Enable "Reduce motion" in OS settings:
   - **Windows**: Settings → Accessibility → Visual effects → Animation effects OFF
   - **macOS**: System Preferences → Accessibility → Display → Reduce motion ON
2. Reload the page
3. Verify NO parallax motion occurs

### Step 6: Verify Success Criteria

| Criterion | How to Verify |
|-----------|---------------|
| SC-001: 100% coverage | All cards in 5 sections have parallax |
| SC-002: Reduced motion | Enable OS setting, verify no motion |
| SC-003: Smooth performance | No jank during scroll |
| SC-004: Bundle size | Run `npm run build`, check output |
| SC-005: No overflow | Cards stay within section bounds |
| SC-006: Interactivity | Click any buttons/links on cards |

## Code Pattern Reference

### Typical Grid Section Pattern

```tsx
{/* Section with parallax cards */}
<section id="typography" className="py-20">
  <div className="container mx-auto px-6">
    <h2>Type System</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <ParallaxLayer speed={0.15}>
        <Card>Font Family 1</Card>
      </ParallaxLayer>
      <ParallaxLayer speed={0.15}>
        <Card>Font Family 2</Card>
      </ParallaxLayer>
      <ParallaxLayer speed={0.15}>
        <Card>Font Family 3</Card>
      </ParallaxLayer>
    </div>
  </div>
</section>
```

### Notes on Speed Value (Skill-Informed)

**animation-designer Skill Reference** (Parallax Effect example):

```typescript
const y = useTransform(scrollY, [0, 500], [0, 150])
// Ratio: 150/500 = 0.3 (30% of scroll distance)
```

**Our Decision**: Use `speed={0.15}` (half of skill example) for subtle card effect:

- Skill example uses ~0.3 ratio for dramatic effect
- We use 0.15 (15px movement) for subtlety
- Prevents disorientation while maintaining visual interest
- Do NOT vary speed between cards (per spec: consistent effect)

## Validation Checklist (Skill-Aligned)

Before marking complete:

### Functional Verification

- [ ] All 5 target sections have parallax cards
- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` succeeds

### Skill Compliance Verification

- [ ] Parallax uses `useScroll` + `useTransform` (per skill pattern)
- [ ] Only `transform`/`opacity` animated (per skill performance)
- [ ] `useReducedMotion` disables all parallax (per skill accessibility)
- [ ] 60fps maintained during scroll (per skill/Constitution VII)
- [ ] No layout-triggering properties animated (per skill "❌ Bad" examples)

### UX Verification

- [ ] Performance is smooth (no frame drops)
- [ ] All interactive elements still work

## Troubleshooting

### Cards Clipping/Overflow

ParallaxLayer has `overflow: hidden`. If cards clip:

```tsx
<ParallaxLayer speed={0.15} className="overflow-visible">
  <Card>...</Card>
</ParallaxLayer>
```

### Parallax Not Visible

- Verify import is correct
- Check speed is not 0
- Ensure `prefers-reduced-motion` is OFF

### Performance Issues

- Reduce number of parallax elements if needed
- Verify only target sections have parallax (not entire page)

## Files Modified

| File | Changes |
|------|---------|
| `src/pages/StyleGuidePage.tsx` | Add import, wrap ~20-30 cards with ParallaxLayer |

## Completion

When all validation checks pass:

1. Run `/speckit.tasks` to generate task list
2. Commit changes with message: `feat: add parallax effects to style guide cards`
