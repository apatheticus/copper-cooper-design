# Contract: Task Reporter

**Feature**: 006-e2e-test-plan
**Date**: 2025-12-14

This document specifies the interface contract for the custom task reporter that generates markdown task files from test results.

---

## Overview

The Task Reporter is a custom test reporter that:

1. Collects failures from Vitest and Playwright test runs
2. Classifies each failure by severity
3. Generates a formatted markdown task file
4. Manages sequential file naming

---

## Interface Definition

### TaskReporterOptions

Configuration options for the reporter.

```typescript
interface TaskReporterOptions {
  /** Output directory for task files (default: tests/e2e/) */
  outputDir: string

  /** Include passing tests in summary (default: true) */
  includeSummary: boolean

  /** Generate file even if no failures (default: true) */
  generateOnSuccess: boolean

  /** Custom severity classifier function */
  severityClassifier?: (failure: TestFailure) => Severity
}
```

---

### TaskReporter

Main reporter interface implemented for both Vitest and Playwright.

```typescript
interface TaskReporter {
  /** Called when test suite starts */
  onInit(config: TestConfig): void

  /** Called after each test completes */
  onTestResult(test: TestResult): void

  /** Called when all tests complete */
  onComplete(summary: RunSummary): Promise<void>

  /** Get the generated task file path */
  getOutputPath(): string
}
```

---

### TestResult

Unified test result from any test runner.

```typescript
interface TestResult {
  /** Test identifier */
  id: string

  /** Test name/description */
  name: string

  /** Test file path */
  file: string

  /** Line number in file */
  line: number

  /** Test status */
  status: 'passed' | 'failed' | 'skipped'

  /** Execution duration in ms */
  duration: number

  /** Test type for severity classification */
  testType: 'unit' | 'component' | 'integration' | 'e2e' | 'a11y' | 'perf'

  /** Error details if failed */
  error?: {
    message: string
    stack?: string
    expected?: string
    actual?: string
  }

  /** Associated artifacts */
  artifacts?: Artifact[]
}
```

---

### RunSummary

Aggregate results from a complete test run.

```typescript
interface RunSummary {
  /** Total tests executed */
  totalTests: number

  /** Passed test count */
  passed: number

  /** Failed test count */
  failed: number

  /** Skipped test count */
  skipped: number

  /** Total duration in ms */
  duration: number

  /** Coverage statistics */
  coverage?: {
    lines: number
    branches: number
    functions: number
    statements: number
  }

  /** Start timestamp */
  startedAt: Date

  /** End timestamp */
  completedAt: Date
}
```

---

## Severity Classification

### Default Classification Rules

```typescript
function defaultSeverityClassifier(failure: TestFailure): Severity {
  const { testType, error } = failure

  // Critical: blocks release
  if (testType === 'e2e') return 'Critical'
  if (testType === 'a11y') return 'Critical'
  if (error?.message?.includes('security')) return 'Critical'

  // Major: should fix
  if (testType === 'component') return 'Major'
  if (testType === 'integration') return 'Major'
  if (testType === 'perf') return 'Major'

  // Minor: nice to fix
  return 'Minor'
}
```

### Phase Assignment

```typescript
function assignPhase(task: Task): string {
  switch (task.testType) {
    case 'unit':
      return 'Implementation'
    case 'component':
      return 'Implementation'
    case 'integration':
      return 'Implementation'
    case 'e2e':
      return 'Implementation'
    case 'a11y':
      return 'Implementation'
    case 'perf':
      return 'Performance'
    default:
      return 'Other'
  }
}
```

---

## File Naming

### Filename Generation

```typescript
function generateFilename(outputDir: string): string {
  const date = new Date()
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '')

  // Find existing files for today
  const existingFiles = fs.readdirSync(outputDir)
    .filter(f => f.startsWith(`tasks-${dateStr}-`))
    .sort()

  // Determine next run number
  let runNumber = 1
  if (existingFiles.length > 0) {
    const lastFile = existingFiles[existingFiles.length - 1]
    const match = lastFile.match(/tasks-\d{8}-(\d{2})\.md/)
    if (match) {
      runNumber = parseInt(match[1], 10) + 1
    }
  }

  const runStr = runNumber.toString().padStart(2, '0')
  return path.join(outputDir, `tasks-${dateStr}-${runStr}.md`)
}
```

---

## Markdown Output Format

### Template Structure

```markdown
# E2E Test Results: {DATE} (Run {RUN_NUMBER})

## Summary

- **Total Tests**: {TOTAL}
- **Passed**: {PASSED}
- **Failed**: {FAILED}
- **Skipped**: {SKIPPED}
- **Duration**: {DURATION}
- **Coverage**: {LINES}% lines, {BRANCHES}% branches {THRESHOLD_STATUS}

## Tasks by Severity

**Critical**: {CRITICAL_COUNT} | **Major**: {MAJOR_COUNT} | **Minor**: {MINOR_COUNT}

{IF NO_TASKS}
✅ All tests passed! No remediation tasks required.
{ELSE}
### Critical Tasks

{FOR EACH CRITICAL_TASK}
- [ ] **{TASK_ID}** [Critical] {TASK_TITLE}
  - **Issue**: {ISSUE_DESCRIPTION}
  - **Solution**: {RECOMMENDED_SOLUTION}
  - **Source**: {FILE_PATH}:{LINE_NUMBER}
{END FOR}

### Major Tasks

{FOR EACH MAJOR_TASK}
...
{END FOR}

### Minor Tasks

{FOR EACH MINOR_TASK}
...
{END FOR}
{END IF}

---

*Generated at {TIMESTAMP} by e2e test reporter*
```

---

## Integration Points

### Vitest Reporter

```typescript
// tests/utils/vitest-task-reporter.ts
import type { Reporter } from 'vitest'

export default class VitestTaskReporter implements Reporter {
  private collector: TaskCollector

  onInit(ctx: Vitest): void {
    this.collector = new TaskCollector()
  }

  onTaskUpdate(packs: TaskResultPack[]): void {
    // Convert Vitest results to unified format
    // Add to collector
  }

  async onFinished(files: File[], errors: unknown[]): Promise<void> {
    // Generate task file
    await this.collector.generateTaskFile()
  }
}
```

### Playwright Reporter

```typescript
// tests/utils/playwright-task-reporter.ts
import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter'

export default class PlaywrightTaskReporter implements Reporter {
  private collector: TaskCollector

  onBegin(): void {
    this.collector = new TaskCollector()
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    // Convert Playwright results to unified format
    // Add to collector
  }

  async onEnd(): Promise<void> {
    // Generate task file
    await this.collector.generateTaskFile()
  }
}
```

---

## Error Handling

### Reporter Errors

The reporter must not cause test runs to fail. All errors should be:

1. Logged to stderr with clear context
2. Caught and contained within the reporter
3. Result in a degraded task file rather than no file

### Edge Cases

| Scenario | Behavior |
|----------|----------|
| No tests run | Generate file with "No tests executed" message |
| All tests pass | Generate file with success summary, empty tasks |
| Output dir missing | Create directory automatically |
| File write fails | Log error, do not fail test run |
| Invalid test result | Skip task generation for that test, log warning |
