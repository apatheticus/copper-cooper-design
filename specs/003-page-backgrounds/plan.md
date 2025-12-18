# Implementation Plan: Themed Static Page Backgrounds

**Branch**: `003-page-backgrounds` | **Date**: 2025-12-11 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/003-page-backgrounds/spec.md`

## Summary

Implement themed, static (viewport-fixed) gradient backgrounds for Landing, Style Guide, and Dashboard pages. Dark mode features a deep charcoal base with copper/bronze glow in the upper-right; light mode features a soft cream base with diffused peachy-copper and grayish-blue blurs. The background uses CSS `position: fixed` and Framer Motion for smooth theme transitions.

## Technical Context

**Language/Version**: TypeScript (React 19)
**Primary Dependencies**: React, Tailwind CSS, Framer Motion
**Storage**: N/A
**Testing**: Visual comparison against reference images
**Target Platform**: Web (modern browsers)
**Project Type**: Web application (frontend only)
**Performance Goals**: 60fps during scroll, smooth theme transitions
**Constraints**: <300ms theme transition duration, CSS transform/opacity only for animations
**Scale/Scope**: 3 pages (Landing, StyleGuidePage, DashboardPage)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Design System Fidelity | PASS | Using brand tokens (copper #694425, slate #1D2429, warm palette) |
| II. Animation Standards | PASS | Framer Motion for transitions, durations.slow (300ms), easings.glass |
| III. Accessibility First | PASS | useReducedMotion hook for transition disabling |
| IV. TypeScript Strictness | PASS | Typed component props, explicit return types |
| V. Component Reusability | PASS | Single PageBackground component, props-based configuration |
| VI. Theme Support | PASS | CSS variables via data-theme, ThemeContext integration |
| VII. Performance | PASS | opacity-only animation, GPU-accelerated, position: fixed |

**All gates PASS. Proceeding with implementation.**

## Project Structure

### Documentation (this feature)

```text
specs/003-page-backgrounds/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output (minimal for CSS feature)
├── quickstart.md        # Phase 1 output
└── checklists/
    └── requirements.md  # Validation checklist
```

### Source Code (repository root)

```text
src/
├── components/
│   └── layout/
│       ├── PageBackground.tsx    # NEW: Reusable background component
│       └── index.ts              # UPDATE: Export PageBackground
├── pages/
│   ├── Landing.tsx               # UPDATE: Add PageBackground
│   ├── StyleGuidePage.tsx        # UPDATE: Add PageBackground
│   └── DashboardPage.tsx         # UPDATE: Add PageBackground
├── lib/
│   └── motionVariants.ts         # EXISTING: Use durations.slow, easings.glass
├── hooks/
│   └── useReducedMotion.ts       # EXISTING: For accessibility
├── context/
│   └── ThemeContext.tsx          # EXISTING: For theme detection
└── styles/
    └── index.css                 # UPDATE: Add CSS variables for gradient colors
```

**Structure Decision**: Frontend-only web application. New component placed in `src/components/layout/` since it's a page-level layout element (like Container, Navbar). Pages updated to include the background wrapper.

## Complexity Tracking

> No violations. Implementation uses existing patterns and stays within constitution bounds.

| Item | Justification |
|------|---------------|
| Single new component | PageBackground is the only new file needed |
| CSS-first approach | Gradients via CSS, transitions via Framer Motion opacity |
| Existing hooks | useReducedMotion already available |

## Post-Design Constitution Re-Check

*Re-evaluated after Phase 1 design completion.*

| Principle | Status | Verification |
|-----------|--------|--------------|
| I. Design System Fidelity | PASS | Using brand-slate, warm palette, copper tokens from tailwind.config.ts |
| II. Animation Standards | PASS | Framer Motion opacity animation, durations.slow, easings.glass |
| III. Accessibility First | PASS | useReducedMotion integration, aria-hidden on background |
| IV. TypeScript Strictness | PASS | PageBackgroundProps interface, explicit JSX.Element return |
| V. Component Reusability | PASS | Single component, className prop for customization |
| VI. Theme Support | PASS | data-theme CSS variables, ThemeContext consumption |
| VII. Performance | PASS | opacity-only animation, fixed positioning, no layout triggers |

**All gates PASS post-design. Ready for task generation.**

## Generated Artifacts

| Artifact | Path | Status |
|----------|------|--------|
| Implementation Plan | `specs/003-page-backgrounds/plan.md` | Complete |
| Research Document | `specs/003-page-backgrounds/research.md` | Complete |
| Data Model | `specs/003-page-backgrounds/data-model.md` | Complete |
| Quickstart Guide | `specs/003-page-backgrounds/quickstart.md` | Complete |
| Component Contract | `specs/003-page-backgrounds/contracts/PageBackground.types.ts` | Complete |
| Requirements Checklist | `specs/003-page-backgrounds/checklists/requirements.md` | Complete |
