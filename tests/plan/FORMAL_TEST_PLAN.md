# Formal Test Plan

> **Copper Cooper React Application**
> **Version**: 1.0.0
> **Date**: December 2024
> **FR-033**: System MUST generate FORMAL_TEST_PLAN.md as the master test plan document.

## 1. Introduction

### 1.1 Purpose

This document defines the comprehensive test strategy for the Copper Cooper React application. It establishes testing objectives, scope, approach, and success criteria to ensure application quality meets defined standards.

### 1.2 Scope

Testing covers:
- Unit tests for utility functions and pure logic
- Component tests for React UI components
- Integration tests for page-level functionality
- End-to-end browser tests for user journeys
- Accessibility compliance testing (WCAG 2.1 AA)
- Performance monitoring (Lighthouse CI)

### 1.3 References

| Document | Location | Description |
|----------|----------|-------------|
| Feature Specification | `specs/006-e2e-test-plan/spec.md` | Functional requirements |
| Implementation Plan | `specs/006-e2e-test-plan/plan.md` | Technical approach |
| App Inventory | `tests/plan/APP_INVENTORY.md` | Routes and components |
| Traceability Matrix | `tests/plan/TRACEABILITY_MATRIX.md` | Requirements mapping |
| Triage Guide | `tests/plan/TRIAGE_GUIDE.md` | Failure classification |
| Known Issues | `tests/a11y/KNOWN_ISSUES.md` | Documented exceptions |

## 2. Test Strategy

### 2.1 Testing Levels

```
┌─────────────────────────────────────────────────────────────────┐
│                    E2E Browser Tests                            │
│            (Playwright - User journeys, a11y)                   │
├─────────────────────────────────────────────────────────────────┤
│                   Integration Tests                             │
│           (Vitest + RTL - Page-level tests)                     │
├─────────────────────────────────────────────────────────────────┤
│                   Component Tests                               │
│        (Vitest + RTL - Individual components)                   │
├─────────────────────────────────────────────────────────────────┤
│                     Unit Tests                                  │
│           (Vitest - Utilities, pure functions)                  │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Test Types

| Test Type | Framework | Purpose | Location |
|-----------|-----------|---------|----------|
| Unit | Vitest | Test pure functions, utilities | `tests/unit/` |
| Component | Vitest + RTL | Test React components in isolation | `tests/components/` |
| Integration | Vitest + RTL | Test page-level behavior | `tests/integration/` |
| E2E | Playwright | Test user journeys in browser | `tests/e2e/journeys/` |
| Accessibility | axe-core + Playwright | WCAG 2.1 AA compliance | `tests/e2e/journeys/accessibility.spec.ts` |
| Performance | Lighthouse CI | Performance budgets | `lighthouserc.cjs` |

### 2.3 Testing Approach

#### Test-Driven Development (TDD)
- Tests define expected behavior before implementation
- Component tests use React Testing Library best practices
- Queries prioritize user-centric selectors (role, label, text)

#### Accessibility-First
- All components tested for keyboard navigation
- axe-core scans on all pages
- Focus management verified for modals/overlays
- Reduced motion preferences respected

#### Performance Budgets
- Performance score ≥80%
- Accessibility score ≥85%
- Core Web Vitals monitored

## 3. Test Environment

### 3.1 Local Development

| Component | Technology | Version |
|-----------|------------|---------|
| Runtime | Node.js | 20.x |
| Test Runner | Vitest | 4.x |
| Component Testing | @testing-library/react | 16.x |
| Browser Automation | Playwright | 1.x |
| Accessibility | @axe-core/playwright | 4.x |
| Performance | @lhci/cli | 0.15.x |
| Mocking | MSW | 2.x |

### 3.2 CI Environment

| Pipeline | Trigger | Tests Run |
|----------|---------|-----------|
| PR Checks | Pull request | Unit, Component, E2E smoke, A11y |
| Nightly | Schedule (2 AM UTC) | Full suite + extended Lighthouse |

### 3.3 Browser Configuration

| Browser | Context | Configuration |
|---------|---------|---------------|
| Chromium | E2E Tests | Desktop preset, 1280x720 |
| Chromium | Mobile Tests | 375x667 viewport |
| Chromium | Lighthouse | Desktop preset |

## 4. Test Execution

### 4.1 Commands

| Command | Description | Duration Target |
|---------|-------------|-----------------|
| `npm run test` | Run unit/component tests (watch) | - |
| `npm run test:coverage` | Run tests with coverage | <2 min |
| `npm run test:e2e` | Run E2E browser tests | <5 min |
| `npm run test:a11y` | Run accessibility tests | <3 min |
| `npm run test:perf` | Run Lighthouse performance tests | <3 min |
| `npm run e2e` | Run complete test suite | <10 min |

### 4.2 Execution Order

1. **Unit Tests** - Fastest feedback, run first
2. **Component Tests** - Validate component behavior
3. **Integration Tests** - Verify page composition
4. **E2E Tests** - Confirm user journeys work
5. **Accessibility Tests** - Ensure WCAG compliance
6. **Performance Tests** - Validate budgets

### 4.3 Parallelization

- Unit/Component tests: Full parallelization (Vitest)
- E2E tests: Sequential by default, parallel workers in CI
- Lighthouse: Sequential per URL

## 5. Test Data Management

### 5.1 Test Fixtures

Location: `tests/fixtures/test-data.ts`

| Fixture | Purpose |
|---------|---------|
| `createMockUser()` | User entity builder |
| `createMockChartData()` | Chart data generator |
| `createMockStats()` | Dashboard statistics |

### 5.2 Mocking Strategy

| Layer | Tool | Purpose |
|-------|------|---------|
| API Calls | MSW | Intercept HTTP requests |
| Timers | Vitest | Control async timing |
| Browser | Playwright | Full browser context |

## 6. Success Criteria

### 6.1 Coverage Thresholds

| Metric | Minimum | Target |
|--------|---------|--------|
| Line Coverage | 70% | 80% |
| Branch Coverage | 60% | 70% |
| Function Coverage | 70% | 80% |
| Statement Coverage | 70% | 80% |

### 6.2 Quality Gates

| Gate | Criteria | Action on Failure |
|------|----------|-------------------|
| Unit Tests | All pass | Block merge |
| Component Tests | All pass | Block merge |
| E2E Tests | All pass | Block merge |
| A11y Tests | All pass (excluding known issues) | Block merge |
| Performance | Scores ≥ thresholds | Warn (nightly: block) |
| Coverage | Meets minimums | Warn |

### 6.3 Performance Budgets

| Metric | Threshold | Level |
|--------|-----------|-------|
| Performance Score | ≥80% | Error |
| Accessibility Score | ≥85% | Error |
| Best Practices Score | ≥85% | Warning |
| First Contentful Paint | <2000ms | Warning |
| Largest Contentful Paint | <2500ms | Warning |
| Cumulative Layout Shift | <0.1 | Error |
| Total Blocking Time | <300ms | Warning |

## 7. Defect Management

### 7.1 Severity Classification

| Severity | Description | Response Time |
|----------|-------------|---------------|
| Critical | Blocks release, major functionality broken | Immediate |
| Major | Significant issue, workaround exists | 1-2 days |
| Minor | Cosmetic or edge case | Next sprint |

### 7.2 Task File Output

Test failures generate task files at: `tests/e2e/tasks-YYYYMMDD-##.md`

