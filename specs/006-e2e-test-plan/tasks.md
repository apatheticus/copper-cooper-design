# Tasks: End-to-End Test Plan Implementation

**Input**: Design documents from `/specs/006-e2e-test-plan/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/task-reporter.md

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1-US5)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install dependencies and create base project structure

- [x] T001 Install test framework dependencies (vitest, @testing-library/react, @testing-library/jest-dom, @testing-library/user-event, jsdom)
- [x] T002 Install API mocking dependencies (msw)
- [x] T003 [P] Install e2e testing dependencies (@playwright/test, @axe-core/playwright)
- [x] T004 [P] Install accessibility testing dependencies (jest-axe)
- [x] T005 [P] Install performance testing dependencies (@lhci/cli)
- [x] T006 Create tests/ directory structure per plan.md (setup/, mocks/, fixtures/, utils/, unit/, components/, integration/, e2e/, a11y/, perf/, plan/, artifacts/)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core test configuration that MUST be complete before ANY user story can be implemented

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T007 Create Vitest configuration in vitest.config.ts with React plugin, jsdom environment, path aliases, and coverage settings (FR-028)
- [x] T008 Create test setup file in tests/setup/vitest.setup.ts with Testing Library matchers and MSW server lifecycle
- [x] T009 [P] Create MSW handlers file in tests/mocks/handlers.ts (empty initially, for future API mocking)
- [x] T010 [P] Create MSW server setup in tests/mocks/server.ts with handler imports and lifecycle configuration
- [x] T011 [P] Create test fixtures module in tests/fixtures/test-data.ts with shared test data builders
- [x] T012 Create custom render utility in tests/utils/render.tsx with theme provider and router wrapper
- [x] T013 Create Playwright configuration in playwright.config.ts with Chromium project, base URL, reporter, and artifact settings (FR-029, FR-030)
- [x] T014 [P] Create axe accessibility setup in tests/a11y/axe.setup.ts with rule configuration
- [x] T015 [P] Create Lighthouse CI configuration in lighthouserc.js with URL list and score thresholds (FR-020-023)
- [x] T016 Add npm scripts to package.json: test, test:ui, test:coverage, test:e2e, test:a11y, test:perf, e2e

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 & 2 - Test Execution & Task Tracking (Priority: P1)

**Goal**: Single command `npm run e2e` executes all tests and generates task files with actionable remediation items

**Independent Test**: Run `npm run e2e` and verify task file is generated at `tests/e2e/tasks-YYYYMMDD-##.md`

### Task Reporter Implementation

- [x] T017 [US1] [US2] Create TaskReporter types in tests/utils/task-reporter-types.ts per contracts/task-reporter.md (Task, TestResult, RunSummary interfaces)
- [x] T018 [US1] [US2] Create severity classifier in tests/utils/severity-classifier.ts implementing defaultSeverityClassifier function (FR-008a)
- [x] T019 [US1] [US2] Create filename generator in tests/utils/filename-generator.ts implementing generateFilename with date and run number logic (FR-005, FR-006, FR-007)
- [x] T020 [US1] [US2] Create markdown generator in tests/utils/markdown-generator.ts implementing task file template structure (FR-008, FR-009)
- [x] T021 [US1] [US2] Create TaskCollector class in tests/utils/task-collector.ts for aggregating results from multiple test types
- [x] T022 [US1] [US2] Create Vitest task reporter in tests/utils/vitest-task-reporter.ts implementing Reporter interface (FR-028)
- [x] T023 [US1] [US2] Create Playwright task reporter in tests/utils/playwright-task-reporter.ts implementing Reporter interface (FR-030)
- [x] T024 [US1] [US2] Update vitest.config.ts to use custom vitest-task-reporter
- [x] T025 [US1] [US2] Update playwright.config.ts to use custom playwright-task-reporter

### Unit Tests

- [x] T026 [P] [US1] Create unit tests for cn utility in tests/unit/lib/utils.test.ts (FR-010)
- [x] T027 [P] [US1] Create unit tests for motionVariants in tests/unit/lib/motionVariants.test.ts (FR-010)

### Component Tests - UI

- [x] T028 [P] [US1] Create Button component tests in tests/components/ui/Button.test.tsx (FR-011)
- [x] T029 [P] [US1] Create Card component tests in tests/components/ui/Card.test.tsx (FR-011)
- [x] T030 [P] [US1] Create Badge component tests in tests/components/ui/Badge.test.tsx (FR-011)
- [x] T031 [P] [US1] Create Tooltip component tests in tests/components/ui/Tooltip.test.tsx (FR-011)
- [x] T032 [P] [US1] Create Input component tests in tests/components/ui/Input.test.tsx (FR-011)
- [x] T033 [P] [US1] Create Dropdown component tests in tests/components/ui/Dropdown.test.tsx (FR-011)
- [x] T034 [P] [US1] Create Modal component tests in tests/components/ui/Modal.test.tsx (FR-011)
- [x] T035 [P] [US1] Create ProgressBar component tests in tests/components/ui/ProgressBar.test.tsx (FR-011)
- [x] T036 [P] [US1] Create Toggle component tests in tests/components/ui/Toggle.test.tsx (FR-011)
- [x] T037 [P] [US1] Create Tabs component tests in tests/components/ui/Tabs.test.tsx (FR-011)
- [x] T037a [P] [US1] Add dark/light theme render tests to UI component test files verifying both themes render correctly (Constitution VI)

