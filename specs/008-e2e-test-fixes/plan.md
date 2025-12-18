# Implementation Plan: E2E Test Selector and Visibility Fixes

**Branch**: `008-e2e-test-fixes` | **Date**: 2025-12-15 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/008-e2e-test-fixes/spec.md`

## Summary

Fix 84 failing E2E tests (54% failure rate) by updating test selectors to match actual UI behavior and adding aria-labels to navigation elements for WCAG compliance. Primary approach is "fix tests" with minimal UI changes limited to accessibility improvements.

**Technical Approach**:
1. Update Playwright test selectors to use exact match, scoped locators, and accessible name filters
2. Fix URL/title pattern assertions to match actual application values
3. Add aria-labels to navigation components (accessibility exception)
4. Resolve Lenis smooth scroll body visibility detection issues

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode enabled)
**Primary Dependencies**: Playwright (E2E testing), React 19, Framer Motion, Lenis
**Storage**: N/A (no data storage changes)
**Testing**: Playwright E2E tests (`npm run test:e2e`)
**Target Platform**: Web (Chromium browser via Playwright)
**Project Type**: Web application (React + Vite)
**Performance Goals**: All tests complete within 10s timeout per interaction
**Constraints**: Minimize UI changes; tests should match existing UI behavior
**Scale/Scope**: 84 failing tests across 4 test files (animations, charts, navigation, ui-components)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Design System Fidelity | PASS | No visual changes; test fixes only |
| II. Animation Standards | PASS | No animation changes; test selectors updated |
| III. Accessibility First | PASS | Adding aria-labels improves WCAG compliance |
| IV. TypeScript Strictness | PASS | All test code remains TypeScript |
| V. Component Reusability | PASS | Navigation aria-labels improve component portability |
| VI. Theme Support | PASS | Theme toggle tests fixed; no theme logic changes |
| VII. Performance | PASS | No performance-impacting changes |

**Gate Result**: PASS - All principles satisfied. FR-013 (aria-labels) actively improves accessibility compliance.

## Project Structure

### Documentation (this feature)

```text
specs/008-e2e-test-fixes/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output (minimal - test selectors only)
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (test selector patterns)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
tests/e2e/journeys/
├── animations.spec.ts   # Update selectors for strict mode compliance
├── charts.spec.ts       # Update chart element selectors
├── navigation.spec.ts   # Update URL patterns, navigation selectors
└── ui-components.spec.ts # Update button/component selectors

src/components/
├── layout/
│   ├── Navbar.tsx       # Add aria-label="Main navigation"
│   └── Sidebar.tsx      # Add aria-label="Sidebar navigation"
└── ui/
    └── [no changes expected]
```

**Structure Decision**: Existing web application structure. Changes limited to:
- `tests/e2e/journeys/*.spec.ts` - Test selector updates
- `src/components/layout/*.tsx` - Aria-label additions for navigation

## Complexity Tracking

> No violations requiring justification. All changes align with constitution principles.

| Aspect | Assessment |
|--------|------------|
| Code Churn | Low - Selector string changes, aria-label attributes |
| Risk | Low - Tests verify existing behavior, no logic changes |
| Dependencies | None new - Using existing Playwright patterns |
