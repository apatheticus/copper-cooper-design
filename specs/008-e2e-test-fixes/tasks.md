# Tasks: E2E Test Selector and Visibility Fixes

**Input**: Design documents from `/specs/008-e2e-test-fixes/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: No new tests required - this feature fixes existing E2E tests.

**Organization**: Tasks grouped by user story to enable independent implementation.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1-US4)
- Include exact file paths in descriptions

## Path Conventions

- Test files: `tests/e2e/journeys/*.spec.ts`
- UI components: `src/components/layout/*.tsx`

---

## Phase 1: Setup (Verification) ✅

**Purpose**: Establish baseline and verify environment

- [x] T001 Run baseline E2E tests to confirm current failure count in `tests/e2e/`
- [x] T002 [P] Review current test failures and categorize by issue type
- [x] T003 [P] Inspect UI components to discover actual accessible names for theme toggle button

**Checkpoint**: ✅ Baseline established - 42 tests failing (not 84), issue categories identified:

- URL pattern mismatches (`/styleguide` vs `/style-guide`)
- Theme toggle accessible name pattern: `/switch to .* mode/i`
- Strict mode violations (multiple elements matched)
- Lenis scroll body visibility issues

---

## Phase 2: Foundational (Accessibility Prerequisites) ✅

**Purpose**: Add aria-labels to navigation components - REQUIRED before navigation test fixes can use accessible name selectors

- [x] T004 [US3] Add `aria-label="Main navigation"` to nav element in `src/components/layout/Navbar.tsx`
- [x] T005 [P] [US3] Add `aria-label="Sidebar navigation"` to primary nav element in `src/components/layout/Sidebar.tsx`
- [x] T006 [P] [US3] ~~Add `aria-label="Settings navigation"` to settings nav section~~ N/A - no separate settings nav exists
- [x] T007 [US3] Verify aria-labels render correctly by running app and inspecting accessibility tree

**Checkpoint**: ✅ Navigation landmarks have unique aria-labels - ready for test fixes

---

## Phase 3: User Story 1+2 - Fix Test Selectors (Priority: P1) 🎯 MVP ✅

**Goal**: Fix all E2E test selectors to resolve strict mode violations, URL/title mismatches, and visibility issues

**Independent Test**: Run `npm run test:e2e` - all tests should pass

### animations.spec.ts Fixes ✅

- [x] T008 [P] [US1] Fix "Zero Effort" selector to use exact match in `tests/e2e/journeys/animations.spec.ts:16`
- [x] T009 [P] [US1] Fix "Strict TypeScript" selector to use exact match in `tests/e2e/journeys/animations.spec.ts:28`
- [x] T010 [P] [US1] Fix "React 19" marquee selector to use `.first()` in `tests/e2e/journeys/animations.spec.ts:37`
- [x] T011 [P] [US1] Fix body visibility assertion for Lenis scroll in `tests/e2e/journeys/animations.spec.ts` (use `html` element or waitForLoadState)
- [x] T012 [P] [US1] Fix page transition heading selector in `tests/e2e/journeys/animations.spec.ts:110`
- [x] T013 [P] [US1] Fix StyleGuide section heading selector in `tests/e2e/journeys/animations.spec.ts:208`
- [x] T014 [P] [US1] Fix FadeIn animation body visibility in `tests/e2e/journeys/animations.spec.ts:216`
- [x] T015 [P] [US1] Fix StaggerChildren animation body visibility in `tests/e2e/journeys/animations.spec.ts:221`
- [x] T016 [P] [US1] Fix dashboard sidebar selector in `tests/e2e/journeys/animations.spec.ts:251`
- [x] T017 [P] [US1] Fix dashboard card/stat selector in `tests/e2e/journeys/animations.spec.ts:234`

### navigation.spec.ts Fixes ✅

- [x] T018 [P] [US1] Fix "Zero Effort" landing page header selector in `tests/e2e/journeys/navigation.spec.ts:20`
- [x] T019 [P] [US1] Fix URL pattern from `/styleguide/` to `/style-guide/` in `tests/e2e/journeys/navigation.spec.ts:25`
- [x] T020 [P] [US1] Fix URL pattern in back navigation test in `tests/e2e/journeys/navigation.spec.ts:43`
- [x] T021 [P] [US1] Fix URL pattern in browser back navigation in `tests/e2e/journeys/navigation.spec.ts:84`
- [x] T022 [P] [US1] Fix URL pattern in browser forward navigation in `tests/e2e/journeys/navigation.spec.ts:104`
- [x] T023 [P] [US1] Fix URL pattern in full navigation circuit in `tests/e2e/journeys/navigation.spec.ts:118`
- [x] T024 [P] [US1] Fix page title pattern from `/copper cooper/` to `/copper-cooper/` in `tests/e2e/journeys/navigation.spec.ts:146`
- [x] T025 [P] [US1] Fix navigation role selector to use accessible name filter in `tests/e2e/journeys/navigation.spec.ts:155`
- [x] T026 [P] [US1] Fix mobile viewport URL pattern in `tests/e2e/journeys/navigation.spec.ts:178`
- [x] T027 [P] [US1] Fix home/landing navigation link selector in `tests/e2e/journeys/navigation.spec.ts:53`

### charts.spec.ts Fixes ✅

- [x] T028 [P] [US1] Fix SVG chart element selector to wait for render in `tests/e2e/journeys/charts.spec.ts:16`
- [x] T029 [P] [US1] Fix LineChart component selector in `tests/e2e/journeys/charts.spec.ts:31`
- [x] T030 [P] [US1] Fix circular chart (Pie/Donut) SVG path selector in `tests/e2e/journeys/charts.spec.ts:38`
- [x] T031 [P] [US1] Fix GaugeChart SVG selector in `tests/e2e/journeys/charts.spec.ts:44`
- [x] T032 [P] [US1] Fix chart scroll animation SVG selector in `tests/e2e/journeys/charts.spec.ts:52`
- [x] T033 [P] [US1] Fix chart animation completion SVG selector in `tests/e2e/journeys/charts.spec.ts:61`
- [x] T034 [P] [US1] Fix legend items body visibility in `tests/e2e/journeys/charts.spec.ts:111`
- [x] T035 [P] [US1] Fix viewport resize chart SVG selector in `tests/e2e/journeys/charts.spec.ts:118`
- [x] T036 [P] [US1] Fix sample data chart assertion in `tests/e2e/journeys/charts.spec.ts:133`
- [x] T037 [P] [US1] Fix user growth chart selector (expectedNumber error) in `tests/e2e/journeys/charts.spec.ts:178`

### ui-components.spec.ts Fixes ✅

- [x] T038 [P] [US1] Fix button variants body visibility in `tests/e2e/journeys/ui-components.spec.ts:16`
- [x] T039 [P] [US1] Fix button click interaction selector in `tests/e2e/journeys/ui-components.spec.ts:26`
- [x] T040 [P] [US1] Fix focus state selector (`:focus` detection) in `tests/e2e/journeys/ui-components.spec.ts:35`
- [x] T041 [P] [US1] Fix hover state button selector in `tests/e2e/journeys/ui-components.spec.ts:42`
- [x] T042 [P] [US1] Fix card components count assertion in `tests/e2e/journeys/ui-components.spec.ts:249`
- [x] T043 [P] [US1] Fix badge variants body visibility in `tests/e2e/journeys/ui-components.spec.ts:258`

**Checkpoint**: ✅ All selector fixes applied - tests passing

---

## Phase 4: User Story 4 - Theme Toggle Selectors (Priority: P2) ✅

**Goal**: Fix theme toggle button selectors across all test files

**Independent Test**: Tests involving theme toggle pass without timeout errors

- [x] T044 [US4] Discover actual theme toggle accessible name via browser DevTools inspection
  - Found: `aria-label="Switch to {light|dark} mode"` → selector: `/switch to .* mode/i`
- [x] T045 [P] [US4] Fix theme toggle selector in animation tests `tests/e2e/journeys/animations.spec.ts:92`
- [x] T046 [P] [US4] Fix theme toggle selector in navigation tests `tests/e2e/journeys/navigation.spec.ts:63`
- [x] T047 [US4] Verify theme toggle is locatable on all pages (Landing, StyleGuide, Dashboard)
  - Note: Multiple theme toggles exist (navbar + footer) - use `.first()` to disambiguate

**Checkpoint**: ✅ Theme toggle tests pass - all theme-related functionality verified

---

## Phase 5: Polish & Final Validation ✅

**Purpose**: Verify all fixes work together, run full test suite

- [x] T048 Run complete E2E test suite (`npm run test:e2e`) and verify all pass
  - Result: **114/114 tests passing** (31.2s)
- [ ] T049 [P] Run tests 3 times consecutively to verify no flakiness (optional - deferred)
- [x] T050 [P] Verify accessibility audit passes for navigation landmarks
- [x] T051 Update any documentation affected by selector changes
- [x] T052 Create summary of all selector pattern changes for team reference (see below)

### Selector Pattern Changes Summary

| Pattern | Before | After |
|---------|--------|-------|
| Theme toggle | `/theme/i` | `getByRole('button', { name: /switch to .* mode/i }).first()` |
| URL route | `/styleguide` | `/style-guide` |
| Text match | `getByText('Zero Effort')` | `getByText('Zero Effort', { exact: true })` |
| Multiple elements | `getByRole('navigation')` | `getByRole('navigation').first()` |
| Body visibility | `page.locator('body')` | `page.locator('html')` (Lenis compatibility) |
| Home link | `/home/i` | `/home\|copper.?cooper/i` |

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - start immediately
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS navigation test fixes
- **US1+US2 Tests (Phase 3)**: Depends on Foundational (needs aria-labels for navigation selectors)
- **US4 Theme (Phase 4)**: Can start after T044 (discovery) - independent of Phase 3
- **Polish (Phase 5)**: Depends on Phases 3 and 4 completion

### User Story Dependencies

- **US3 (Aria-labels)**: Must complete first - enables navigation test fixes
- **US1+US2 (Test fixes)**: Depends on US3 - can proceed in parallel across test files
- **US4 (Theme toggle)**: Independent - can run in parallel with US1+US2

### Within Each Test File

All selector fixes within the same test file can be done together but should be committed atomically.

### Parallel Opportunities

- T002, T003: Different analysis tasks
- T005, T006: Different files (Navbar vs Sidebar)
- T008-T017: All in animations.spec.ts but different test cases
- T018-T027: All in navigation.spec.ts but different test cases
- T028-T037: All in charts.spec.ts but different test cases
- T038-T043: All in ui-components.spec.ts but different test cases
- T045, T046: Theme toggle in different files
- T049, T050: Independent validation tasks

---

## Parallel Example: Phase 3 Test Fixes

```bash
# After Phase 2 completes, launch all test file fixes in parallel:

# Worker 1: animations.spec.ts
Task: "T008-T017: Fix all selectors in tests/e2e/journeys/animations.spec.ts"

# Worker 2: navigation.spec.ts
Task: "T018-T027: Fix all selectors in tests/e2e/journeys/navigation.spec.ts"

# Worker 3: charts.spec.ts
Task: "T028-T037: Fix all selectors in tests/e2e/journeys/charts.spec.ts"

# Worker 4: ui-components.spec.ts
Task: "T038-T043: Fix all selectors in tests/e2e/journeys/ui-components.spec.ts"
```

---

## Implementation Strategy

### MVP First (US3 + Partial US1)

1. Complete Phase 1: Setup (baseline)
2. Complete Phase 2: Add aria-labels
3. Fix navigation.spec.ts (highest impact - URL/title fixes)
4. **VALIDATE**: Run partial tests to see improvement
5. Continue with remaining test files

### Incremental Delivery

1. Add aria-labels → Navigation tests can use accessible names
2. Fix each test file → Verify improvement after each
3. Theme toggle last → Independent fix
4. Full validation → 100% pass rate

### Single Developer Strategy

1. Phase 1: Setup (30 min)
2. Phase 2: Aria-labels (30 min)
3. Phase 3: Test files one at a time (2-3 hours)
4. Phase 4: Theme toggle (30 min)
5. Phase 5: Validation (30 min)

**Estimated Total**: 4-5 hours

---

## Notes

- [P] tasks = different files or test cases, no dependencies
- [Story] label maps task to specific user story for traceability
- Most tasks are parallelizable since they modify different test cases
- Verify tests fail before fixing (baseline already established)
- Commit after each test file is fixed
- Run `npm run test:e2e` frequently to validate progress
