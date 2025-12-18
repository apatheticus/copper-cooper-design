# Quickstart: Page Background Glow Effect

**Feature**: 002-page-background
**Date**: 2025-12-11

## Prerequisites

- Node.js v18+ installed
- Project dependencies installed (`npm install`)
- Development server running (`npm run dev`)

## Validation Steps

### 1. Visual Comparison (Dark Mode)

1. Open http://localhost:5173/style-guide in browser
2. Ensure dark mode is active (toggle if needed)
3. Compare against reference screenshot or `ref/style/index.html`

**Expected**: Warm copper/orange glow visible in upper-left area, transitioning smoothly to dark background

### 2. Visual Comparison (Light Mode)

1. Toggle to light mode using theme button
2. Observe background glow intensity

**Expected**: Glow effect is subtle (approximately 30% opacity)

### 3. Scroll Behavior

1. Scroll down the StyleGuidePage
2. Observe background glow position

**Expected**: Glow remains fixed in viewport (does not scroll with content)

### 4. Interactive Elements

1. Click various buttons, links, and interactive elements on the page
2. Verify all interactions work correctly

**Expected**: All clicks register; background does not block pointer events

### 5. Theme Toggle Transition

1. Toggle theme multiple times
2. Observe opacity transition

**Expected**: Smooth opacity transition (~300ms) when switching themes

### 6. Responsive Check

1. Resize browser to mobile width (320px)
2. Verify glow is still visible

**Expected**: Glow effect scales proportionally, remains visible on mobile

## Quality Gates

- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` completes successfully
- [ ] Dark mode visual match with reference
- [ ] Light mode visual match with reference
- [ ] Scroll behavior correct (fixed position)
- [ ] All interactive elements clickable
- [ ] Theme transition smooth

## Troubleshooting

### Glow not visible
- Check that the overlay div has `position: fixed` and `z-index: -1`
- Verify the base background is `bg-black` not `bg-brand-slate`

### Glow blocking clicks
- Ensure `pointer-events: none` is applied to overlay div
- Check z-index is negative (`-z-10` or `z-[-1]`)

### No theme transition
- Verify `transition-opacity duration-300` classes are present
- Check theme state is correctly accessed from `useThemeContext()`