Each task includes:
- Unique ID (T###)
- Severity level
- Issue description
- Recommended solution
- Checkbox for tracking

## 8. Reporting

### 8.1 Test Reports

| Report | Location | Format |
|--------|----------|--------|
| Vitest Coverage | `coverage/` | HTML, LCOV |
| Playwright Report | `tests/artifacts/playwright-report/` | HTML |
| Lighthouse Report | `tests/artifacts/lighthouse/` | HTML |
| Task Files | `tests/e2e/` | Markdown |

### 8.2 CI Artifacts

| Artifact | Condition | Retention |
|----------|-----------|-----------|
| Coverage Report | Always | 7 days (PR), 30 days (nightly) |
| Playwright Report | Always | 7 days (PR), 30 days (nightly) |
| Screenshots | On failure | 7 days (PR), 30 days (nightly) |
| Traces | On retry | 7 days (PR), 30 days (nightly) |
| Videos | On retry | 7 days (PR), 30 days (nightly) |
| Lighthouse Report | Nightly only | 30 days |
| Task Files | Always | 30 days (PR), 90 days (nightly) |

## 9. Roles and Responsibilities

| Role | Responsibility |
|------|----------------|
| Developer | Write tests, fix failures, maintain coverage |
| Reviewer | Verify test coverage in PRs |
| CI System | Execute tests, preserve artifacts |
| QA Lead | Review test plan, approve exceptions |

## 10. Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Flaky tests | False failures, lost confidence | Retry logic, deterministic mocking |
| Slow tests | Developer friction | Parallelization, test optimization |
| Missing coverage | Undetected bugs | Coverage gates, traceability matrix |
| A11y regressions | Compliance issues | Automated gates, known issues tracking |
| Performance regressions | Poor UX | Lighthouse budgets, trend monitoring |

---

## Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Author | - | December 2024 | - |
| Reviewer | - | - | - |
| QA Lead | - | - | - |
