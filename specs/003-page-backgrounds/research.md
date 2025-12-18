# Research: Themed Static Page Backgrounds

**Feature**: 003-page-backgrounds
**Date**: 2025-12-11

## R1: Fixed Background Implementation Pattern

**Decision**: Use CSS `position: fixed` with `inset: 0` for viewport-locked backgrounds.

**Rationale**:
- Standard CSS approach for backgrounds that don't scroll with content
- Hardware-accelerated, no JavaScript required for scroll behavior
- Works across all modern browsers without polyfills
- `pointer-events: none` ensures clicks pass through to content

**Alternatives Considered**:
- `background-attachment: fixed` - Less reliable on mobile Safari, limited to body element
- JavaScript scroll sync - Unnecessary complexity, worse performance
- `position: sticky` - Doesn't provide true viewport-fixed behavior

## R2: Gradient Implementation for Theme-Specific Backgrounds

**Decision**: Use multiple radial gradients with CSS custom properties for theme-aware colors.

**Rationale**:
- CSS radial gradients can create the soft, diffused glow effects seen in reference images
- Multiple overlapping gradients achieve the multi-color blur aesthetic
- CSS custom properties enable instant theme switching via `data-theme` selector
- No image assets required, reducing bundle size and enabling dynamic theming

**Dark Mode Gradients** (from `landing-dark.jpg` analysis):
- Base: Deep charcoal (`#1D2429` / brand-slate)
- Primary glow: Copper/bronze (`#694425` with 30-40% opacity) positioned upper-right
- Radius: ~50-60% of viewport for soft diffusion

**Light Mode Gradients** (from `landing-light.jpg` analysis):
- Base: Warm cream (`#FBF8F4` / warm-50)
- Primary glow: Peachy-copper (`#C9A07D` with 20-30% opacity) positioned center-right
- Secondary glow: Grayish-blue (`#99A8B6` with 15-20% opacity) positioned upper area
- Radius: ~40-50% of viewport for misty effect

**Alternatives Considered**:
- Pre-rendered image backgrounds - Larger bundle, harder to theme switch
- Canvas/WebGL gradients - Over-engineered for static effect
- SVG gradients - More complex, no significant benefit

## R3: Theme Transition Animation

**Decision**: Use Framer Motion `AnimatePresence` with opacity crossfade for theme transitions.

**Rationale**:
- Constitution mandates Framer Motion for all animations (Principle II)
- Opacity-only animation is GPU-accelerated (Principle VII)
- `durations.slow` (300ms) provides smooth but not sluggish transition
- Existing `easings.glass` curve matches design system aesthetic
- `useReducedMotion` hook already available for accessibility compliance

**Implementation Pattern**:
```tsx
// Render both backgrounds, animate opacity based on theme
<motion.div
  className="dark-background"
  animate={{ opacity: theme === 'dark' ? 1 : 0 }}
  transition={{ duration: reducedMotion ? 0 : 0.3, ease: easings.glass }}
/>
<motion.div
  className="light-background"
  animate={{ opacity: theme === 'light' ? 1 : 0 }}
  transition={{ duration: reducedMotion ? 0 : 0.3, ease: easings.glass }}
/>
```

**Alternatives Considered**:
- CSS transitions - Would work, but constitution requires Framer Motion
- Single element with CSS variable animation - CSS variables aren't animatable for gradients
- Keyframe animations - More complex setup for same result

## R4: Component Architecture

**Decision**: Single `PageBackground` component in `src/components/layout/` with theme-aware rendering.

**Rationale**:
- Constitution Principle V requires components be self-contained and reusable
- Layout directory is appropriate since this is a page-level structural element
- Props-based configuration keeps component flexible
- Wrapper pattern allows pages to simply include `<PageBackground />` at top

**Component API**:
```tsx
interface PageBackgroundProps {
  /** Optional custom className for the container */
  className?: string
}

// Usage in pages
function Landing() {
  return (
    <>
      <PageBackground />
      <div className="relative z-10">
        {/* Page content */}
      </div>
    </>
  )
}
```

**Alternatives Considered**:
- Global CSS on body - Less flexible, harder to scope to specific pages
- Higher-order component - Over-engineered for simple inclusion
- Context-based injection - Unnecessary abstraction

## R5: CSS Custom Properties for Gradient Colors

**Decision**: Define gradient color tokens as CSS custom properties in `src/styles/index.css`.

**Rationale**:
- Enables theme switching via `data-theme` attribute without JavaScript
- Aligns with Constitution Principle VI: Theme Support
- Keeps color definitions centralized and maintainable
- Allows easy adjustment of gradient colors during visual QA

**Token Structure**:
```css
:root, [data-theme="dark"] {
  --bg-gradient-base: #1D2429;
  --bg-gradient-glow-1: rgba(105, 68, 37, 0.35);
  --bg-gradient-glow-2: rgba(105, 68, 37, 0.15);
}

[data-theme="light"] {
  --bg-gradient-base: #FBF8F4;
  --bg-gradient-glow-1: rgba(201, 160, 125, 0.25);
  --bg-gradient-glow-2: rgba(153, 168, 182, 0.18);
}
```

**Alternatives Considered**:
- Tailwind arbitrary values - Less readable, harder to adjust
- Separate CSS files per theme - More files to maintain
- JavaScript-based color switching - Slower, unnecessary

## R6: Z-Index Strategy

**Decision**: Background at `z-index: 0`, page content at `z-index: 10`.

**Rationale**:
- Ensures content always renders above background
- Leaves room for intermediate layers if needed (z-1 through z-9)
- Standard Tailwind utility classes (`z-0`, `z-10`) available
- Simple mental model: background = 0, content = 10+

## R7: Responsive Scaling

**Decision**: Use viewport percentage units for gradient sizing, same gradient at all breakpoints.

**Rationale**:
- Reference images show same aesthetic at all sizes
- Percentage-based radii (`50vw`, `40vh`) scale naturally
- No need for breakpoint-specific adjustments
- Simpler implementation, consistent experience

**Alternatives Considered**:
- Media queries for different gradient sizes - Over-optimization, no visual benefit
- Mobile-specific gradient positions - Reference images don't indicate this need

## Summary

| Research Item | Decision | Key Benefit |
|--------------|----------|-------------|
| R1 | position: fixed | True viewport-locked behavior |
| R2 | CSS radial gradients | Theme-aware, no assets needed |
| R3 | Framer Motion opacity | Constitution compliance, accessibility |
| R4 | PageBackground component | Reusable, props-based |
| R5 | CSS custom properties | Instant theme switching |
| R6 | z-index 0/10 split | Clear layer separation |
| R7 | Viewport percentages | Natural responsive scaling |

All NEEDS CLARIFICATION items resolved. Proceeding to Phase 1.
