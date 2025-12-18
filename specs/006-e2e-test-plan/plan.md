# Implementation Plan: End-to-End Test Plan

**Branch**: `006-e2e-test-plan` | **Date**: 2025-12-14 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/006-e2e-test-plan/spec.md`

## Summary

Implement a comprehensive end-to-end test plan for the Copper Cooper React application that provides:

1. Single-command test execution via `npm run e2e`
2. Automated task file generation with severity-classified remediation items
3. Unit, component, integration, and e2e browser test coverage
4. Accessibility gates (axe) and performance monitoring (Lighthouse CI)
5. CI pipeline integration for PR checks and nightly regression runs
6. Comprehensive HTML summary reports styled with Copper Cooper design system

The technical approach uses Vitest + React Testing Library for unit/component/integration tests, Playwright for browser-based e2e tests, axe-core for accessibility scanning, and Lighthouse CI for performance budgets. A custom reporter generates the task output files.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode per constitution)
**Primary Dependencies**: Vitest, @testing-library/react, MSW, Playwright, axe-core, @lhci/cli
**Storage**: File system (tests/e2e/ for task output, tests/artifacts/ for diagnostics)
**Testing**: Vitest (unit/component/integration), Playwright (e2e), axe (a11y), Lighthouse CI (perf)
**Target Platform**: Node.js 18+ (test execution), Chromium (e2e browser)
**Project Type**: Single project with test infrastructure additions
**Performance Goals**: Full test suite <10 min (SC-001), PR checks <5 min (SC-007)
**Constraints**: Must integrate with existing React 19 + Vite + Framer Motion stack
**Scale/Scope**: ~50 components, 3 pages, ~100-150 test cases estimated

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Design System Fidelity | ✅ Pass | Tests validate component rendering matches design tokens |
| II. Animation Standards | ✅ Pass | Tests verify prefers-reduced-motion compliance (FR-016/SC-010) |
| III. Accessibility First | ✅ Pass | axe scans enforce WCAG 2.1 AA (FR-016-019), keyboard nav verified |
| IV. TypeScript Strictness | ✅ Pass | All test files use TypeScript with strict mode |
| V. Component Reusability | ✅ Pass | Test utilities use @/* imports, shared setup patterns |
| VI. Theme Support | ✅ Pass | Tests verify both dark/light themes render correctly |
| VII. Performance | ✅ Pass | Lighthouse CI enforces performance budgets (FR-020-023) |

**Constitution Gate**: PASSED - No violations. Test infrastructure aligns with all principles.

## Project Structure

### Documentation (this feature)

```text
specs/006-e2e-test-plan/
├── plan.md              # This file
├── spec.md              # Feature specification
├── research.md          # Phase 0 output - technology decisions
├── data-model.md        # Phase 1 output - entity definitions
├── quickstart.md        # Phase 1 output - getting started guide
├── contracts/           # Phase 1 output - API contracts
│   └── task-reporter.md # Custom reporter contract
└── checklists/
    └── requirements.md  # Quality checklist
```

### Source Code (repository root)

```text
tests/
├── setup/
│   └── vitest.setup.ts        # Test environment configuration
├── mocks/
│   ├── handlers.ts            # MSW request handlers
│   └── server.ts              # MSW server setup
├── fixtures/
│   └── test-data.ts           # Shared test data builders
├── utils/
│   ├── render.tsx             # Custom render with providers
│   └── task-reporter.ts       # Custom reporter for task file generation
├── unit/
│   └── lib/                   # Tests for src/lib/
├── components/
│   ├── ui/                    # Tests for src/components/ui/
│   ├── charts/                # Tests for src/components/charts/
│   └── animations/            # Tests for src/components/animations/
├── integration/
│   └── pages/                 # Page-level integration tests
├── e2e/
│   ├── journeys/              # Playwright e2e tests
│   └── tasks-YYYYMMDD-##.md   # Generated task files (output)
├── a11y/
│   ├── axe.setup.ts           # axe configuration
│   └── KNOWN_ISSUES.md        # Documented accessibility exceptions
├── perf/
│   └── lighthouserc.json      # Lighthouse CI configuration
├── plan/
│   ├── APP_INVENTORY.md       # Application inventory
│   ├── FORMAL_TEST_PLAN.md    # Master test plan
│   ├── TRACEABILITY_MATRIX.md # Requirements to tests mapping
│   └── TRIAGE_GUIDE.md        # Failure classification guide
├── reports/
│   └── full-test-YYYYMMDD.html # Generated HTML summary reports (output)
└── artifacts/                 # Screenshots, traces, videos, reports
```

**Structure Decision**: Single project structure with dedicated `tests/` directory at repository root. Test code is organized by scope (unit, components, integration, e2e, a11y, perf) with shared utilities and fixtures. Generated task files output to `tests/e2e/`.

## Complexity Tracking

No constitution violations requiring justification. Test infrastructure follows all established patterns.

## Phase 0: Research Summary

Research tasks to resolve before implementation:

1. Vitest configuration for React 19 + Vite + TypeScript
2. Playwright configuration for React SPA testing
3. Custom reporter implementation for task file generation
4. MSW best practices for Vite projects
5. axe-core integration patterns with RTL and Playwright
6. Lighthouse CI configuration for local and CI environments

See [research.md](./research.md) for detailed findings.

## Phase 1: Design Summary

Design artifacts to produce:

1. **data-model.md**: Task, TestSuite, TestCase, Artifact entity definitions
2. **contracts/task-reporter.md**: Custom reporter interface specification
3. **quickstart.md**: Developer guide for running and extending tests

See individual files for detailed specifications.
