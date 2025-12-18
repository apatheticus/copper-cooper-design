# Research: Page Background Glow Effect

**Feature**: 002-page-background
**Date**: 2025-12-11

## Research Tasks

### R1: Reference Implementation Analysis

**Task**: Analyze the reference style guide's background implementation

**Findings**:
- Reference uses `body::before` pseudo-element with fixed positioning
- Three layered radial gradients create the atmospheric effect
- Glow colors defined as CSS custom properties with rgba values
- Theme-aware opacity: 0.8 (dark mode), 0.3 (light mode)
- Transition duration: 300ms with ease-out easing

**Decision**: Replicate using a fixed-position React div element with inline gradient styles

**Rationale**: React doesn't support pseudo-elements directly; a div achieves the same visual result with full React/theme integration

**Alternatives Considered**:
1. Global CSS with `::before` - Rejected: harder to integrate with React theme context
2. CSS-in-JS library - Rejected: not in project stack per constitution

### R2: Gradient Positioning

**Task**: Determine correct gradient placement for visual match

**Findings**:
- Top-left (0% 0%): Slate glow - ambient light source
- Top-right (100% 0%): Navy glow - depth/shadow
- Bottom-right (100% 100%): Copper glow - warm accent

**Decision**: Use exact reference gradient positions and ellipse sizes

**Rationale**: Visual fidelity requirement (FR-001) demands pixel-perfect match

### R3: Performance Considerations

**Task**: Ensure gradient doesn't impact scroll performance

**Findings**:
- Fixed positioning removes element from document flow
- `pointer-events: none` prevents interaction layer overhead
- CSS gradients are GPU-accelerated
- Single element, no repaints during scroll

**Decision**: Implementation is performant by design; no additional optimizations needed

**Rationale**: Follows Constitution Principle VII (Performance) guidelines

### R4: Theme Integration

**Task**: Determine best approach for theme-aware opacity

**Findings**:
- Current StyleGuidePage uses `useThemeContext()` for theme state
- Conditional className with Tailwind opacity utilities works cleanly
- CSS transition on opacity provides smooth theme toggle

**Decision**: Use conditional className with `opacity-80` (dark) and `opacity-30` (light)

**Rationale**: Leverages existing theme infrastructure, no new dependencies

## Summary

All technical unknowns resolved. Implementation is straightforward:
- Single div element with fixed positioning
- Inline style for complex gradient (not expressible in Tailwind)
- Tailwind utilities for positioning, pointer-events, z-index, opacity, transition
- Theme-aware via existing `useThemeContext()` hook
