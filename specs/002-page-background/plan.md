# Implementation Plan: Page Background Glow Effect

**Branch**: `002-page-background` | **Date**: 2025-12-11 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-page-background/spec.md`

## Summary

Add an atmospheric radial gradient glow effect to the StyleGuidePage background matching the reference design (`ref/style/index.html`). The effect features warm copper tones in the upper-left area with navy/slate depth, remaining fixed during scroll and adjusting opacity based on theme.

**Technical Approach**: Add a fixed-position overlay element with CSS radial gradients using design token colors, implementing theme-aware opacity through conditional className.

## Technical Context

**Language/Version**: TypeScript 5.x with React 19
**Primary Dependencies**: React, Tailwind CSS v3
**Storage**: N/A (UI-only feature)
**Testing**: Visual comparison with reference, manual theme toggle verification
**Target Platform**: Web browsers (Chrome, Firefox, Safari, Edge)
**Project Type**: Web application (frontend)
**Performance Goals**: 60fps scrolling, no layout shifts, instant render
**Constraints**: Must not block pointer events, must work in both themes
**Scale/Scope**: Single page modification

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Design System Fidelity | ✅ Pass | Uses brand palette colors (copper, navy, slate) from tokens |
| II. Animation Standards | ✅ Pass | Theme transition uses CSS transitions; no Framer Motion needed for static gradient |
| III. Accessibility First | ✅ Pass | Background is decorative, non-interactive (pointer-events: none) |
| IV. TypeScript Strictness | ✅ Pass | No new types needed; inline styles typed automatically |
| V. Component Reusability | ✅ Pass | Implementation in StyleGuidePage; can extract to component if reused |
| VI. Theme Support | ✅ Pass | Opacity varies by theme (0.8 dark, 0.3 light) |
| VII. Performance | ✅ Pass | Fixed position, GPU-accelerated opacity, no layout triggers |

**Gate Result**: PASS - No violations. Proceed to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/002-page-background/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── quickstart.md        # Phase 1 output (validation steps)
└── checklists/
    └── requirements.md  # Spec quality checklist
```

### Source Code (repository root)

```text
src/
└── pages/
    └── StyleGuidePage.tsx    # PRIMARY: Add background glow overlay element
```

**Structure Decision**: Minimal change - add inline background element to StyleGuidePage.tsx. No new components or files needed for this scope.

## Complexity Tracking

> No violations - complexity tracking not required.

## Implementation Approach

### Reference Analysis

From `ref/style/assets/css/base.css` lines 74-91:

```css
body::before {
    content: '';
    position: fixed;
    inset: 0;
    background:
        radial-gradient(ellipse 100% 60% at 0% 0%, var(--brand-slate-glow), transparent 50%),
        radial-gradient(ellipse 80% 50% at 100% 0%, var(--brand-navy-glow), transparent 50%),
        radial-gradient(ellipse 60% 40% at 100% 100%, var(--brand-copper-glow), transparent 50%);
    pointer-events: none;
    z-index: -1;
    opacity: 0.8;
    transition: opacity 300ms ease-out;
}

[data-theme="light"] body::before {
    opacity: 0.3;
}
```

### Glow Color Values (from design-tokens.css)

| Token | Value | Usage |
|-------|-------|-------|
| `--brand-copper-glow` | `rgba(105, 68, 37, 0.4)` | Bottom-right warm glow |
| `--brand-navy-glow` | `rgba(38, 54, 67, 0.4)` | Top-right depth |
| `--brand-slate-glow` | `rgba(29, 36, 41, 0.5)` | Top-left ambient |

### React Implementation

1. **Change base background** from `bg-brand-slate` (#1D2429) to `bg-black` (#000000) in dark mode
2. **Add fixed overlay div** as first child inside page wrapper:
   - `position: fixed`, `inset: 0`
   - `pointer-events: none`, `z-index: -1`
   - CSS radial gradients matching reference
   - Theme-aware opacity (0.8 dark, 0.3 light)
3. **Use inline style** for gradient (complex radial-gradient not expressible in Tailwind utilities)

### Code Example

```tsx
{/* Background Glow Overlay */}
<div
  className={cn(
    'fixed inset-0 pointer-events-none -z-10 transition-opacity duration-300',
    theme === 'dark' ? 'opacity-80' : 'opacity-30'
  )}
  style={{
    background: `
      radial-gradient(ellipse 100% 60% at 0% 0%, rgba(29, 36, 41, 0.5), transparent 50%),
      radial-gradient(ellipse 80% 50% at 100% 0%, rgba(38, 54, 67, 0.4), transparent 50%),
      radial-gradient(ellipse 60% 40% at 100% 100%, rgba(105, 68, 37, 0.4), transparent 50%)
    `,
  }}
  aria-hidden="true"
/>
```

### Key Changes

| File | Change |
|------|--------|
| `src/pages/StyleGuidePage.tsx` | Add background glow overlay div, change base bg to black |