### Component Tests - Charts

- [x] T038 [P] [US1] Create LineChart component tests in tests/components/charts/LineChart.test.tsx (FR-013)
- [x] T039 [P] [US1] Create BarChart component tests in tests/components/charts/BarChart.test.tsx (FR-013)
- [x] T040 [P] [US1] Create AreaChart component tests in tests/components/charts/AreaChart.test.tsx (FR-013)
- [x] T041 [P] [US1] Create PieChart component tests in tests/components/charts/PieChart.test.tsx (FR-013)

### Component Tests - Animations

- [x] T042 [P] [US1] Create FadeIn animation tests in tests/components/animations/FadeIn.test.tsx (FR-012)
- [x] T043 [P] [US1] Create SlideIn animation tests in tests/components/animations/SlideIn.test.tsx (FR-012)
- [x] T044 [P] [US1] Create ScaleIn animation tests in tests/components/animations/ScaleIn.test.tsx (FR-012)
- [x] T045 [P] [US1] Create StaggerContainer animation tests in tests/components/animations/StaggerContainer.test.tsx (FR-012)
- [x] T045a [P] [US1] Add prefers-reduced-motion compliance tests to all animation wrappers (tests/components/animations/*.test.tsx) verifying instant alternatives (Constitution II)

### Integration Tests

- [x] T046 [P] [US1] Create Landing page integration tests in tests/integration/pages/Landing.integration.test.tsx (FR-014)
- [x] T047 [P] [US1] Create Dashboard page integration tests in tests/integration/pages/Dashboard.integration.test.tsx (FR-014)
- [x] T048 [P] [US1] Create StyleGuide page integration tests in tests/integration/pages/StyleGuide.integration.test.tsx (FR-014)

### E2E Browser Tests

- [x] T049 [P] [US1] Create navigation e2e journey in tests/e2e/journeys/navigation.spec.ts (FR-015)
- [x] T050 [P] [US1] Create UI components showcase journey in tests/e2e/journeys/ui-components.spec.ts (FR-015)
- [x] T051 [P] [US1] Create Charts showcase journey in tests/e2e/journeys/charts.spec.ts (FR-015)
- [x] T052 [P] [US1] Create Animations showcase journey in tests/e2e/journeys/animations.spec.ts (FR-015)

**Checkpoint**: US1 & US2 complete - `npm run e2e` executes tests and generates task file

---

## Phase 4: User Story 3 - Accessibility Compliance (Priority: P2)

**Goal**: Automated accessibility gates integrated into the test suite

**Independent Test**: Introduce intentional a11y violation and verify it appears in task file

### Accessibility Tests

- [x] T053 [US3] Create Landing page accessibility tests in tests/e2e/journeys/accessibility.spec.ts with axe-core (FR-016)
- [x] T054 [US3] Create Dashboard page accessibility tests in tests/e2e/journeys/accessibility.spec.ts (FR-016)
- [x] T055 [US3] Create StyleGuide page accessibility tests in tests/e2e/journeys/accessibility.spec.ts (FR-016)
- [x] T055a [US3] Add empty state and error state accessibility tests in tests/e2e/journeys/accessibility.spec.ts for all routes (FR-016)
- [x] T056 [P] [US3] Add keyboard navigation tests to component tests in tests/components/ui/*.test.tsx (FR-017)
- [x] T057 [P] [US3] Add focus management tests for Modal component in tests/components/ui/Modal.test.tsx (FR-018)
- [x] T058 [P] [US3] Add focus management tests for Dropdown component in tests/components/ui/Dropdown.test.tsx (FR-018)
- [x] T059 [US3] Create tests/a11y/KNOWN_ISSUES.md for documenting accessibility exceptions (FR-019)

**Checkpoint**: US3 complete - accessibility scans integrated and exceptions documented

---

## Phase 5: User Story 4 - Performance Monitoring (Priority: P2)

**Goal**: Lighthouse CI enforces performance budgets

**Independent Test**: Run `npm run test:perf` and verify Lighthouse reports are generated

### Performance Tests

- [x] T060 [US4] Configure Lighthouse CI URLs for Landing, Dashboard, StyleGuide in lighthouserc.cjs (FR-020)
- [x] T061 [US4] Set performance budget assertions in lighthouserc.cjs (Performance ≥0.8, Accessibility ≥0.85) (FR-021, FR-022)
- [x] T062 [US4] Configure Lighthouse output to tests/artifacts/lighthouse/ (FR-023)
- [x] T063 [US4] Integrate Lighthouse results into task reporter for budget failures

**Checkpoint**: US4 complete - Lighthouse enforces performance budgets

---

## Phase 6: User Story 5 - CI Pipeline Integration (Priority: P3)

**Goal**: Tests run automatically on PRs and nightly

**Independent Test**: Trigger CI workflow and verify tests execute

### CI Workflow

- [x] T064 [US5] Create GitHub Actions workflow for PR checks in .github/workflows/test.yml with smoke suite (FR-024-027)
- [x] T065 [US5] Configure PR workflow to run unit, component, e2e smoke, and a11y gates (SC-007 target <5 min)
- [x] T066 [US5] Create GitHub Actions workflow for nightly regression in .github/workflows/nightly.yml
- [x] T067 [US5] Configure nightly workflow to run full test suite with extended Lighthouse runs
- [x] T068 [US5] Configure artifact preservation (screenshots, traces, videos, reports) on failure (FR-024, FR-025, FR-026, FR-027)

**Checkpoint**: US5 complete - CI pipeline runs tests on PRs and nightly

---

## Phase 7: Documentation & Polish

**Purpose**: Create required documentation and validate completeness

### Documentation

- [x] T069 [P] Create tests/plan/APP_INVENTORY.md documenting routes, journeys, entities (FR-032)
- [x] T070 [P] Create tests/plan/FORMAL_TEST_PLAN.md as master test plan document (FR-033)
- [x] T071 [P] Create tests/plan/TRACEABILITY_MATRIX.md mapping FRs to test files (FR-034, SC-009)
- [x] T072 [P] Create tests/plan/TRIAGE_GUIDE.md for failure classification (FR-035)
- [x] T077 [P] Create tests/plan/MAINTENANCE_GUIDE.md documenting how to update tests as the application evolves

### Validation

- [x] T073 Run full test suite and verify task file generation (SC-002, SC-003)
- [x] T074 Verify code coverage meets thresholds (70% lines, 60% branches) (FR-015a, SC-011)
- [x] T075 Verify test suite completes under 10 minutes (SC-001)
- [x] T076 Run quickstart.md validation - execute all documented commands

---

## Phase 8: HTML Summary Report Generation

**Purpose**: Generate comprehensive, self-contained HTML summary reports styled with Copper Cooper design system

### Report Generator Implementation

- [x] T078 Create tests/utils/html-report-generator.ts with self-contained HTML generation using Copper Cooper design tokens (FR-036, FR-037, FR-038)
- [x] T079 [P] Create report data aggregator to collect results from Vitest, Playwright, and Lighthouse (FR-036)
- [x] T080 [P] Create tests/reports/ directory structure for report output
- [x] T081 Integrate HTML report generation into e2e pipeline (triggered after all tests complete) (FR-036)
- [x] T082 Add npm script for standalone report generation: `npm run report:html` (FR-036)

### Report Validation

- [x] T083 Verify HTML report is fully self-contained (no external dependencies) (FR-037)
- [x] T084 Verify HTML report displays correctly with Copper Cooper styling (FR-038, SC-012)

**Checkpoint**: Phase 8 complete - HTML summary reports generated after test runs

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies - can start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 - BLOCKS all user stories
- **Phase 3 (US1 & US2)**: Depends on Phase 2 completion
- **Phase 4 (US3)**: Depends on Phase 2 completion, can run parallel with Phase 3
- **Phase 5 (US4)**: Depends on Phase 2 completion, can run parallel with Phase 3-4
- **Phase 6 (US5)**: Depends on Phase 3 completion (needs working tests)
- **Phase 7 (Polish)**: Depends on all user stories being complete
- **Phase 8 (HTML Reports)**: Depends on Phase 3 completion (needs test results to aggregate)

### User Story Dependencies

- **US1 & US2 (P1)**: Combined - test execution and task tracking are tightly coupled
- **US3 (P2)**: Can start after Phase 2, integrates with US1 test infrastructure
- **US4 (P2)**: Can start after Phase 2, integrates with US1 test infrastructure
- **US5 (P3)**: Requires US1-US4 to have working tests before CI integration

### Parallel Opportunities

- All [P] marked tasks within a phase can run in parallel
- Component tests (T028-T048) are highly parallelizable
- E2E journeys (T049-T052) can run in parallel
- Documentation tasks (T069-T072) can run in parallel

---

## Implementation Strategy

### MVP First (US1 & US2)

1. Complete Phase 1: Setup (T001-T006)
2. Complete Phase 2: Foundational (T007-T016)
3. Complete Phase 3: US1 & US2 (T017-T052)
4. **STOP and VALIDATE**: Run `npm run e2e` and verify task file generation
5. Continue with US3, US4, US5 as needed

### Incremental Delivery

1. Phase 1 + Phase 2 = Foundation ready
2. Add Phase 3 = MVP (`npm run e2e` works)
3. Add Phase 4 = Accessibility gates
4. Add Phase 5 = Performance monitoring
5. Add Phase 6 = CI automation
6. Add Phase 7 = Documentation complete
7. Add Phase 8 = HTML summary reports

---

## Notes

- Task IDs follow T### pattern per spec requirements
- Severity classification: Critical (e2e/a11y), Major (component/perf), Minor (unit)
- Task file output location: tests/e2e/tasks-YYYYMMDD-##.md
- HTML report output location: tests/reports/full-test-YYYYMMDD.html
- Coverage thresholds: 70% lines, 60% branches
- Performance budgets: Performance ≥80, Accessibility ≥90
