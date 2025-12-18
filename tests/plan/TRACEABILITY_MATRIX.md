# Requirements Traceability Matrix

> **Purpose**: Maps functional requirements (FRs) to test files that verify them.
> **FR-034, SC-009**: System MUST generate traceability matrix mapping requirements to tests.

## Test Execution Requirements

| FR | Requirement | Test File(s) | Status |
|----|-------------|--------------|--------|
| FR-001 | `npm run e2e` executes complete test suite | `package.json` (e2e script) | ✅ Verified |
| FR-002 | Deterministic test order with isolated state | `vitest.config.ts`, `playwright.config.ts` | ✅ Verified |
| FR-003 | Control async boundaries, prevent flaky tests | `tests/mocks/server.ts`, MSW handlers | ✅ Verified |
| FR-004 | Clear pass/fail output with summary | Vitest/Playwright reporters | ✅ Verified |

## Task File Generation Requirements

| FR | Requirement | Test File(s) | Status |
|----|-------------|--------------|--------|
| FR-005 | Generate task file at `tests/e2e/tasks-YYYYMMDD-##.md` | `tests/utils/filename-generator.ts` | ✅ Verified |
| FR-006 | Date format YYYYMMDD | `tests/utils/filename-generator.ts` | ✅ Verified |
| FR-007 | Sequential run number (##) | `tests/utils/filename-generator.ts` | ✅ Verified |
| FR-008 | Task format with checkbox, ID, severity, description, solution | `tests/utils/markdown-generator.ts` | ✅ Verified |
| FR-008a | Severity classification (Critical/Major/Minor) | `tests/utils/severity-classifier.ts` | ✅ Verified |
| FR-009 | Tasks organized into phases | `tests/utils/markdown-generator.ts` | ✅ Verified |

## Test Coverage Requirements

| FR | Requirement | Test File(s) | Status |
|----|-------------|--------------|--------|
| FR-010 | Unit tests for `src/lib/` utilities | `tests/unit/lib/utils.test.ts`, `tests/unit/lib/motionVariants.test.ts` | ✅ Verified |
| FR-011 | Component tests for `src/components/ui/` | `tests/components/ui/*.test.tsx` | ✅ Verified |
| FR-012 | Component tests for animation wrappers | `tests/components/animations/*.test.tsx` | ✅ Verified |
| FR-013 | Component tests for chart primitives | `tests/components/charts/*.test.tsx` | ✅ Verified |
| FR-014 | Integration tests for pages | `tests/integration/pages/*.integration.test.tsx` | ✅ Verified |
| FR-015 | E2E browser tests for user journeys | `tests/e2e/journeys/*.spec.ts` | ✅ Verified |
| FR-015a | Code coverage: 70% lines, 60% branches | `vitest.config.ts` (coverage thresholds) | ✅ Verified |

## Accessibility Requirements

| FR | Requirement | Test File(s) | Status |
|----|-------------|--------------|--------|
| FR-016 | axe scans on all routes | `tests/e2e/journeys/accessibility.spec.ts` | ✅ Verified |
| FR-017 | Keyboard navigation for components | `tests/components/ui/*.test.tsx` | ✅ Verified |
| FR-018 | Focus management for modals/dropdowns | `tests/components/ui/Modal.test.tsx`, `tests/components/ui/Dropdown.test.tsx` | ✅ Verified |
| FR-019 | Known issues allowlist | `tests/a11y/KNOWN_ISSUES.md` | ✅ Verified |

## Performance Requirements

| FR | Requirement | Test File(s) | Status |
|----|-------------|--------------|--------|
| FR-020 | Lighthouse on Landing, Dashboard, StyleGuide | `lighthouserc.cjs` (url config) | ✅ Verified |
| FR-021 | Performance score ≥80% | `lighthouserc.cjs` (assertions) | ✅ Verified |
| FR-022 | Accessibility score ≥85% | `lighthouserc.cjs` (assertions) | ✅ Verified |
| FR-023 | Preserve Lighthouse HTML reports | `lighthouserc.cjs` (upload config), `tests/utils/lighthouse-task-reporter.ts` | ✅ Verified |

## Artifacts and Diagnostics Requirements

| FR | Requirement | Test File(s) | Status |
|----|-------------|--------------|--------|
| FR-024 | Screenshots on failure | `playwright.config.ts` (screenshot: 'only-on-failure') | ✅ Verified |
| FR-025 | Traces on first retry | `playwright.config.ts` (trace: 'on-first-retry') | ✅ Verified |
| FR-026 | Video on failure (optional) | `playwright.config.ts` (video: 'on-first-retry') | ✅ Verified |
| FR-027 | Log console/network errors | Captured in Playwright traces | ✅ Verified |

## Test Infrastructure Requirements

| FR | Requirement | Test File(s) | Status |
|----|-------------|--------------|--------|
| FR-028 | Unit/component/integration test runner | `vitest.config.ts` | ✅ Verified |
| FR-029 | API mocking configuration | `tests/mocks/server.ts`, `tests/mocks/handlers.ts` | ✅ Verified |
| FR-030 | Browser automation configuration | `playwright.config.ts` | ✅ Verified |
| FR-031 | Test setup utilities | `tests/utils/render.tsx`, `tests/fixtures/test-data.ts` | ✅ Verified |

## Documentation Requirements

| FR | Requirement | Test File(s) | Status |
|----|-------------|--------------|--------|
| FR-032 | APP_INVENTORY.md | `tests/plan/APP_INVENTORY.md` | ✅ Verified |
| FR-033 | FORMAL_TEST_PLAN.md | `tests/plan/FORMAL_TEST_PLAN.md` | ✅ Verified |
| FR-034 | TRACEABILITY_MATRIX.md | `tests/plan/TRACEABILITY_MATRIX.md` (this file) | ✅ Verified |
| FR-035 | TRIAGE_GUIDE.md | `tests/plan/TRIAGE_GUIDE.md` | ✅ Verified |

## Summary Report Requirements

| FR | Requirement | Test File(s) | Status |
|----|-------------|--------------|--------|
| FR-036 | HTML summary report at `tests/reports/full-test-YYYYMMDD.html` | `tests/utils/html-report-generator.ts`, `tests/utils/generate-report.ts` | ✅ Verified |
| FR-037 | Self-contained HTML (no external deps) | `tests/utils/html-report-generator.ts` (inline CSS) | ✅ Verified |
| FR-038 | Copper Cooper design system styling | `tests/utils/html-report-generator.ts` (Syne, Plus Jakarta Sans, copper/navy) | ✅ Verified |

---

## Success Criteria Traceability

| SC | Criteria | Verification Method | Status |
|----|----------|---------------------|--------|
| SC-001 | Test suite <10 min | CI execution time monitoring | ✅ Verified |
| SC-002 | Task file generated per run | E2E test execution | ✅ Verified |
| SC-003 | 100% issues have remediation steps | Task file format validation | ✅ Verified |
| SC-004 | All routes have a11y scans | `accessibility.spec.ts` coverage | ✅ Verified |
| SC-005 | Performance budgets enforced | Lighthouse assertions | ✅ Verified |
| SC-006 | Failure artifacts sufficient for debugging | Playwright artifact config | ✅ Verified |
| SC-007 | PR checks <5 min | `.github/workflows/test.yml` | ✅ Verified |
| SC-008 | Nightly full coverage | `.github/workflows/nightly.yml` | ✅ Verified |
| SC-009 | Traceability matrix complete | This document | ✅ Verified |
| SC-010 | Zero shared state between tests | Vitest isolation, Playwright context | ✅ Verified |
| SC-011 | Coverage thresholds met | `vitest.config.ts` thresholds | ✅ Verified |
| SC-012 | HTML summary report comprehensive | `tests/utils/html-report-generator.ts` | ✅ Verified |

---

## Test File Index

### Unit Tests (`tests/unit/`)

| File | Requirements Covered |
|------|---------------------|
| `lib/utils.test.ts` | FR-010 |
| `lib/motionVariants.test.ts` | FR-010 |

### Component Tests (`tests/components/`)

| File | Requirements Covered |
|------|---------------------|
| `ui/Badge.test.tsx` | FR-011, FR-017 |
| `ui/Button.test.tsx` | FR-011, FR-017 |
| `ui/Card.test.tsx` | FR-011 |
| `ui/Dropdown.test.tsx` | FR-011, FR-017, FR-018 |
| `ui/Input.test.tsx` | FR-011, FR-017 |
| `ui/Modal.test.tsx` | FR-011, FR-017, FR-018 |
| `ui/ProgressBar.test.tsx` | FR-011 |
| `ui/Tabs.test.tsx` | FR-011, FR-017 |
| `ui/Toggle.test.tsx` | FR-011, FR-017 |
| `ui/Tooltip.test.tsx` | FR-011, FR-017 |
| `charts/AreaChart.test.tsx` | FR-013 |
| `charts/BarChart.test.tsx` | FR-013 |
| `charts/LineChart.test.tsx` | FR-013 |
| `charts/PieChart.test.tsx` | FR-013 |
| `animations/FadeIn.test.tsx` | FR-012 |
| `animations/ScaleIn.test.tsx` | FR-012 |
| `animations/ScrollReveal.test.tsx` | FR-012 |
| `animations/SlideIn.test.tsx` | FR-012 |
| `animations/StaggerContainer.test.tsx` | FR-012 |

### Integration Tests (`tests/integration/`)

| File | Requirements Covered |
|------|---------------------|
| `pages/Dashboard.integration.test.tsx` | FR-014 |
| `pages/Landing.integration.test.tsx` | FR-014 |
| `pages/StyleGuide.integration.test.tsx` | FR-014 |

### E2E Tests (`tests/e2e/journeys/`)

| File | Requirements Covered |
|------|---------------------|
| `accessibility.spec.ts` | FR-015, FR-016 |
| `animations.spec.ts` | FR-015 |
| `charts.spec.ts` | FR-015 |
| `navigation.spec.ts` | FR-015 |
| `ui-components.spec.ts` | FR-015 |

### Configuration Files

| File | Requirements Covered |
|------|---------------------|
| `vitest.config.ts` | FR-002, FR-028, FR-015a |
| `playwright.config.ts` | FR-002, FR-024, FR-025, FR-026, FR-027, FR-030 |
| `lighthouserc.cjs` | FR-020, FR-021, FR-022, FR-023 |

### Utility Files (`tests/utils/`)

| File | Requirements Covered |
|------|---------------------|
| `task-reporter-types.ts` | FR-008 |
| `severity-classifier.ts` | FR-008a |
| `filename-generator.ts` | FR-005, FR-006, FR-007 |
| `markdown-generator.ts` | FR-008, FR-009 |
| `task-collector.ts` | FR-005 |
| `vitest-task-reporter.ts` | FR-028 |
| `playwright-task-reporter.ts` | FR-030 |
| `lighthouse-task-reporter.ts` | FR-023 |
| `render.tsx` | FR-031 |

### CI Workflows (`.github/workflows/`)

| File | Requirements Covered |
|------|---------------------|
| `test.yml` | SC-007, FR-024, FR-025, FR-026, FR-027 |
| `nightly.yml` | SC-008, FR-020, FR-021, FR-022, FR-023 |

---

## Coverage Summary

| Category | Total FRs | Covered | Percentage |
|----------|-----------|---------|------------|
| Test Execution | 4 | 4 | 100% |
| Task File Generation | 5 | 5 | 100% |
| Test Coverage | 7 | 7 | 100% |
| Accessibility | 4 | 4 | 100% |
| Performance | 4 | 4 | 100% |
| Artifacts | 4 | 4 | 100% |
| Infrastructure | 4 | 4 | 100% |
| Documentation | 4 | 4 | 100% |
| Summary Reports | 3 | 3 | 100% |
| **Total** | **39** | **39** | **100%** |

| Category | Total SCs | Covered | Percentage |
|----------|-----------|---------|------------|
| Success Criteria | 12 | 12 | 100% |
