# Data Model: End-to-End Test Plan

**Feature**: 006-e2e-test-plan
**Date**: 2025-12-14

This document defines the core entities and their relationships for the test plan implementation.

---

## Entity Definitions

### Task

An individual actionable item generated from test failures or quality checks.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier (T001, T002, etc.) |
| severity | enum | Critical, Major, Minor |
| phase | string | Logical grouping (Discovery, Setup, Implementation, CI, Documentation) |
| issue | string | Description of the problem identified |
| solution | string | Recommended remediation action |
| source | string | File path and line number where issue originated |
| testType | enum | unit, component, integration, e2e, a11y, perf |
| timestamp | Date | When the task was generated |

**Severity Classification Rules**:

- **Critical**: Blocks release
  - E2E test failures (application doesn't work)
  - Accessibility violations (WCAG non-compliance)
  - Security-related test failures

- **Major**: Should fix before release
  - Component test failures
  - Performance budget misses
  - Integration test failures

- **Minor**: Nice to fix
  - Unit test gaps (coverage below threshold)
  - Documentation issues
  - Style/lint warnings in tests

---

### TaskFile

Generated markdown document containing remediation tasks from a test run.

| Field | Type | Description |
|-------|------|-------------|
| filename | string | Format: tasks-YYYYMMDD-##.md |
| date | Date | Date of test run |
| runNumber | number | Sequential run number for the day (01, 02, etc.) |
| tasks | Task[] | Array of tasks from this run |
| summary | Summary | Aggregate statistics |
| generatedAt | Date | Timestamp of file generation |

**Filename Pattern**: `tests/e2e/tasks-YYYYMMDD-##.md`

- YYYYMMDD: Date in ISO format (e.g., 20251214)
- ##: Two-digit sequential run number (01, 02, ... 99)

---

### Summary

Aggregate statistics for a test run.

| Field | Type | Description |
|-------|------|-------------|
| totalTests | number | Total test cases executed |
| passed | number | Tests that passed |
| failed | number | Tests that failed |
| skipped | number | Tests that were skipped |
| duration | number | Total execution time in milliseconds |
| coverage | CoverageStats | Code coverage statistics |
| criticalCount | number | Number of Critical severity tasks |
| majorCount | number | Number of Major severity tasks |
| minorCount | number | Number of Minor severity tasks |

---

### CoverageStats

Code coverage statistics from the test run.

| Field | Type | Description |
|-------|------|-------------|
| lines | number | Percentage of lines covered (0-100) |
| branches | number | Percentage of branches covered (0-100) |
| functions | number | Percentage of functions covered (0-100) |
| statements | number | Percentage of statements covered (0-100) |
| meetsThreshold | boolean | Whether coverage meets minimum requirements |

**Thresholds** (from clarifications):

- Lines: 70% minimum
- Branches: 60% minimum

---

### TestSuite

Collection of related tests organized by scope.

| Field | Type | Description |
|-------|------|-------------|
| name | string | Suite identifier (e.g., "ui-components", "e2e-journeys") |
| scope | enum | unit, component, integration, e2e, a11y, perf |
| testFiles | string[] | Array of test file paths |
| testCount | number | Total number of test cases |

**Scope Definitions**:

- **unit**: Pure function tests (src/lib/)
- **component**: Isolated component tests (src/components/)
- **integration**: Page-level tests with multiple components
- **e2e**: Browser-based user journey tests
- **a11y**: Accessibility scans
- **perf**: Lighthouse performance checks

---

### TestCase

Individual test with metadata.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique test identifier |
| name | string | Test description |
| suite | string | Parent suite name |
| file | string | Test file path |
| line | number | Line number in file |
| status | enum | passed, failed, skipped |
| duration | number | Execution time in milliseconds |
| error | Error? | Error details if failed |

---

### Artifact

Generated diagnostic file for debugging test failures.

| Field | Type | Description |
|-------|------|-------------|
| type | enum | screenshot, trace, video, report |
| path | string | File path relative to tests/artifacts/ |
| testId | string | Associated test case ID |
| timestamp | Date | When artifact was created |
| size | number | File size in bytes |

**Artifact Types**:

- **screenshot**: PNG image of page state at failure
- **trace**: Playwright trace file for step-by-step replay
- **video**: WebM video of test execution
- **report**: HTML report (Lighthouse, coverage, etc.)

---

## Entity Relationships

```text
TaskFile (1) ──────────< Task (many)
    │
    └── Summary (1)
           │
           └── CoverageStats (1)

TestSuite (1) ─────────< TestCase (many)

TestCase (1) ─────────< Artifact (many)

Task ─────────────────── TestCase (reference via source)
```

---

## State Transitions

### Task Lifecycle

```text
[Generated] → [In TaskFile] → [Reviewed by Developer]
                                      │
                    ┌─────────────────┼─────────────────┐
                    ▼                 ▼                 ▼
              [Fixed]           [Deferred]        [Won't Fix]
                │                   │                  │
                ▼                   ▼                  ▼
         [Checkbox ✓]        [Next Run]          [Documented]
```

### TestCase Lifecycle

```text
[Pending] → [Running] → [Passed]
                │
                └─────→ [Failed] → [Retry] → [Passed/Failed]
                │
                └─────→ [Skipped]
```

---

## Validation Rules

### Task

- `id` must match pattern `/^T\d{3}$/` (T001-T999)
- `severity` must be one of: Critical, Major, Minor
- `issue` must be non-empty string
- `solution` must be non-empty string

### TaskFile

- `filename` must match pattern `/^tasks-\d{8}-\d{2}\.md$/`
- `runNumber` must be between 01 and 99
- `tasks` array may be empty (all tests passed)

### CoverageStats

- All percentage values must be between 0 and 100
- `meetsThreshold` is true only if lines ≥ 70 AND branches ≥ 60

---

## Sample Task File Structure

```markdown
# E2E Test Results: 2025-12-14 (Run 01)

## Summary

- **Total Tests**: 150
- **Passed**: 142
- **Failed**: 8
- **Duration**: 4m 32s
- **Coverage**: 72% lines, 65% branches ✓

## Tasks by Phase

### Phase: Implementation (Critical: 2, Major: 3)

- [ ] **T001** [Critical] Button component fails click handler test
  - **Issue**: onClick not triggered when button is disabled
  - **Solution**: Check disabled prop before invoking onClick
  - **Source**: tests/components/ui/Button.test.tsx:45

- [ ] **T002** [Major] Card component missing ARIA attributes
  - **Issue**: axe reports missing role on card container
  - **Solution**: Add role="region" and aria-label to Card
  - **Source**: tests/a11y/components.test.tsx:78

### Phase: Performance (Major: 1)

- [ ] **T003** [Major] Dashboard page below performance budget
  - **Issue**: Performance score 74 (threshold: 80)
  - **Solution**: Optimize chart rendering, lazy load heavy components
  - **Source**: tests/perf/lighthouse.test.ts:23
```
