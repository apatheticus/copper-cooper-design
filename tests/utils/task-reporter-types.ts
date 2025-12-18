/**
 * Task Reporter Types
 * Per contracts/task-reporter.md specification
 */

/** Severity levels for test failures */
export type Severity = 'Critical' | 'Major' | 'Minor'

/** Test types for classification */
export type TestType = 'unit' | 'component' | 'integration' | 'e2e' | 'a11y' | 'perf'

/** Test execution status */
export type TestStatus = 'passed' | 'failed' | 'skipped'

/** Artifact types for test diagnostics */
export interface Artifact {
  /** Artifact type (screenshot, trace, video, etc.) */
  type: 'screenshot' | 'trace' | 'video' | 'report' | 'log'
  /** File path to artifact */
  path: string
  /** Human-readable description */
  description?: string
}

/** Error details for failed tests */
export interface TestError {
  /** Error message */
  message: string
  /** Stack trace */
  stack?: string
  /** Expected value (for assertion failures) */
  expected?: string
  /** Actual value (for assertion failures) */
  actual?: string
}

/** Unified test result from any test runner */
export interface TestResult {
  /** Test identifier */
  id: string
  /** Test name/description */
  name: string
  /** Test file path */
  file: string
  /** Line number in file */
  line: number
  /** Test status */
  status: TestStatus
  /** Execution duration in ms */
  duration: number
  /** Test type for severity classification */
  testType: TestType
  /** Error details if failed */
  error?: TestError
  /** Associated artifacts */
  artifacts?: Artifact[]
}

/** Coverage statistics */
export interface CoverageStats {
  /** Line coverage percentage */
  lines: number
  /** Branch coverage percentage */
  branches: number
  /** Function coverage percentage */
  functions: number
  /** Statement coverage percentage */
  statements: number
}

/** Aggregate results from a complete test run */
export interface RunSummary {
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
  coverage?: CoverageStats
  /** Start timestamp */
  startedAt: Date
  /** End timestamp */
  completedAt: Date
}

/** Task generated from a test failure */
export interface Task {
  /** Task identifier (e.g., T001, T002) */
  id: string
  /** Task title (from test name) */
  title: string
  /** Severity classification */
  severity: Severity
  /** Implementation phase */
  phase: string
  /** Issue description */
  issue: string
  /** Recommended solution */
  solution: string
  /** Source file path */
  file: string
  /** Source line number */
  line: number
  /** Test type */
  testType: TestType
  /** Associated artifacts */
  artifacts?: Artifact[]
}

/** Configuration options for the reporter */
export interface TaskReporterOptions {
  /** Output directory for task files (default: tests/e2e/) */
  outputDir: string
  /** Include passing tests in summary (default: true) */
  includeSummary: boolean
  /** Generate file even if no failures (default: true) */
  generateOnSuccess: boolean
  /** Custom severity classifier function */
  severityClassifier?: (result: TestResult) => Severity
}

/** Test configuration passed to reporter */
export interface TestConfig {
  /** Root directory of the project */
  rootDir: string
  /** Test file patterns */
  testMatch?: string[]
  /** Reporter options */
  options: TaskReporterOptions
}

/** Main reporter interface */
export interface TaskReporter {
  /** Called when test suite starts */
  onInit(config: TestConfig): void
  /** Called after each test completes */
  onTestResult(test: TestResult): void
  /** Called when all tests complete */
  onComplete(summary: RunSummary): Promise<void>
  /** Get the generated task file path */
  getOutputPath(): string
}
